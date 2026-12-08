(ns bb-web-ds-tools.utils.compression-test
  (:require [bb-web-ds-tools.test-setup :as setup]
            [bb-web-ds-tools.utils.compression :as compression]
            [bb-web-ds-tools.utils.share :as share]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.persistence :as persist]
            [bb-web-ds-tools.vfs.schema :as schema]
            [cljs.test :refer [async deftest is testing use-fixtures]]
            [cognitect.transit :as t]
            ["lz-string" :as lz]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(deftest lz-fallback-when-uninitialized-test
  (testing "Fallback to lz-string when Zstd-WASM is not ready"
    (with-redefs [compression/ready? (constantly false)]
      (let [payload "hello fallback λ 📊"
            encoded (compression/compress-uri payload)]
        (is (string? encoded))
        (is (not (compression/zstd-encoded? encoded)))
        (is (= payload (compression/decompress-uri encoded)))
        (is (nil? (compression/decompress-uri "z1:YWJj")))))))

(deftest share-fallback-when-uninitialized-test
  (testing "share/encode-state and decode-state work synchronously via lz-string before Zstd init"
    (with-redefs [compression/ready? (constantly false)]
      (let [state   {:route :malli :sample {:name "λ" :count 42}}
            encoded (share/encode-state state)]
        (is (string? encoded))
        (is (not (compression/zstd-encoded? encoded)))
        (is (= state (share/decode-state encoded)))))))

(deftest zstd-wasm-compression-e2e-test
  (async done
    (let [p1 (compression/init!)
          p2 (compression/init!)]
      (is (identical? p1 p2) "init! returns idempotent cached promise")
      (-> p1
          (.then
           (fn [ok?]
             (is (true? ok?) "compression/init! resolves to true")
             (is (true? (compression/ready?)) "compression/ready? becomes true after init!")

             (testing "compress-uri and decompress-uri round-trip ASCII, empty, Unicode, and ~100 KB JSON"
               (doseq [sample ["hello zstd-wasm"
                               ""
                               "λ 📊 🚀 — café 日本語"]]
                 (let [encoded (compression/compress-uri sample)]
                   (is (compression/zstd-encoded? encoded))
                   (is (= sample (compression/decompress-uri encoded)))))

               (let [big-json (js/JSON.stringify
                               (clj->js {:version 1
                                         :rows    (vec (repeat 1200 {:region  "North"
                                                                     :quarter "Q1"
                                                                     :revenue 12400
                                                                     :units   42
                                                                     :note    "repetitive-dataset-row"}))}))
                     encoded  (compression/compress-uri big-json)
                     ratio    (/ (count encoded) (count big-json))]
                 (is (> (count big-json) 100000))
                 (is (compression/zstd-encoded? encoded))
                 (is (< ratio 0.3) (str "Expected compression ratio < 0.3, got " ratio))
                 (is (= big-json (compression/decompress-uri encoded)))))

             (testing "chunked Base64URL handles 260 KB+ binary payloads without stack overflow"
               (let [n      260000
                     ^js u8 (js/Uint8Array. n)]
                 (dotimes [i n]
                   (aset u8 i (mod i 256)))
                 (let [b64u    (compression/u8->base64url u8)
                       ^js out (compression/base64url->u8 b64u)]
                   (is (string? b64u))
                   (is (= n (.-length out)))
                   (is (= 0 (aget out 0)))
                   (is (= (mod 259999 256) (aget out 259999))))))

             (testing "share/encode-state and decode-state support z1: and legacy lz-string URLs"
               (let [state          {:workspace "ws-analysis"
                                     :items     [{:id 1 :label "λ 📊 🚀"}
                                                 {:id 2 :label "sales"}]}
                     zstd-encoded   (share/encode-state state)
                     legacy-transit (t/write (t/writer :json) state)
                     legacy-encoded (lz/compressToEncodedURIComponent legacy-transit)]
                 (is (compression/zstd-encoded? zstd-encoded))
                 (is (= state (share/decode-state zstd-encoded)))
                 (is (not (compression/zstd-encoded? legacy-encoded)))
                 (is (= state (share/decode-state legacy-encoded)))))

             (testing "vfs.persistence/encode-vfs and decode-vfs threshold & round-trip"
               (let [small-vfs  (vfs/create-vfs {:now 1000})
                     small-enc  (persist/encode-vfs small-vfs)
                     small-dec  (persist/decode-vfs small-enc)
                     starter    (vfs/create-starter-vfs {:now 1000})
                     big-body   (apply str (repeat 250 "region,quarter,revenue,units\nNorth,Q1,12400,42\n"))
                     large-vfs  (-> starter
                                    (vfs/write-file "/data/large_sales.csv" big-body {:now 1001})
                                    :ok)
                     large-enc  (persist/encode-vfs large-vfs)
                     large-dec  (persist/decode-vfs large-enc)]
                 (is (not (compression/zstd-encoded? small-enc)) "Small VFS stays plain Transit JSON")
                 (is (= {:ok small-vfs} small-dec))
                 (is (schema/valid-vfs? (:ok small-dec)))

                 (is (compression/zstd-encoded? large-enc) "Large VFS (> 4096 chars) uses z1: Zstd compression")
                 (is (= {:ok large-vfs} large-dec))
                 (is (schema/valid-vfs? (:ok large-dec)))))

             (testing "Corrupt z1: inputs fail cleanly without throwing"
               (doseq [bad ["z1:not_valid_base64_or_zstd!!!"
                            "z1:AAAA"
                            "z1:"]]
                 (is (nil? (compression/decompress-uri bad)))
                 (is (nil? (share/decode-state bad)))
                 (let [vfs-res (persist/decode-vfs bad)]
                   (is (= :vfs/decode-error (get-in vfs-res [:error :error/type]))))))))
          (.catch
           (fn [e]
             (is false (str "Unexpected promise rejection: " e))))
          (.finally
           (fn []
             (done)))))))
