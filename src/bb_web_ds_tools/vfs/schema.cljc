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
   :file/updated-at         :int})

(def FileEntry
  "Open schema for a VFS file or directory entry."
  [:map
   [:file/id [:string {:min 1}]]
   [:file/path [:re #"^/.*"]]
   [:file/name :string]
   [:file/kind [:enum :file :dir]]
   [:file/mime {:optional true} :string]
   [:file/format {:optional true} :keyword]
   [:file/content {:optional true} :string]
   [:file/rev {:optional true} [:int {:min 0}]]
   [:file/metadata {:optional true} :map]
   [:file/created-at :int]
   [:file/updated-at :int]])

(def Workspace
  "Open schema for a workspace owning an isolated map of path -> FileEntry."
  [:map
   [:workspace/id [:string {:min 1}]]
   [:workspace/name [:string {:min 1}]]
   [:workspace/description {:optional true} :string]
   [:workspace/created-at :int]
   [:workspace/updated-at :int]
   [:workspace/files [:map-of [:re #"^/.*"] FileEntry]]])

(def VFS
  "Open schema for the complete immutable Virtual File System value."
  [:map
   [:vfs/version :int]
   [:vfs/active-workspace-id {:optional true} :string]
   [:vfs/workspaces [:map-of :string Workspace]]])

(defn valid-vfs?
  "Returns true if `vfs` satisfies the open VFS schema."
  [vfs]
  (m/validate VFS vfs))

(defn explain-vfs
  "Returns Malli explanation if `vfs` is invalid, or nil if valid."
  [vfs]
  (m/explain VFS vfs))
