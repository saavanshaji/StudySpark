let currentItems = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let currentMode = "quiz";

const homeScreen = document.getElementById("homeScreen");
const activityScreen = document.getElementById("activityScreen");

const ageInput = document.getElementById("ageInput");
const subjectSelect = document.getElementById("subjectSelect");
const setInput = document.getElementById("setInput");
const modeInfo = document.getElementById("modeInfo");
const scoreInfo = document.getElementById("scoreInfo");
const questionTitle = document.getElementById("questionTitle");
const gameInstruction = document.getElementById("gameInstruction");
const optionGrid = document.getElementById("optionGrid");
const feedbackText = document.getElementById("feedbackText");

function getTodayKey() {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
}

function getDailySeed() {
  const today = new Date();
  return today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
}

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function getAgeLevel(age) {
  if (age <= 6) return "starter";
  if (age <= 9) return "easy";
  if (age <= 12) return "normal";
  if (age <= 15) return "hard";
  return "expert";
}

function pick(list, seed) {
  return list[Math.abs(seed) % list.length];
}

function shuffle(list, seed) {
  const result = [...list];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.abs(seed + i * 17) % (i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  return result;
}

function makeItem(question, answer, wrongOptions, seed, instruction = "Choose the correct answer.") {
  const options = shuffle([answer, ...wrongOptions], seed).slice(0, 4);

  if (!options.includes(answer)) {
    options[0] = answer;
  }

  return {
    q: question,
    a: answer,
    options: shuffle(options, seed + 31),
    instruction
  };
}

function worldQuestion(seed) {
  return pick([
    makeItem("What is the capital of France?", "Paris", ["London", "Tokyo", "Rome"], seed),
    makeItem("What is the capital of India?", "New Delhi", ["Mumbai", "Chennai", "Kolkata"], seed),
    makeItem("What is the capital of Japan?", "Tokyo", ["Beijing", "Seoul", "Bangkok"], seed),
    makeItem("Which country has the Great Wall?", "China", ["India", "Egypt", "Brazil"], seed),
    makeItem("Which country is famous for pyramids?", "Egypt", ["France", "Japan", "Canada"], seed),
    makeItem("What is the largest ocean on Earth?", "Pacific Ocean", ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean"], seed),
    makeItem("How many continents are there?", "7", ["5", "6", "8"], seed),
    makeItem("Which planet is known as the Red Planet?", "Mars", ["Earth", "Venus", "Jupiter"], seed),
    makeItem("Which star gives Earth light?", "Sun", ["Moon", "Mars", "Sirius"], seed),
    makeItem("What gas do humans need to breathe?", "Oxygen", ["Carbon dioxide", "Helium", "Nitrogen"], seed)
  ], seed);
}

function scienceQuestion(seed) {
  return pick([
    makeItem("What is H2O commonly called?", "Water", ["Oxygen", "Salt", "Sugar"], seed),
    makeItem("What force pulls objects toward Earth?", "Gravity", ["Sound", "Light", "Heat"], seed),
    makeItem("What organ pumps blood in the human body?", "Heart", ["Brain", "Lungs", "Stomach"], seed),
    makeItem("What planet do we live on?", "Earth", ["Mars", "Venus", "Saturn"], seed),
    makeItem("What is frozen water called?", "Ice", ["Steam", "Rain", "Cloud"], seed),
    makeItem("What gas do plants take in?", "Carbon dioxide", ["Oxygen", "Hydrogen", "Helium"], seed),
    makeItem("What part of the body helps us think?", "Brain", ["Heart", "Hand", "Knee"], seed),
    makeItem("What sense organ helps us see?", "Eyes", ["Ears", "Nose", "Tongue"], seed),
    makeItem("What do humans use to breathe?", "Lungs", ["Teeth", "Bones", "Hair"], seed),
    makeItem("Which planet has rings?", "Saturn", ["Mercury", "Mars", "Earth"], seed)
  ], seed);
}

function englishQuestion(seed) {
  return pick([
    makeItem("What is the opposite of hot?", "Cold", ["Warm", "Big", "Fast"], seed),
    makeItem("What is the plural of child?", "Children", ["Childs", "Childes", "Child"], seed),
    makeItem("What is the past tense of go?", "Went", ["Goed", "Gone", "Going"], seed),
    makeItem("What is a word that describes a noun called?", "Adjective", ["Verb", "Noun", "Pronoun"], seed),
    makeItem("What is a doing word called?", "Verb", ["Noun", "Adjective", "Comma"], seed),
    makeItem("What punctuation ends a question?", "Question mark", ["Full stop", "Comma", "Colon"], seed),
    makeItem("What is the plural of mouse?", "Mice", ["Mouses", "Mouse", "Mices"], seed),
    makeItem("What is the past tense of eat?", "Ate", ["Eated", "Eating", "Eat"], seed),
    makeItem("What do we call a person, place, or thing?", "Noun", ["Verb", "Adjective", "Sentence"], seed),
    makeItem("What punctuation shows excitement?", "Exclamation mark", ["Comma", "Question mark", "Full stop"], seed)
  ], seed);
}

function historyQuestion(seed) {
  return pick([
    makeItem("Who was the first President of the United States?", "George Washington", ["Abraham Lincoln", "John Adams", "Thomas Jefferson"], seed),
    makeItem("In which country did the Olympic Games begin?", "Greece", ["Italy", "Egypt", "China"], seed),
    makeItem("Who discovered gravity according to the famous story?", "Isaac Newton", ["Albert Einstein", "Galileo", "Nikola Tesla"], seed),
    makeItem("Who was known as the Father of the Indian Nation?", "Mahatma Gandhi", ["Jawaharlal Nehru", "Subhas Chandra Bose", "Sardar Patel"], seed),
    makeItem("Which ancient civilization built pyramids?", "Egyptians", ["Romans", "Vikings", "Greeks"], seed),
    makeItem("What was the name of the ship that sank in 1912?", "Titanic", ["Mayflower", "Santa Maria", "Endeavour"], seed),
    makeItem("Who invented the telephone?", "Alexander Graham Bell", ["Thomas Edison", "Wright Brothers", "James Watt"], seed),
    makeItem("Who was the first person to walk on the Moon?", "Neil Armstrong", ["Buzz Aldrin", "Yuri Gagarin", "Alan Shepard"], seed),
    makeItem("Who painted the Mona Lisa?", "Leonardo da Vinci", ["Vincent van Gogh", "Pablo Picasso", "Michelangelo"], seed),
    makeItem("Who wrote Romeo and Juliet?", "William Shakespeare", ["Charles Dickens", "Mark Twain", "Jane Austen"], seed)
  ], seed);
}

function mathQuestion(seed, level) {
  const a = (seed % 20) + 1;
  const b = ((seed * 7) % 15) + 1;

  if (level === "starter" || level === "easy") {
    const answer = String(a + b);
    return makeItem(`What is ${a} + ${b}?`, answer, [
      String(a + b + 1),
      String(Math.max(0, a + b - 1)),
      String(a + b + 2)
    ], seed);
  }

  if (level === "normal") {
    const answer = String(a * b);
    return makeItem(`What is ${a} x ${b}?`, answer, [
      String(a * b + 1),
      String(a + b),
      String(Math.max(0, a * b - 1))
    ], seed);
  }

  const answer = String(a);
  return makeItem(`What is ${a * b} divided by ${b}?`, answer, [
    String(a + 1),
    String(Math.max(0, a - 1)),
    String(b)
  ], seed);
}

function brainQuestion(seed, level) {
  const a = (seed % 10) + 1;
  const b = ((seed * 3) % 10) + 1;

  if (level === "starter") {
    return makeItem(`What number comes after ${a}?`, String(a + 1), [
      String(a),
      String(a + 2),
      String(a + 3)
    ], seed);
  }

  if (level === "easy") {
    return makeItem(`What number comes next: ${a}, ${a + 1}, ${a + 2}, ?`, String(a + 3), [
      String(a + 1),
      String(a + 2),
      String(a + 4)
    ], seed);
  }

  return makeItem(`If you have ${a} apples and get ${b} more, how many apples do you have?`, String(a + b), [
    String(a),
    String(b),
    String(a + b + 1)
  ], seed);
}

function getQuestion(subject, seed, level) {
  if (subject === "world") return worldQuestion(seed);
  if (subject === "math") return mathQuestion(seed, level);
  if (subject === "science") return scienceQuestion(seed);
  if (subject === "english") return englishQuestion(seed);
  if (subject === "history") return historyQuestion(seed);
  if (subject === "brain") return brainQuestion(seed, level);

  const subjects = ["world", "math", "science", "english", "history", "brain"];
  return getQuestion(subjects[Math.abs(seed) % subjects.length], seed, level);
}

function buildQuiz(age, subject, setNumber) {
  const level = getAgeLevel(age);
  const dailySeed = getDailySeed();
  const questions = [];

 for (let i = 0; i < 10; i++) {
    const seed = dailySeed + setNumber * 97 + i * 13 + age;
    questions.push(getQuestion(subject, seed, level));
  }

  return questions;
}

function buildGame(age, subject, setNumber) {
  const level = getAgeLevel(age);
  const dailySeed = getDailySeed();
  const games = [];

  for (let i = 0; i < 10; i++) {
    const seed = dailySeed + setNumber * 131 + i * 17 + age;
    const type = Math.abs(seed) % 4;

    if (type === 1) {
      const words = ["planet", "school", "oxygen", "history", "science", "gravity", "student", "country"];
      const word = pick(words, seed);
      games.push(makeItem(
        `Unscramble this word: ${word.split("").reverse().join("")}`,
        word,
        ["teacher", "flower", "number"],
        seed,
        "Word Scramble: choose the correct word."
      ));
    } else if (type === 2) {
      const number = (seed % 30) + 3;
      games.push(makeItem(
        `What is double of ${number}?`,
        String(number * 2),
        [String(number), String(number + 2), String(number * 3)],
        seed,
        "Double It: choose the correct number."
      ));
    } else {
      const item = getQuestion(subject, seed, level);
      item.instruction = "Study Game: choose the correct answer.";
      games.push(item);
    }
  }

  return games;
}

function validateSetup() {
  const age = Number(ageInput.value);
  const setNumber = Number(setInput.value);

  if (!age || age < 5) {
    alert("Please enter an age of 5 or above.");
    return null;
  }

  if (!setNumber || setNumber < 1 || setNumber > 30000) {
    alert("Please enter a set number from 1 to 30000.");
    return null;
  }

  return { age, setNumber, subject: subjectSelect.value };
}

function openActivityPage() {
  homeScreen.classList.add("hidden");
  activityScreen.classList.remove("hidden");
  window.scrollTo(0, 0);
}

function goHome() {
  activityScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  window.scrollTo(0, 0);
}

function showOptions(item) {
  optionGrid.innerHTML = "";

  item.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.textContent = option;

    button.addEventListener("click", () => {
      chooseOption(button, option);
    });

    optionGrid.appendChild(button);
  });
}

function chooseOption(button, selectedAnswer) {
  if (answered) {
    feedbackText.textContent = "You already answered. Click Next.";
    return;
  }

  const correctAnswer = currentItems[currentIndex].a;
  const buttons = optionGrid.querySelectorAll("button");

  buttons.forEach((optionButton) => {
    optionButton.disabled = true;

    if (normalize(optionButton.textContent) === normalize(correctAnswer)) {
      optionButton.classList.add("correct");
    }
  });

  if (normalize(selectedAnswer) === normalize(correctAnswer)) {
    score++;
    feedbackText.textContent = "Correct answer.";
    button.classList.add("correct");
  } else {
    feedbackText.textContent = `Wrong answer. Correct answer: ${correctAnswer}`;
    button.classList.add("wrong");
  }

  answered = true;
  scoreInfo.textContent = `Score: ${score} / ${currentIndex + 1}`;
}

function showItem() {
  const item = currentItems[currentIndex];

  questionTitle.textContent = `${currentMode === "quiz" ? "Question" : "Game"} ${currentIndex + 1}: ${item.q}`;
  gameInstruction.textContent = item.instruction;
  feedbackText.textContent = "";
  answered = false;

  modeInfo.textContent = currentMode === "quiz"
    ? `Daily Quiz: ${currentIndex + 1} of 10`
    : `Daily Study Game: ${currentIndex + 1} of 10`;

  scoreInfo.textContent = `Score: ${score} / ${currentIndex}`;
  showOptions(item);
}

function startQuiz() {
  const setup = validateSetup();
  if (!setup) return;

  localStorage.setItem("studySparkLastSet", setup.setNumber);
  currentMode = "quiz";
  currentItems = buildQuiz(setup.age, setup.subject, setup.setNumber);
  currentIndex = 0;
  score = 0;
  openActivityPage();
  showItem();
}

function startGame() {
  const setup = validateSetup();
  if (!setup) return;

  localStorage.setItem("studySparkLastSet", setup.setNumber);
  currentMode = "game";
  currentItems = buildGame(setup.age, setup.subject, setup.setNumber);
  currentIndex = 0;
  score = 0;
  openActivityPage();
  showItem();
}

function nextItem() {
  if (!currentItems.length) return;

  if (currentIndex >= currentItems.length - 1) {
    const total = currentItems.length;
    questionTitle.textContent = currentMode === "quiz" ? "Quiz completed." : "Study game completed.";
    gameInstruction.textContent = "Byeee, see you tomorrow.";
    optionGrid.innerHTML = "";
    feedbackText.textContent = `Final score: ${score} / ${total}`;
    modeInfo.textContent = "Completed";
    scoreInfo.textContent = `Score: ${score} / ${total}`;
    return;
  }

  currentIndex++;
  showItem();
}

function nextSet() {
  const currentSet = Number(setInput.value) || 1;
  setInput.value = currentSet >= 30000 ? 1 : currentSet + 1;

  if (currentMode === "game") startGame();
  else startQuiz();
}

function updateDailyNotice() {
  const todayKey = getTodayKey();
  const lastVisit = localStorage.getItem("studySparkLastVisit");
  const lastSet = localStorage.getItem("studySparkLastSet");

  if (lastVisit && lastVisit !== todayKey) {
    document.getElementById("dailyNoticeTitle").textContent = "Welcome back!";
    document.getElementById("dailyNoticeText").textContent = "Today's quiz and study games have changed.";
  } else if (!lastVisit) {
    document.getElementById("dailyNoticeTitle").textContent = "Welcome to StudySpark";
    document.getElementById("dailyNoticeText").textContent = "Start today's quiz or play today's study game.";
  } else {
    document.getElementById("dailyNoticeTitle").textContent = "Welcome back today";
    document.getElementById("dailyNoticeText").textContent = "You can continue or start another daily activity.";
  }

  localStorage.setItem("studySparkLastVisit", todayKey);

  if (lastSet) {
    setInput.value = lastSet;
  }
}

document.getElementById("startQuizBtn").addEventListener("click", startQuiz);
document.getElementById("startGameBtn").addEventListener("click", startGame);

document.getElementById("todayQuizBtn").addEventListener("click", () => {
  setInput.value = 1;
  startQuiz();
});

document.getElementById("todayGameBtn").addEventListener("click", () => {
  setInput.value = 1;
  startGame();
});

document.getElementById("continueSetBtn").addEventListener("click", startQuiz);
document.getElementById("chooseSetBtn").addEventListener("click", () => {
  setInput.focus();
});

document.getElementById("nextBtn").addEventListener("click", nextItem);
document.getElementById("nextSetBtn").addEventListener("click", nextSet);
document.getElementById("backHomeBtn").addEventListener("click", goHome);

updateDailyNotice();
