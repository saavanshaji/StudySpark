(def required-fields [:site :publisher :type :version :made-with-count])

(defn valid-config? [config]
  (every? #(contains? config %) required-fields))

(def sample-config
  {:site "StudySpark"
   :publisher "Saavan"
   :type "study and entertainment platform"
   :version "1.0.0"
   :made-with-count 40})

(println (valid-config? sample-config))
