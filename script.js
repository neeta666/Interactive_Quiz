const startBtn = document.getElementById('startBtn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const questionBox = document.getElementById('question-box');
const submitBtn = document.getElementById('submitBtn');
const timerDisplay = document.getElementById('time');

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

const questions = [
  {
    word: "Abate",
    options: ["Increase", "Lessen", "Explode", "Repair"],
    correct: 1,
    explanation: "‘Abate’ means to reduce or lessen something (e.g., pain, intensity)."
  },
  {
    word: "Benevolent",
    options: ["Cruel", "Selfish", "Kind", "Greedy"],
    correct: 2,
    explanation: "‘Benevolent’ describes someone who is kind and charitable."
  },
  {
    word: "Candid",
    options: ["Shy", "Honest", "Rude", "Careless"],
    correct: 1,
    explanation: "‘Candid’ means being open and honest in expression."
  },
  {
    word: "Dauntless",
    options: ["Fearless", "Lazy", "Smart", "Tired"],
    correct: 0,
    explanation: "‘Dauntless’ describes someone who is brave and not easily scared."
  },
  {
    word: "Eloquent",
    options: ["Silent", "Fluent", "Angry", "Nervous"],
    correct: 1,
    explanation: "‘Eloquent’ means fluent and persuasive in speaking or writing."
  },
  {
    word: "Frugal",
    options: ["Wasteful", "Generous", "Economical", "Expensive"],
    correct: 2,
    explanation: "‘Frugal’ means being economical with money and resources."
  },
  {
    word: "Gregarious",
    options: ["Shy", "Friendly", "Lonely", "Sad"],
    correct: 1,
    explanation: "‘Gregarious’ people enjoy being in social groups and making friends."
  },
  {
    word: "Hinder",
    options: ["Help", "Delay", "Speed", "Accept"],
    correct: 1,
    explanation: "‘Hinder’ means to delay or obstruct progress."
  },
  {
    word: "Imminent",
    options: ["Late", "Inevitable", "Soon", "Past"],
    correct: 2,
    explanation: "‘Imminent’ means something is about to happen very soon."
  },
  {
    word: "Jovial",
    options: ["Gloomy", "Cheerful", "Angry", "Quiet"],
    correct: 1,
    explanation: "‘Jovial’ describes a joyful, happy, and cheerful personality."
  }
];

let shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);

function startQuiz() {
  startScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timerInterval);
  timeLeft = 15;
  updateTimerDisplay();
  startTimer();

  const q = shuffledQuestions[currentQuestion];
  questionBox.innerHTML = `
    <div class="question-text">What does "<strong>${q.word}</strong>" mean?</div>
    <ul class="options">
      ${q.options.map((opt, index) => `
        <li>
          <label>
            <input type="radio" name="option" value="${index}">
            ${opt}
          </label>
        </li>
      `).join('')}
    </ul>
    <div id="explanation" class="explanation hidden"></div>
  `;
  submitBtn.textContent = "Submit";
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft === 0) {
      clearInterval(timerInterval);
      handleSubmit(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerDisplay.textContent = timeLeft;
}

function handleSubmit(autoSubmit = false) {
  if (submitBtn.textContent === "Next" || submitBtn.textContent === "Finish") {
    currentQuestion++;
    if (currentQuestion < shuffledQuestions.length) {
      loadQuestion();
    } else {
      showScore();
    }
    return;
  }

  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected && !autoSubmit) {
    alert("Please select an option before submitting.");
    return;
  }

  const selectedIndex = selected ? parseInt(selected.value) : -1;
  const currentQ = shuffledQuestions[currentQuestion];
  const labels = document.querySelectorAll('label');

  labels.forEach((label, idx) => {
    const input = label.querySelector('input');
    if (idx === currentQ.correct) {
      label.style.backgroundColor = "#c8f7c5";
      label.style.borderColor = "#28a745";
    } else if (input.checked) {
      label.style.backgroundColor = "#f8d7da";
      label.style.borderColor = "#dc3545";
    }
    input.disabled = true;
  });

  if (selectedIndex === currentQ.correct) {
    score++;
  }

  clearInterval(timerInterval);

  const explanationDiv = document.getElementById('explanation');
  explanationDiv.classList.remove('hidden');
  explanationDiv.textContent = "Explanation: " + currentQ.explanation;

  submitBtn.textContent = (currentQuestion === shuffledQuestions.length - 1) ? "Finish" : "Next";
}

function showScore() {
  questionBox.innerHTML = `
    <h2>Your Score:</h2>
    <p style="text-align: center;">You scored <strong>${score}</strong> out of <strong>${shuffledQuestions.length}</strong> correctly.</p>
  `;
  document.getElementById('timer').style.display = 'none';
  submitBtn.style.display = "none";
}

startBtn.addEventListener("click", startQuiz);
submitBtn.addEventListener("click", () => handleSubmit());
