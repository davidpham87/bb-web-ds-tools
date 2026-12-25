(ns bb-web-ds-tools.utils.worker-test
  (:require [cljs.test :refer [deftest is testing async use-fixtures]]
            [cljs.core.async :as a]
            [bb-web-ds-tools.utils.worker :as sut]))

;; Mock Worker
(def last-worker-mock (atom nil))
(def original-worker js/Worker)

(defn mock-worker [_url]
  (let [listeners (atom {})
        mock (reify
               Object
               (addEventListener [_ ev f]
                 (swap! listeners update ev (fnil conj []) f))
               (removeEventListener [_ ev f]
                 (swap! listeners update ev
                        (fn [xs] (vec (remove #(= % f) xs)))))
               (postMessage [_ msg]
                 (doseq [handler (get @listeners "message")]
                   (js/setTimeout #(handler #js {:data msg}) 0)))
               (terminate [_]
                 (reset! listeners {})))]
    (reset! last-worker-mock {:mock mock :listeners listeners})
    mock))

(use-fixtures :each
  {:before #(set! js/Worker mock-worker)
   :after #(set! js/Worker original-worker)})

(deftest create-worker-channel-test
  (testing "Creates worker and returns channel"
    (async done
           (let [{:keys [out-chan] :as w} (sut/create-worker "test.js")]
             (is (some? out-chan))
             (sut/post-message w {:type :ping})
             (a/go
               (let [msg (a/<! out-chan)]
                 (is (= {:type :ping} msg))
                 (sut/terminate w)
                 (done)))))))

(deftest create-worker-callback-test
  (testing "Creates worker with callback"
    (async done
           (let [received (atom nil)
                 on-msg (fn [msg]
                          (reset! received msg)
                          (is (= {:type :pong} msg))
                          (done))
                 w (sut/create-worker "test.js" on-msg)]
             (is (nil? (:out-chan w)))
             (sut/post-message w {:type :pong})))))
