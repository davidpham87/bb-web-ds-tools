(ns bb-web-ds-tools.vfs.core
  "Pure, host-free, immutable Virtual File System (VFS) with Workspace isolation.

   Design principles (Rich Hickey / Clojure philosophy):
   - Value-oriented: the entire VFS is a single immutable persistent map.
   - Workspace isolation by construction: each workspace owns its own isolated
     path-indexed file map under `:workspace/files`. Switching the active
     workspace changes which files are visible; workspaces never leak files
     into each other.
   - Zero UI, Re-frame, DOM, JS, or storage coupling: runs identically on JVM
     Clojure, Babashka, and ClojureScript.
   - Explicit time & identity injection: pass `{:now ms :id-fn f}` for 100%
     deterministic pure transitions and testing.
   - Explicit error values: every mutating/fallible op returns either
     `{:ok <new-vfs> :result <val>}` or `{:error {:error/type ... :error/message ...}}`."
  (:require [bb-web-ds-tools.domain.formats :as formats]
            [bb-web-ds-tools.vfs.schema :as schema]
            [clojure.string :as str]
            [malli.core :as m]))

;; ---------------------------------------------------------------------------
;; Defaults & Result Helpers
;; ---------------------------------------------------------------------------

(defn- default-now []
  #?(:clj  (System/currentTimeMillis)
     :cljs (.now js/Date)))

(defn- default-id []
  (str (random-uuid)))

(defn- now-ms [opts]
  (or (:now opts) (default-now)))

(defn- next-id [opts]
  (if-let [f (:id-fn opts)]
    (f)
    (default-id)))

(defn ok
  "Wraps a successful VFS transition."
  ([vfs] {:ok vfs})
  ([vfs result] {:ok vfs :result result}))

(defn err
  "Wraps a structured VFS error value."
  ([error-type message]
   {:error {:error/type error-type :error/message message}})
  ([error-type message data]
   {:error {:error/type error-type :error/message message :error/data data}}))

(defn ok? [res] (contains? res :ok))
(defn error? [res] (contains? res :error))

;; ---------------------------------------------------------------------------
;; Path Normalization & Manipulation (Pure)
;; ---------------------------------------------------------------------------

(defn normalize-path
  "Normalizes a VFS path to canonical POSIX form starting with `/`, with no
   trailing slash (except root `/`). Resolves `.` and `..` segments cleanly
   and clamps traversal at root.

   Returns `{:ok canonical-path}` or `{:error ...}` if invalid."
  [raw-path]
  (cond
    (not (string? raw-path))
    (err :vfs/invalid-path "Path must be a string." {:path raw-path})

    (str/blank? raw-path)
    (err :vfs/invalid-path "Path cannot be blank." {:path raw-path})

    (re-find #"[\x00]" raw-path)
    (err :vfs/invalid-path "Path contains null character." {:path raw-path})

    :else
    (let [cleaned  (str/replace (str/trim raw-path) #"\\" "/")
          segments (remove #(or (str/blank? %) (= "." %))
                           (str/split cleaned #"/"))
          resolved (reduce (fn [stack seg]
                             (if (= ".." seg)
                               (if (seq stack) (pop stack) stack)
                               (conj stack seg)))
                           []
                           segments)]
      {:ok (if (empty? resolved)
             "/"
             (str "/" (str/join "/" resolved)))})))

(defn split-path
  "Splits a canonical path into its vector of non-empty path segments.
   `\"/\"` -> `[]`, `\"/a/b.csv\"` -> `[\"a\" \"b.csv\"]`."
  [path]
  (if (or (nil? path) (= "/" path))
    []
    (into [] (remove str/blank?) (str/split path #"/"))))

(defn parent-path
  "Returns the parent directory path of canonical `path`, or nil for root `/`."
  [path]
  (if (and (string? path)
           (not= "/" path)
           (str/starts-with? path "/")
           (not (str/ends-with? path "/")))
    (let [idx (str/last-index-of path "/")]
      (if (and idx (pos? idx))
        (subs path 0 idx)
        "/"))
    (let [segs (split-path path)]
      (cond
        (empty? segs) nil
        (= 1 (count segs)) "/"
        :else (str "/" (str/join "/" (pop segs)))))))

(defn file-name
  "Returns the base name of canonical `path`, or `\"\"` for root `/`."
  [path]
  (let [segs (split-path path)]
    (if (empty? segs) "" (peek segs))))

(defn ancestor-paths
  "Returns ordered ancestor directory paths from `/` down to `(parent-path path)`."
  [path]
  (let [segs (split-path path)]
    (if (empty? segs)
      []
      (loop [i 1
             acc ["/"]]
        (if (< i (count segs))
          (recur (inc i) (conj acc (str "/" (str/join "/" (subvec segs 0 i)))))
          acc)))))

(defn descendant-path?
  "Returns true if `candidate` is strictly inside directory `dir-path`."
  [dir-path candidate]
  (and (not= dir-path candidate)
       (if (= "/" dir-path)
         (str/starts-with? candidate "/")
         (str/starts-with? candidate (str dir-path "/")))))

(defn direct-child?
  "Returns true if `candidate` is a direct child of `dir-path`."
  [dir-path candidate]
  (= dir-path (parent-path candidate)))

;; ---------------------------------------------------------------------------
;; Workspace Construction & Management
;; ---------------------------------------------------------------------------

(defn- make-dir-entry [path ts id]
  {:file/id         id
   :file/path       path
   :file/name       (file-name path)
   :file/kind       :dir
   :file/created-at ts
   :file/updated-at ts})

(defn- make-workspace [id ws-name description ts root-id]
  (cond-> {:workspace/id         id
           :workspace/name       ws-name
           :workspace/created-at ts
           :workspace/updated-at ts
           :workspace/files      {"/" (make-dir-entry "/" ts root-id)}}
    (and (string? description) (not (str/blank? description)))
    (assoc :workspace/description (str/trim description))))

(defn create-vfs
  "Creates an empty VFS value (optionally with an initial default workspace).

   Opts:
     :default-workspace-name (string) - If provided, creates and activates this workspace.
     :now (int) - Epoch ms timestamp.
     :id-fn (fn) - 0-arg ID generator."
  ([] (create-vfs {}))
  ([opts]
   (let [base {:vfs/version    1
               :vfs/workspaces {}}]
     (if-let [ws-name (:default-workspace-name opts)]
       (let [ts      (now-ms opts)
             ws-id   (or (:default-workspace-id opts) (next-id opts))
             root-id (next-id opts)
             ws      (make-workspace ws-id ws-name (:default-workspace-description opts) ts root-id)]
         (-> base
             (assoc :vfs/active-workspace-id ws-id)
             (assoc-in [:vfs/workspaces ws-id] ws)))
       base))))

(defn list-workspaces
  "Returns all workspaces in `vfs`, sorted by `:workspace/name`."
  [vfs]
  (->> (vals (:vfs/workspaces vfs))
       (sort-by (comp str/lower-case :workspace/name))
       vec))

(defn get-workspace
  "Returns the workspace map for `ws-id` (or active workspace if omitted), or nil."
  ([vfs]
   (when-let [active-id (:vfs/active-workspace-id vfs)]
     (get-in vfs [:vfs/workspaces active-id])))
  ([vfs ws-id]
   (get-in vfs [:vfs/workspaces ws-id])))

(defn active-workspace-id
  "Returns the active workspace ID, or nil."
  [vfs]
  (:vfs/active-workspace-id vfs))

(defn- resolve-ws-id [vfs opts]
  (or (:workspace-id opts) (:vfs/active-workspace-id vfs)))

(defn create-workspace
  "Creates a new isolated workspace and (by default) switches to it.

   Args:
     vfs (map)
     ws-name (string)
     opts (map, optional): :description, :switch? (default true), :workspace-id, :now, :id-fn.

   Returns `{:ok new-vfs :result workspace}` or `{:error ...}`."
  ([vfs ws-name] (create-workspace vfs ws-name {}))
  ([vfs ws-name opts]
   (let [trimmed (when (string? ws-name) (str/trim ws-name))]
     (cond
       (str/blank? trimmed)
       (err :vfs/invalid-workspace-name "Workspace name cannot be blank.")

       :else
       (let [ts      (now-ms opts)
             ws-id   (or (:workspace-id opts) (next-id opts))
             root-id (next-id opts)
             ws      (make-workspace ws-id trimmed (:description opts) ts root-id)
             switch? (get opts :switch? true)
             vfs'    (cond-> (assoc-in vfs [:vfs/workspaces ws-id] ws)
                       (or switch? (nil? (:vfs/active-workspace-id vfs)))
                       (assoc :vfs/active-workspace-id ws-id))]
         (ok vfs' ws))))))

(defn switch-workspace
  "Switches the active workspace to `ws-id`. Each workspace sees strictly its own files."
  [vfs ws-id]
  (if (contains? (:vfs/workspaces vfs) ws-id)
    (ok (assoc vfs :vfs/active-workspace-id ws-id)
        (get-in vfs [:vfs/workspaces ws-id]))
    (err :vfs/workspace-not-found (str "Workspace not found: " ws-id) {:workspace-id ws-id})))

(defn rename-workspace
  "Renames workspace `ws-id` to `new-name`."
  ([vfs ws-id new-name] (rename-workspace vfs ws-id new-name {}))
  ([vfs ws-id new-name opts]
   (let [trimmed (when (string? new-name) (str/trim new-name))]
     (cond
       (not (contains? (:vfs/workspaces vfs) ws-id))
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id) {:workspace-id ws-id})

       (str/blank? trimmed)
       (err :vfs/invalid-workspace-name "Workspace name cannot be blank.")

       :else
       (let [ts   (now-ms opts)
             vfs' (update-in vfs [:vfs/workspaces ws-id]
                             assoc :workspace/name trimmed :workspace/updated-at ts)]
         (ok vfs' (get-in vfs' [:vfs/workspaces ws-id])))))))

(defn delete-workspace
  "Deletes workspace `ws-id` and all of its isolated files. If it was active,
   switches active workspace to the first remaining workspace (or dissocs it)."
  [vfs ws-id]
  (if-not (contains? (:vfs/workspaces vfs) ws-id)
    (err :vfs/workspace-not-found (str "Workspace not found: " ws-id) {:workspace-id ws-id})
    (let [vfs'       (update vfs :vfs/workspaces dissoc ws-id)
          vfs''      (if (= ws-id (:vfs/active-workspace-id vfs'))
                       (if-let [next-ws (first (list-workspaces vfs'))]
                         (assoc vfs' :vfs/active-workspace-id (:workspace/id next-ws))
                         (dissoc vfs' :vfs/active-workspace-id))
                       vfs')]
      (ok vfs'' {:deleted-workspace-id ws-id}))))

;; ---------------------------------------------------------------------------
;; Workspace-Scoped File & Directory Operations (Pure)
;; ---------------------------------------------------------------------------

(defn workspace-files
  "Returns the isolated `{path -> entry}` map for `ws-id` (or active workspace)."
  ([vfs] (workspace-files vfs (:vfs/active-workspace-id vfs)))
  ([vfs ws-id]
   (get-in vfs [:vfs/workspaces ws-id :workspace/files] {})))

(defn- ensure-parent-dirs [files path ts opts]
  (reduce
   (fn [acc anc]
     (if-let [existing (get acc anc)]
       (if (= :dir (:file/kind existing))
         acc
         (reduced (err :vfs/not-a-directory
                       (str "Ancestor path is a file, not a directory: " anc)
                       {:path anc})))
       (assoc acc anc (make-dir-entry anc ts (next-id opts)))))
   files
   (ancestor-paths path)))

(defn mkdir
  "Creates a directory at `raw-path` inside the target workspace.
   Opts: :workspace-id, :parents? (default true), :now, :id-fn."
  ([vfs raw-path] (mkdir vfs raw-path {}))
  ([vfs raw-path opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (if-not (contains? (:vfs/workspaces vfs) ws-id)
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))
       (let [norm (normalize-path raw-path)]
         (if (error? norm)
           norm
           (let [path     (:ok norm)
                 files    (workspace-files vfs ws-id)
                 existing (get files path)
                 parents? (get opts :parents? true)
                 ts       (now-ms opts)]
             (cond
               (= "/" path)
               (ok vfs (get files "/"))

               (and existing (= :dir (:file/kind existing)))
               (if parents?
                 (ok vfs existing)
                 (err :vfs/already-exists (str "Directory already exists: " path) {:path path}))

               existing
               (err :vfs/already-exists (str "A file already exists at path: " path) {:path path})

               :else
               (let [parent (parent-path path)
                     parent-entry (get files parent)]
                 (cond
                   (and (not parents?) (nil? parent-entry))
                   (err :vfs/parent-not-found (str "Parent directory does not exist: " parent) {:path parent})

                   (and parent-entry (not= :dir (:file/kind parent-entry)))
                   (err :vfs/not-a-directory (str "Parent path is not a directory: " parent) {:path parent})

                   :else
                   (let [files-with-parents (if parents?
                                              (ensure-parent-dirs files path ts opts)
                                              files)]
                     (if (error? files-with-parents)
                       files-with-parents
                       (let [dir-entry (make-dir-entry path ts (next-id opts))
                             files'    (assoc files-with-parents path dir-entry)
                             vfs'      (-> vfs
                                           (assoc-in [:vfs/workspaces ws-id :workspace/files] files')
                                           (assoc-in [:vfs/workspaces ws-id :workspace/updated-at] ts))]
                         (ok vfs' dir-entry))))))))))))))

(defn write-file
  "Creates or updates a file at `raw-path` in the target workspace.
   Automatically creates missing parent directories when `:parents?` is true (default).
   Tracks `:file/rev` monotonically on updates and infers `:file/format` / `:file/mime`
   from the filename via `bb-web-ds-tools.domain.formats`.

   Opts: :workspace-id, :parents? (default true), :mime, :format, :metadata, :now, :id-fn."
  ([vfs raw-path content] (write-file vfs raw-path content {}))
  ([vfs raw-path content opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (cond
       (not (contains? (:vfs/workspaces vfs) ws-id))
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))

       (not (string? content))
       (err :vfs/invalid-content "File content must be a string.")

       :else
       (let [norm (normalize-path raw-path)]
         (if (error? norm)
           norm
           (let [path     (:ok norm)
                 files    (workspace-files vfs ws-id)
                 existing (get files path)
                 parents? (get opts :parents? true)
                 ts       (now-ms opts)]
             (cond
               (= "/" path)
               (err :vfs/is-a-directory "Cannot write file content to root directory `/`.")

               (and existing (= :dir (:file/kind existing)))
               (err :vfs/is-a-directory (str "Path is a directory: " path) {:path path})

               :else
               (let [parent (parent-path path)
                     parent-entry (get files parent)]
                 (cond
                   (and (not parents?) (nil? parent-entry))
                   (err :vfs/parent-not-found (str "Parent directory does not exist: " parent) {:path parent})

                   (and parent-entry (not= :dir (:file/kind parent-entry)))
                   (err :vfs/not-a-directory (str "Parent path is not a directory: " parent) {:path parent})

                   :else
                   (let [files-with-parents (if parents?
                                              (ensure-parent-dirs files path ts opts)
                                              files)]
                     (if (error? files-with-parents)
                       files-with-parents
                       (let [fname  (file-name path)
                             fmt    (or (:format opts) (formats/format-from-filename fname :text))
                             mime   (or (:mime opts) (formats/mime-type fmt))
                             entry  (cond-> {:file/id         (or (:file/id existing) (next-id opts))
                                             :file/path       path
                                             :file/name       fname
                                             :file/kind       :file
                                             :file/format     fmt
                                             :file/mime       mime
                                             :file/content    content
                                             :file/rev        (inc (or (:file/rev existing) 0))
                                             :file/created-at (or (:file/created-at existing) ts)
                                             :file/updated-at ts}
                                      (seq (:metadata opts))
                                      (assoc :file/metadata (:metadata opts))
                                      (and (nil? (:metadata opts)) (seq (:file/metadata existing)))
                                      (assoc :file/metadata (:file/metadata existing)))
                             files' (assoc files-with-parents path entry)
                             vfs'   (-> vfs
                                        (assoc-in [:vfs/workspaces ws-id :workspace/files] files')
                                        (assoc-in [:vfs/workspaces ws-id :workspace/updated-at] ts))]
                         (ok vfs' entry))))))))))))))

(defn stat
  "Returns `{:ok entry}` for `raw-path` (file or dir) in the target workspace, or `{:error ...}`."
  ([vfs raw-path] (stat vfs raw-path {}))
  ([vfs raw-path opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (if-not (contains? (:vfs/workspaces vfs) ws-id)
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))
       (let [norm (normalize-path raw-path)]
         (if (error? norm)
           norm
           (let [path (:ok norm)]
             (if-let [entry (get (workspace-files vfs ws-id) path)]
               {:ok entry}
               (err :vfs/not-found (str "Path not found: " path) {:path path :workspace-id ws-id})))))))))

(defn read-file
  "Reads a file entry at `raw-path` in the target workspace. Returns `{:ok entry}` or `{:error ...}`."
  ([vfs raw-path] (read-file vfs raw-path {}))
  ([vfs raw-path opts]
   (let [res (stat vfs raw-path opts)]
     (if (error? res)
       res
       (let [entry (:ok res)]
         (if (= :file (:file/kind entry))
           {:ok entry}
           (err :vfs/is-a-directory (str "Path is a directory, not a file: " (:file/path entry))
                {:path (:file/path entry)})))))))

(defn list-dir
  "Lists direct children of directory `raw-path` (default `/`), sorted dirs-first then name.
   Returns `{:ok [entry ...]}` or `{:error ...}`."
  ([vfs] (list-dir vfs "/" {}))
  ([vfs raw-path] (list-dir vfs raw-path {}))
  ([vfs raw-path opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (if-not (contains? (:vfs/workspaces vfs) ws-id)
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))
       (let [norm (normalize-path raw-path)]
         (if (error? norm)
           norm
           (let [dir-path (:ok norm)
                 files    (workspace-files vfs ws-id)
                 entry    (get files dir-path)]
             (cond
               (nil? entry)
               (err :vfs/not-found (str "Directory not found: " dir-path) {:path dir-path})

               (not= :dir (:file/kind entry))
               (err :vfs/not-a-directory (str "Not a directory: " dir-path) {:path dir-path})

               :else
               {:ok (->> (vals files)
                         (filter #(direct-child? dir-path (:file/path %)))
                         (sort-by (fn [e] [(if (= :dir (:file/kind e)) 0 1)
                                           (str/lower-case (:file/name e))]))
                         vec)}))))))))

(defn delete-entry
  "Deletes a file or directory at `raw-path`.
   Opts: :workspace-id, :recursive? (default true), :now."
  ([vfs raw-path] (delete-entry vfs raw-path {}))
  ([vfs raw-path opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (if-not (contains? (:vfs/workspaces vfs) ws-id)
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))
       (let [norm (normalize-path raw-path)]
         (if (error? norm)
           norm
           (let [path       (:ok norm)
                 files      (workspace-files vfs ws-id)
                 entry      (get files path)
                 recursive? (get opts :recursive? true)
                 ts         (now-ms opts)]
             (cond
               (= "/" path)
               (err :vfs/cannot-delete-root "Cannot delete root directory `/`.")

               (nil? entry)
               (err :vfs/not-found (str "Path not found: " path) {:path path})

               :else
               (let [descendants (into [] (filter #(descendant-path? path %)) (keys files))]
                 (if (and (seq descendants) (not recursive?))
                   (err :vfs/directory-not-empty (str "Directory is not empty: " path) {:path path})
                   (let [to-remove (conj descendants path)
                         files'    (apply dissoc files to-remove)
                         vfs'      (-> vfs
                                       (assoc-in [:vfs/workspaces ws-id :workspace/files] files')
                                       (assoc-in [:vfs/workspaces ws-id :workspace/updated-at] ts))]
                     (ok vfs' {:deleted-paths to-remove}))))))))))))

(defn- remap-path [old-root new-root p]
  (if (= p old-root)
    new-root
    (let [suffix (subs p (count old-root))]
      (if (= "/" new-root)
        suffix
        (str new-root suffix)))))

(defn move-entry
  "Moves or renames a file or directory (including its entire subtree) from `from-raw`
   to `to-raw` within the same workspace."
  ([vfs from-raw to-raw] (move-entry vfs from-raw to-raw {}))
  ([vfs from-raw to-raw opts]
   (let [ws-id (resolve-ws-id vfs opts)]
     (if-not (contains? (:vfs/workspaces vfs) ws-id)
       (err :vfs/workspace-not-found (str "Workspace not found: " ws-id))
       (let [norm-from (normalize-path from-raw)
             norm-to   (normalize-path to-raw)]
         (cond
           (error? norm-from) norm-from
           (error? norm-to)   norm-to
           :else
           (let [src   (:ok norm-from)
                 dst   (:ok norm-to)
                 files (workspace-files vfs ws-id)
                 entry (get files src)
                 ts    (now-ms opts)]
             (cond
               (= "/" src)
               (err :vfs/cannot-move-root "Cannot move root directory `/`.")

               (nil? entry)
               (err :vfs/not-found (str "Source path not found: " src) {:path src})

               (= src dst)
               (ok vfs entry)

               (descendant-path? src dst)
               (err :vfs/invalid-move (str "Cannot move directory into itself: " src " -> " dst))

               (contains? files dst)
               (err :vfs/already-exists (str "Destination already exists: " dst) {:path dst})

               :else
               (let [files-with-parents (ensure-parent-dirs files dst ts opts)]
                 (if (error? files-with-parents)
                   files-with-parents
                   (let [affected (into [src] (filter #(descendant-path? src %)) (keys files))
                         cleaned  (apply dissoc files-with-parents affected)
                         moved    (reduce
                                   (fn [acc old-p]
                                     (let [new-p (remap-path src dst old-p)
                                           fname (file-name new-p)
                                           item  (get files old-p)
                                           fmt   (when (= :file (:file/kind item))
                                                   (formats/format-from-filename fname (:file/format item :text)))
                                           item' (cond-> (assoc item
                                                                :file/path new-p
                                                                :file/name fname
                                                                :file/updated-at ts)
                                                   fmt
                                                   (assoc :file/format fmt :file/mime (formats/mime-type fmt)))]
                                       (assoc acc new-p item')))
                                   cleaned
                                   affected)
                         vfs'     (-> vfs
                                      (assoc-in [:vfs/workspaces ws-id :workspace/files] moved)
                                      (assoc-in [:vfs/workspaces ws-id :workspace/updated-at] ts))]
                     (ok vfs' (get moved dst)))))))))))))

(defn copy-entry
  "Copies a file or directory subtree from `from-raw` to `to-raw`.
   Supports cross-workspace copy via `:from-workspace-id` and `:to-workspace-id`."
  ([vfs from-raw to-raw] (copy-entry vfs from-raw to-raw {}))
  ([vfs from-raw to-raw opts]
   (let [from-ws (or (:from-workspace-id opts) (resolve-ws-id vfs opts))
         to-ws   (or (:to-workspace-id opts) (resolve-ws-id vfs opts))]
     (cond
       (not (contains? (:vfs/workspaces vfs) from-ws))
       (err :vfs/workspace-not-found (str "Source workspace not found: " from-ws))

       (not (contains? (:vfs/workspaces vfs) to-ws))
       (err :vfs/workspace-not-found (str "Destination workspace not found: " to-ws))

       :else
       (let [norm-from (normalize-path from-raw)
             norm-to   (normalize-path to-raw)]
         (cond
           (error? norm-from) norm-from
           (error? norm-to)   norm-to
           :else
           (let [src       (:ok norm-from)
                 dst       (:ok norm-to)
                 src-files (workspace-files vfs from-ws)
                 dst-files (workspace-files vfs to-ws)
                 entry     (get src-files src)
                 ts        (now-ms opts)]
             (cond
               (= "/" src)
               (err :vfs/invalid-copy "Cannot copy root directory `/`.")

               (nil? entry)
               (err :vfs/not-found (str "Source path not found: " src) {:path src})

               (and (= from-ws to-ws) (or (= src dst) (descendant-path? src dst)))
               (err :vfs/invalid-copy (str "Cannot copy into itself: " src " -> " dst))

               (and (contains? dst-files dst) (not (:overwrite? opts)))
               (err :vfs/already-exists (str "Destination already exists: " dst) {:path dst})

               :else
               (let [dst-with-parents (ensure-parent-dirs dst-files dst ts opts)]
                 (if (error? dst-with-parents)
                   dst-with-parents
                   (let [affected (into [src] (filter #(descendant-path? src %)) (keys src-files))
                         copied   (reduce
                                   (fn [acc old-p]
                                     (let [new-p (remap-path src dst old-p)
                                           fname (file-name new-p)
                                           item  (get src-files old-p)
                                           item' (assoc item
                                                        :file/id (next-id opts)
                                                        :file/path new-p
                                                        :file/name fname
                                                        :file/created-at ts
                                                        :file/updated-at ts)]
                                       (assoc acc new-p item')))
                                   dst-with-parents
                                   affected)
                         vfs'     (-> vfs
                                      (assoc-in [:vfs/workspaces to-ws :workspace/files] copied)
                                      (assoc-in [:vfs/workspaces to-ws :workspace/updated-at] ts))]
                     (ok vfs' (get copied dst)))))))))))))

;; ---------------------------------------------------------------------------
;; Pure Derived Views: Tree, Search, Stats, Export/Import
;; ---------------------------------------------------------------------------

(defn- index-children-by-parent
  "Groups non-root VFS entries into `{parent-dir-path [entry ...]}` in O(F)."
  [files]
  (reduce-kv
   (fn [acc path entry]
     (if (= "/" path)
       acc
       (if-let [p (parent-path path)]
         (update acc p (fnil conj []) entry)
         acc)))
   {}
   files))

(defn- tree-child-sort-key [e]
  [(if (= :dir (:file/kind e)) 0 1)
   (str/lower-case (:file/name e))])

(defn- build-tree-node [files children-by-parent dir-path]
  (let [entry    (get files dir-path)
        children (->> (get children-by-parent dir-path)
                      (sort-by tree-child-sort-key)
                      (mapv (fn [child]
                              (if (= :dir (:file/kind child))
                                (build-tree-node files children-by-parent (:file/path child))
                                child))))]
    (assoc entry :node/children children)))

(defn tree
  "Derives a nested hierarchical tree starting at `/` for `ws-id` (or active workspace)."
  ([vfs] (tree vfs (:vfs/active-workspace-id vfs)))
  ([vfs ws-id]
   (let [files (workspace-files vfs ws-id)]
     (when (contains? files "/")
       (build-tree-node files (index-children-by-parent files) "/")))))

(defn search-files
  "Searches files (not directories) in `ws-id` (or active workspace) by case-insensitive
   substring match against path/name and optionally `:content? true`."
  ([vfs query] (search-files vfs query {}))
  ([vfs query opts]
   (let [ws-id    (resolve-ws-id vfs opts)
         files    (workspace-files vfs ws-id)
         q        (str/lower-case (str/trim (or query "")))
         blank-q? (str/blank? q)
         content? (:content? opts)
         xf       (filter
                   (fn [f]
                     (and (= :file (:file/kind f))
                          (or blank-q?
                              (str/includes? (str/lower-case (:file/path f)) q)
                              (and content?
                                   (string? (:file/content f))
                                   (str/includes? (str/lower-case (:file/content f)) q))))))]
     (vec (sort-by :file/path (into [] xf (vals files)))))))

(defn workspace-stats
  "Derives file count, directory count, and total byte/char size for a workspace."
  ([vfs] (workspace-stats vfs (:vfs/active-workspace-id vfs)))
  ([vfs ws-id]
   (reduce (fn [acc entry]
             (cond
               (= "/" (:file/path entry)) acc
               (= :dir (:file/kind entry)) (update acc :dir-count inc)
               :else (-> acc
                         (update :file-count inc)
                         (update :total-chars + (count (or (:file/content entry) ""))))))
           {:file-count 0 :dir-count 0 :total-chars 0}
           (vals (workspace-files vfs ws-id)))))

(defn export-workspace
  "Returns a portable, self-describing EDN snapshot of workspace `ws-id`."
  ([vfs] (export-workspace vfs (:vfs/active-workspace-id vfs)))
  ([vfs ws-id]
   (if-let [ws (get-workspace vfs ws-id)]
     {:ok {:snapshot/version 1
           :snapshot/workspace ws}}
     (err :vfs/workspace-not-found (str "Workspace not found: " ws-id)))))

(defn- validate-imported-ws [ws']
  (cond
    (not= :dir (get-in ws' [:workspace/files "/" :file/kind]))
    (err :vfs/invalid-snapshot "Imported workspace is missing root directory `/`.")

    (not (m/validate schema/Workspace ws'))
    (err :vfs/invalid-snapshot "Imported workspace failed schema validation."
         {:explain (m/explain schema/Workspace ws')})

    :else nil))

(defn import-workspace
  "Imports a previously exported workspace snapshot into `vfs` under a fresh ID
   (preserving all isolated files and paths)."
  ([vfs snapshot] (import-workspace vfs snapshot {}))
  ([vfs snapshot opts]
   (let [ws (:snapshot/workspace snapshot)]
     (if-not (and (map? ws) (string? (:workspace/name ws)) (map? (:workspace/files ws)))
       (err :vfs/invalid-snapshot "Invalid workspace snapshot format.")
       (let [ts      (now-ms opts)
             new-id  (or (:workspace-id opts) (next-id opts))
             ws-name (or (:name opts) (:workspace/name ws))
             ws'     (assoc ws
                            :workspace/id new-id
                            :workspace/name ws-name
                            :workspace/updated-at ts)]
         (if-let [invalid (validate-imported-ws ws')]
           invalid
           (let [vfs' (-> vfs
                          (assoc-in [:vfs/workspaces new-id] ws')
                          (cond-> (get opts :switch? true)
                            (assoc :vfs/active-workspace-id new-id)))]
             (ok vfs' ws'))))))))

;; ---------------------------------------------------------------------------
;; Starter / Demo VFS Factory (Pure)
;; ---------------------------------------------------------------------------

(defn create-starter-vfs
  "Creates a ready-to-use VFS seeded with two distinct workspaces (`Analysis`
   and `Scratchpad`) containing different isolated files, demonstrating
   workspace isolation immediately."
  ([] (create-starter-vfs {}))
  ([opts]
   (let [ts   (now-ms opts)
         opts (assoc opts :now ts)
         v0   (create-vfs (assoc opts
                                 :default-workspace-id "ws-analysis"
                                 :default-workspace-name "Analysis"
                                 :default-workspace-description "Datasets, schemas, queries, and charts"))
         v1   (-> v0
                  (write-file "/README.md"
                              "# Analysis Workspace\n\nEach workspace has its own isolated Virtual File System.\nSwitch to **Scratchpad** in the sidebar to see a completely different file tree!\n"
                              opts)
                  :ok
                  (write-file "/data/sales.csv"
                              "region,quarter,revenue,units\nNorth,Q1,12400,42\nSouth,Q1,9800,31\nNorth,Q2,15100,53\nSouth,Q2,11200,38\nWest,Q2,13900,47\n"
                              opts)
                  :ok
                  (write-file "/schemas/sales.edn"
                              "[:map\n [:region [:enum \"North\" \"South\" \"West\" \"East\"]]\n [:quarter :string]\n [:revenue :int]\n [:units :int]]\n"
                              opts)
                  :ok
                  (write-file "/queries/top_regions.edn"
                              "{:select [:region [[:sum :revenue] :total_revenue]]\n :from [:sales]\n :group-by [:region]\n :order-by [[:total_revenue :desc]]}\n"
                              opts)
                  :ok
                  (write-file "/charts/revenue_bar.json"
                              "{\n  \"$schema\": \"https://vega.github.io/schema/vega-lite/v5.json\",\n  \"mark\": \"bar\",\n  \"encoding\": {\n    \"x\": {\"field\": \"region\", \"type\": \"nominal\"},\n    \"y\": {\"aggregate\": \"sum\", \"field\": \"revenue\", \"type\": \"quantitative\"}\n  }\n}\n"
                              opts)
                  :ok
                  (write-file "/scripts/explore.clj"
                              ";; Explore sales data in Clojure (SCI)\n(let [revs [12400 9800 15100 11200 13900]]\n  {:total (reduce + revs)\n   :mean (/ (reduce + revs) (count revs))})\n"
                              opts)
                  :ok)
         v2   (-> (create-workspace v1 "Scratchpad"
                                    (assoc opts
                                           :workspace-id "ws-scratchpad"
                                           :description "Isolated sandbox for quick experiments"
                                           :switch? false))
                  :ok
                  (write-file "/notes.md"
                              "# Scratchpad Workspace\n\nFiles here are completely isolated from the **Analysis** workspace.\n"
                              (assoc opts :workspace-id "ws-scratchpad"))
                  :ok
                  (write-file "/experiments/model.py"
                              "import numpy as np\n\nx = np.array([10, 20, 30, 40])\nprint('Mean:', x.mean())\n"
                              (assoc opts :workspace-id "ws-scratchpad"))
                  :ok
                  (write-file "/experiments/summary.R"
                              "x <- c(10, 20, 30, 40)\ncat('Mean:', mean(x), '\\n')\n"
                              (assoc opts :workspace-id "ws-scratchpad"))
                  :ok)]
     v2)))
