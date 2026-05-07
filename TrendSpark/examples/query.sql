CREATE TABLE activities (
  id INTEGER PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO activities (category, title, description)
VALUES (
  'math',
  'Speed Math Challenge',
  'Solve 10 math questions in 3 minutes and check your score.'
);
