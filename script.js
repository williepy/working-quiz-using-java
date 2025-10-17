// --- QUIZ DATA ---
const quizData = [
  { question: "What does 'let' declare in JavaScript?",
    options: ["A constant value", "A changeable variable", "A function", "An array"],
    correct: 1 },
  { question: "Which is the strict equality operator?",
    options: ["==", "=", "===", "!="],
    correct: 2 },
  { question: "What is the purpose of a for loop?",
    options: ["To declare variables", "To repeat code a set number of times", "To handle events", "To style elements"],
    correct: 1 },
  { question: "How do you select an element by ID in the DOM?",
    options: ["querySelector", "getElementById", "createElement", "appendChild"],
    correct: 1 },
  { question: "What keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "define"],
    correct: 2 },
  { question: "What will `typeof null` return?",
    options: ["object", "null", "undefined", "boolean"],
    correct: 0 },
  { question: "Which method adds a new element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0 },
  { question: "Which of these defines an arrow function?",
    options: ["function => {}", "() => {}", "def() => {}", "arrow() => {}"],
    correct: 1 }
];

// Shuffle questions for randomness
quizData.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;
let selectedAnswer = -1;
let timerInterval;
let timeLeft = 30;
let highScore = localStorage.getItem('jsQuizHighScore') || 0;

// --- PROGRESS BAR UPDATE ---
function updateProgress() {
  const progress = ((currentQuestion + 1) / quizData.length) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';
  document.getElementById('current-q').textContent = currentQuestion + 1;
  document.getElementById('total-q').textContent = quizData.length;
}

// --- TIMER ---
function startTimer() {
  timeLeft = 30;
  document.getElementById('timer-text').textContent = timeLeft;
  document.getElementById('timer-fill').style.width = '100%';

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timer-text').textContent = timeLeft;
    document.getElementById('timer-fill').style.width = (timeLeft / 30 * 100) + '%';
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      nextQuestion();
    }
  }, 1000);
}

function clearTimer() {
  clearInterval(timerInterval);
}

// --- LOAD QUESTION ---
function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById('question').textContent = q.question;
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.classList.add('option');
    btn.onclick = () => selectOption(index);
    optionsDiv.appendChild(btn);
  });

  document.getElementById('next-btn').style.display = 'none';
  updateProgress();
  startTimer();
}

// --- HANDLE SELECTION ---
function selectOption(index) {
  if (selectedAnswer !== -1) return;
  selectedAnswer = index;
  clearTimer();

  const options = document.querySelectorAll('.option');
  options.forEach((opt, i) => {
    opt.disabled = true;
    if (i === quizData[currentQuestion].correct) opt.classList.add('correct');
    else if (i === index) opt.classList.add('incorrect');
  });

  document.getElementById('next-btn').style.display = 'block';
}

// --- NEXT QUESTION ---
function nextQuestion() {
  if (selectedAnswer === quizData[currentQuestion].correct) score++;
  currentQuestion++;
  selectedAnswer = -1;

  if (currentQuestion < quizData.length) loadQuestion();
  else showScore();
}

// --- SHOW SCORE ---
function showScore() {
  clearTimer();
  document.getElementById('question-container').style.display = 'none';
  document.getElementById('score-container').style.display = 'block';
  document.getElementById('total-score').textContent = quizData.length;
  document.getElementById('score-circle-text').textContent = score;

  const percent = Math.round((score / quizData.length) * 100);
  let feedback = '';
  if (percent >= 80) feedback = "🌟 Outstanding! You're a JavaScript wizard!";
  else if (percent >= 60) feedback = "👍 Good job! Keep practicing!";
  else feedback = "📚 Review your notes and try again!";
  document.getElementById('feedback').textContent = feedback;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem('jsQuizHighScore', highScore);
  }
  document.getElementById('high-score').style.display = 'block';
  document.getElementById('high-score-val').textContent = highScore;
}

// --- RESTART ---
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = -1;
  quizData.sort(() => Math.random() - 0.5);
  document.getElementById('question-container').style.display = 'block';
  document.getElementById('score-container').style.display = 'none';
  loadQuestion();
}

// --- INITIALIZE ---
document.addEventListener('DOMContentLoaded', loadQuestion);
