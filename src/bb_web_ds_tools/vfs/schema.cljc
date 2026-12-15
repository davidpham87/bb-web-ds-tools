(ns bb-web-ds-tools.vfs.schema
  "Attribute-first, open Malli schemas for the Virtual File System & Workspaces.
   Follows Rich Hickey's Spec-ulation / Maybe Not principles: attributes carry
   namespaced semantics, maps remain open for accretion, and contextual
   requirements are separated from attribute definitions."
  (:require [malli.core :as m]))

(def attribute-registry
  {:vfs/version             :int
   :vfs/active-workspace-id :string
   :workspace/id            [:string {:min 1}]
   :workspace/name          [:string {:min 1}]
   :workspace/description   :string
   :workspace/created-at    :int
   :workspace/updated-at    :int
   :file/id                 [:string {:min 1}]
   :file/path               [:re #"^/.*"]
   :file/name               :string
   :file/kind               [:enum :file :dir]
   :file/mime               :string
   :file/format             :keyword
   :file/content            :string
   :file/rev                [:int {:min 0}]
   :file/metadata           :map
   :file/created-at         :int
   :file/updated-at         :int
   :vfs/file-entry          [:multi {:dispatch :file/kind}
                             [:dir [:map
                                    :file/id
                                    :file/path
                                    :file/name
                                    [:file/kind [:= :dir]]
                                    [:file/metadata {:optional true}]
                                    :file/created-at
                                    :file/updated-at]]
                             [:file [:map
                                     :file/id
                                     :file/path
                                     :file/name
                                     [:file/kind [:= :file]]
                                     [:file/mime {:optional true}]
                                     [:file/format {:optional true}]
                                     [:file/content {:optional true}]
                                     [:file/rev {:optional true}]
                                     [:file/metadata {:optional true}]
                                     :file/created-at
                                     :file/updated-at]]]
   :workspace/files         [:map-of [:re #"^/.*"] :vfs/file-entry]
   :vfs/workspace           [:map
                             :workspace/id
                             :workspace/name
                             [:workspace/description {:optional true}]
                             :workspace/created-at
                             :workspace/updated-at
                             :workspace/files]
   :vfs/workspaces          [:map-of :string :vfs/workspace]})

(def registry
  "Malli registry combining default schemas with VFS attribute definitions."
  (merge (m/default-schemas) attribute-registry))

(def FileEntry
  "Open schema for a VFS file or directory entry, discriminated by `:file/kind`."
  (m/schema :vfs/file-entry {:registry registry}))

(def Workspace
  "Open schema for a workspace owning an isolated map of path -> FileEntry."
  (m/schema :vfs/workspace {:registry registry}))

(def VFS
  "Open schema for the complete immutable Virtual File System value."
  (m/schema
   [:map
    :vfs/version
    [:vfs/active-workspace-id {:optional true}]
    :vfs/workspaces]
   {:registry registry}))

(defn valid-vfs?
  "Returns true if `vfs` satisfies the open VFS schema."
  [vfs]
  (m/validate VFS vfs))

(defn explain-vfs
  "Returns Malli explanation if `vfs` is invalid, or nil if valid."
  [vfs]
  (m/explain VFS vfs))
