(ns bb-web-ds-tools.vfs.state-test
  (:require [cljs.test :refer [deftest is testing use-fixtures]]
            [re-frame.core :as rf]
            [day8.re-frame.test :as rf-test]
            [bb-web-ds-tools.vfs.state :as vfs-state]
            [bb-web-ds-tools.test-setup :as setup]))

(use-fixtures :each setup/suppress-re-frame-warnings)

(deftest vfs-reframe-workspace-isolation-test
  (rf-test/run-test-sync
   ;; Stub side effects so tests stay completely pure & isolated from localStorage
   (rf/reg-fx :vfs/save (fn [_] nil))
   (rf/reg-fx :vfs/load (fn [_] nil))

   (rf/dispatch [::vfs-state/initialize])

   (testing "Starter VFS boots with two distinct workspaces"
     (let [workspaces @(rf/subscribe [::vfs-state/workspaces])
           active-id  @(rf/subscribe [::vfs-state/active-workspace-id])]
       (is (= 2 (count workspaces)))
       (is (= "ws-analysis" active-id))))

   (testing "Writing a file in one workspace does not appear in another"
     (rf/dispatch [::vfs-state/write-file "/custom/hello.txt" "hello from analysis"])
     (is (= "hello from analysis"
            (:file/content @(rf/subscribe [::vfs-state/selected-file]))))

     (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
     (is (= "ws-scratchpad" @(rf/subscribe [::vfs-state/active-workspace-id])))
     (rf/dispatch [::vfs-state/select-path "/custom/hello.txt"])
     (is (nil? @(rf/subscribe [::vfs-state/selected-file])) "File from ws-analysis must not exist in ws-scratchpad"))

   (testing "Creating, renaming, copying across workspaces, and deleting entries"
     (rf/dispatch [::vfs-state/create-workspace "Project X" "Isolated project"])
     (let [px-id @(rf/subscribe [::vfs-state/active-workspace-id])]
       (rf/dispatch [::vfs-state/write-file "/notes/plan.md" "# Plan"])
       (is (= "/notes/plan.md" (:file/path @(rf/subscribe [::vfs-state/selected-file]))))

       ;; Copy to Scratchpad
       (rf/dispatch [::vfs-state/copy-to-workspace "/notes/plan.md" "ws-scratchpad"])
       (rf/dispatch [::vfs-state/switch-workspace "ws-scratchpad"])
       (rf/dispatch [::vfs-state/select-path "/notes/plan.md"])
       (is (= "# Plan" (:file/content @(rf/subscribe [::vfs-state/selected-file]))))

       ;; Delete Project X
       (rf/dispatch [::vfs-state/delete-workspace px-id])
       (is (= 2 (count @(rf/subscribe [::vfs-state/workspaces]))))))))
