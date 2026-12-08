(ns bb-web-ds-tools.workspaces.schema)

(def schema
  {:workspace/id          {:db/unique :db.unique/identity}
   :workspace/name        {}
   :workspace/created-at  {}
   :workspace/updated-at  {}

   :input/id              {:db/unique :db.unique/identity}
   :input/workspace       {:db/valueType :db.type/ref
                           :db/cardinality :db.cardinality/one}
   :input/type            {} ;; :dataset, :schema, :code, :config
   :input/name            {} ;; e.g., "my-dataset.csv"
   :input/content         {} ;; The actual content
   :input/metadata        {} ;; Map of extra info
   :input/updated-at      {}})
