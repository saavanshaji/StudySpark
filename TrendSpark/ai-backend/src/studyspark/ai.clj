(ns studyspark.ai)

(defn age-level [age]
  (cond
    (<= age 6) :starter
    (<= age 9) :easy
    (<= age 12) :normal
    (<= age 15) :hard
    :else :expert))

(defn daily-seed []
  (let [date (java.time.LocalDate/now)]
    (+ (* (.getYear date) 10000)
       (* (.getMonthValue date) 100)
       (.getDayOfMonth date))))

(defn math-question [age set-number index]
  (let [seed (+ (daily-seed) (* set-number 97) (* index 13) age)
        a (+ 1 (mod seed 20))
        b (+ 1 (mod (* seed 7) 15))
        level (age-level age)]
    (case level
      :starter {:question (str "What is " a " + " b "?") :answer (str (+ a b))}
      :easy {:question (str "What is " a " + " b "?") :answer (str (+ a b))}
      :normal {:question (str "What is " a " x " b "?") :answer (str (* a b))}
      :hard {:question (str "What is " (* a b) " divided by " b "?") :answer (str a)}
      :expert {:question (str "What is (" a " x " b ") + " a "?") :answer (str (+ (* a b) a))})))

(def world-questions
  [{:question "What is the capital of France?" :answer "paris"}
   {:question "What is the capital of India?" :answer "new delhi"}
   {:question "Which country has the Great Wall?" :answer "china"}
   {:question "What is the largest ocean on Earth?" :answer "pacific ocean"}])

(defn pick [items seed]
  (nth items (mod seed (count items))))

(defn world-question [age set-number index]
  (let [seed (+ (daily-seed) (* set-number 89) (* index 11) age)]
    (pick world-questions seed)))

(defn quiz-question [subject age set-number index]
  (case subject
    "math" (math-question age set-number index)
    "world" (world-question age set-number index)
    (math-question age set-number index)))

(defn quiz-set [subject age set-number]
  (mapv #(quiz-question subject age set-number %) (range 20)))

(defn study-game [subject age set-number]
  {:title "Daily Study Game"
   :instruction "Answer each challenge and try to improve your score."
   :subject subject
   :age age
   :set-number set-number
   :daily-seed (daily-seed)
   :rounds (quiz-set subject age set-number)})

(defn daily-notice []
  {:title "Today's quiz and study games are ready."
   :message "StudySpark changes learning content every day."
   :daily-seed (daily-seed)})
