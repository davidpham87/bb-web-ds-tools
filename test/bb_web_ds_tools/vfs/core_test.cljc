(ns bb-web-ds-tools.vfs.core-test
  (:require [clojure.test :refer [deftest is testing]]
            [bb-web-ds-tools.vfs.core :as vfs]
            [bb-web-ds-tools.vfs.schema :as schema]))

(defn- deterministic-opts []
  (let [counter (atom 0)]
    {:now   1700000000000
     :id-fn #(str "id-" (swap! counter inc))}))

(deftest path-normalization-test
  (testing "Normalizes slashes, dots, and traversal cleanly"
    (is (= {:ok "/"} (vfs/normalize-path "/")))
    (is (= {:ok "/"} (vfs/normalize-path "///")))
    (is (= {:ok "/a/b.csv"} (vfs/normalize-path "a/b.csv")))
    (is (= {:ok "/a/b.csv"} (vfs/normalize-path "/a//./b.csv/")))
    (is (= {:ok "/b.csv"} (vfs/normalize-path "/a/../b.csv")))
    (is (= {:ok "/"} (vfs/normalize-path "/../../..")))
    (is (= {:ok "/a/b"} (vfs/normalize-path "a\\b"))))

  (testing "Rejects invalid paths"
    (is (= :vfs/invalid-path (get-in (vfs/normalize-path "") [:error :error/type])))
    (is (= :vfs/invalid-path (get-in (vfs/normalize-path "   ") [:error :error/type])))
    (is (= :vfs/invalid-path (get-in (vfs/normalize-path nil) [:error :error/type]))))

  (testing "Parent, file-name, and ancestor helpers"
    (is (nil? (vfs/parent-path "/")))
    (is (= "/" (vfs/parent-path "/a.csv")))
    (is (= "/data" (vfs/parent-path "/data/a.csv")))
    (is (= "a.csv" (vfs/file-name "/data/a.csv")))
    (is (= ["/" "/a" "/a/b"] (vfs/ancestor-paths "/a/b/c.edn")))))

(deftest workspace-isolation-test
  (testing "Each workspace sees strictly its own files"
    (let [opts (deterministic-opts)
          v0   (vfs/create-vfs (assoc opts :default-workspace-id "ws-a" :default-workspace-name "Workspace A"))
          v1   (:ok (vfs/write-file v0 "/data/sales.csv" "a,b\n1,2" opts))
          v2   (:ok (vfs/create-workspace v1 "Workspace B" (assoc opts :workspace-id "ws-b")))
          v3   (:ok (vfs/write-file v2 "/data/sales.csv" "x,y\n9,8" opts))
          v4   (:ok (vfs/write-file v3 "/only-in-b.txt" "hello B" opts))]

      ;; Active workspace is B
      (is (= "ws-b" (vfs/active-workspace-id v4)))
      (is (= "x,y\n9,8" (get-in (vfs/read-file v4 "/data/sales.csv") [:ok :file/content])))
      (is (= "hello B" (get-in (vfs/read-file v4 "/only-in-b.txt") [:ok :file/content])))

      ;; Switch back to A -> completely different file contents and /only-in-b.txt does not exist
      (let [v5 (:ok (vfs/switch-workspace v4 "ws-a"))]
        (is (= "ws-a" (vfs/active-workspace-id v5)))
        (is (= "a,b\n1,2" (get-in (vfs/read-file v5 "/data/sales.csv") [:ok :file/content])))
        (is (= :vfs/not-found (get-in (vfs/read-file v5 "/only-in-b.txt") [:error :error/type])))
        (is (schema/valid-vfs? v5))))))

(deftest file-crud-and-revisions-test
  (testing "Write, read, update revision, mkdir, list-dir, delete"
    (let [opts (deterministic-opts)
          v0   (vfs/create-vfs (assoc opts :default-workspace-id "ws-1" :default-workspace-name "Main"))
          r1   (vfs/write-file v0 "/scripts/app.clj" "(+ 1 1)" opts)
          v1   (:ok r1)
          f1   (:result r1)]
      (is (= :clojure (:file/format f1)))
      (is (= "text/x-clojure" (:file/mime f1)))
      (is (= 1 (:file/rev f1)))

      ;; Update increments rev and preserves :file/id & :file/created-at
      (let [r2 (vfs/write-file v1 "/scripts/app.clj" "(+ 1 2)" (assoc opts :now 1700000005000))
            v2 (:ok r2)
            f2 (:result r2)]
        (is (= (:file/id f1) (:file/id f2)))
        (is (= 2 (:file/rev f2)))
        (is (= 1700000000000 (:file/created-at f2)))
        (is (= 1700000005000 (:file/updated-at f2)))

        ;; list-dir returns dirs first, then files
        (let [v3 (:ok (vfs/mkdir v2 "/scripts/sub" opts))
              listing (:ok (vfs/list-dir v3 "/scripts"))]
          (is (= ["/scripts/sub" "/scripts/app.clj"] (mapv :file/path listing)))

          ;; Non-recursive delete of non-empty dir fails cleanly
          (is (= :vfs/directory-not-empty
                 (get-in (vfs/delete-entry v3 "/scripts" {:recursive? false}) [:error :error/type])))

          ;; Recursive delete removes dir and descendants
          (let [v4 (:ok (vfs/delete-entry v3 "/scripts" {:recursive? true}))]
            (is (= :vfs/not-found (get-in (vfs/stat v4 "/scripts/app.clj") [:error :error/type])))
            (is (= [] (:ok (vfs/list-dir v4 "/"))))))))))

(deftest move-and-cross-workspace-copy-test
  (testing "Moving a directory remaps all descendant paths and updates file formats"
    (let [opts (deterministic-opts)
          v0   (vfs/create-vfs (assoc opts :default-workspace-id "ws-1" :default-workspace-name "WS1"))
          v1   (:ok (vfs/write-file v0 "/raw/data.csv" "a\n1" opts))
          v2   (:ok (vfs/move-entry v1 "/raw" "/processed" opts))]
      (is (= :vfs/not-found (get-in (vfs/stat v2 "/raw") [:error :error/type])))
      (is (= "a\n1" (get-in (vfs/read-file v2 "/processed/data.csv") [:ok :file/content])))

      ;; Cannot move directory into itself
      (is (= :vfs/invalid-move
             (get-in (vfs/move-entry v2 "/processed" "/processed/nested" opts) [:error :error/type])))

      ;; Cross-workspace copy preserves source and copies into destination workspace
      (let [v3 (:ok (vfs/create-workspace v2 "WS2" (assoc opts :workspace-id "ws-2" :switch? false)))
            v4 (:ok (vfs/copy-entry v3 "/processed/data.csv" "/imports/copied.csv"
                                    (assoc opts :from-workspace-id "ws-1" :to-workspace-id "ws-2")))]
        (is (= "a\n1" (get-in (vfs/read-file v4 "/processed/data.csv" {:workspace-id "ws-1"}) [:ok :file/content])))
        (is (= "a\n1" (get-in (vfs/read-file v4 "/imports/copied.csv" {:workspace-id "ws-2"}) [:ok :file/content]))))))

  (testing "Tree, search, stats, and export/import round-trip"
    (let [v0    (vfs/create-starter-vfs (deterministic-opts))
          tree  (vfs/tree v0 "ws-analysis")
          hits  (vfs/search-files v0 "revenue" {:workspace-id "ws-analysis" :content? true})
          stats (vfs/workspace-stats v0 "ws-analysis")
          snap  (:ok (vfs/export-workspace v0 "ws-analysis"))
          imp   (vfs/import-workspace v0 snap (assoc (deterministic-opts) :workspace-id "ws-clone" :name "Analysis Copy"))]
      (is (schema/valid-vfs? v0))
      (is (= "/" (:file/path tree)))
      (is (pos? (count (:node/children tree))))
      (is (>= (count hits) 2))
      (is (= 6 (:file-count stats)))
      (is (= 5 (:dir-count stats)))
      (is (vfs/ok? imp))
      (is (= "Analysis Copy" (:workspace/name (:result imp))))
      (is (= (get-in (vfs/read-file v0 "/data/sales.csv" {:workspace-id "ws-analysis"}) [:ok :file/content])
             (get-in (vfs/read-file (:ok imp) "/data/sales.csv" {:workspace-id "ws-clone"}) [:ok :file/content]))))))

(deftest workspace-rename-and-delete-test
  (let [opts (deterministic-opts)
        v0   (vfs/create-vfs (assoc opts :default-workspace-id "ws-1" :default-workspace-name "First"))
        v1   (:ok (vfs/create-workspace v0 "Second" (assoc opts :workspace-id "ws-2")))
        v2   (:ok (vfs/rename-workspace v1 "ws-2" "Renamed" opts))
        v3   (:ok (vfs/delete-workspace v2 "ws-2"))]
    (is (= "Renamed" (:workspace/name (vfs/get-workspace v2 "ws-2"))))
    ;; Deleting active workspace falls back to remaining workspace
    (is (= "ws-1" (vfs/active-workspace-id v3)))
    (is (= 1 (count (vfs/list-workspaces v3))))))
