/* ================================================
   Project : Interactive Quiz Website — QuizWave
   File    : script.js
   Purpose : All quiz logic — questions, scoring,
             navigation, and result display
   ================================================ */

/* ──────────────────────────────────────────────
   1. QUIZ DATA — Array of question objects
   Each object has: question, options[], answer
   ────────────────────────────────────────────── */
const quizQuestions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["O2", "H2O", "CO2", "HO"],
    answer: "H2O"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Michelangelo", "Leonardo da Vinci"],
    answer: "Leonardo da Vinci"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  }
];

/* ──────────────────────────────────────────────
   2. STATE VARIABLES
   ────────────────────────────────────────────── */
let currentQuestionIndex = 0;   // tracks which question is showing
let score                 = 0;   // user's running score
let selectedAnswer        = null; // stores the user's selected option

/* ──────────────────────────────────────────────
   3. DOM ELEMENT REFERENCES
   ────────────────────────────────────────────── */
const startScreen      = document.getElementById("start-screen");
const quizScreen       = document.getElementById("quiz-screen");
const resultScreen     = document.getElementById("result-screen");

const startBtn         = document.getElementById("start-btn");
const nextBtn          = document.getElementById("next-btn");
const submitBtn        = document.getElementById("submit-btn");
const restartBtn       = document.getElementById("restart-btn");

const questionText     = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCounter  = document.getElementById("question-counter");
const scoreTracker     = document.getElementById("score-tracker");
const alertMsg         = document.getElementById("alert-msg");
const progressBar      = document.getElementById("progress-bar");

const resultEmoji      = document.getElementById("result-emoji");
const resultHeading    = document.getElementById("result-heading");
const resultScore      = document.getElementById("result-score");
const resultMessage    = document.getElementById("result-message");
const resultBar        = document.getElementById("result-bar");

/* ──────────────────────────────────────────────
   4. HELPER — show / hide screens
   ────────────────────────────────────────────── */
function showScreen(screenEl) {
  // Remove 'active' from all cards first
  document.querySelectorAll(".card").forEach(card => card.classList.remove("active"));
  // Show the requested screen
  screenEl.classList.add("active");
}

/* ──────────────────────────────────────────────
   5. LOAD A QUESTION onto the quiz screen
   ────────────────────────────────────────────── */
function loadQuestion() {
  // Reset state for this question
  selectedAnswer = null;
  alertMsg.textContent = "";

  const current = quizQuestions[currentQuestionIndex];
  const total   = quizQuestions.length;

  // Update question counter and score display
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
  scoreTracker.textContent    = `Score: ${score}`;

  // Update progress bar width
  const progressPercent = ((currentQuestionIndex) / total) * 100;
  progressBar.style.width = progressPercent + "%";

  // Set the question text
  questionText.textContent = current.question;

  // Clear previous options
  optionsContainer.innerHTML = "";

  // Create a button for each option
  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(btn, option));
    optionsContainer.appendChild(btn);
  });

  // Show "Next" or "Submit" depending on position
  if (currentQuestionIndex === total - 1) {
    nextBtn.style.display   = "none";
    submitBtn.style.display = "inline-block";
  } else {
    nextBtn.style.display   = "inline-block";
    submitBtn.style.display = "none";
  }
}

/* ──────────────────────────────────────────────
   6. HANDLE OPTION SELECTION
   ────────────────────────────────────────────── */
function selectOption(clickedBtn, option) {
  // Remove 'selected' class from all options first
  document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));

  // Mark the clicked button as selected
  clickedBtn.classList.add("selected");

  // Store the selected answer
  selectedAnswer = option;

  // Clear any alert message
  alertMsg.textContent = "";
}

/* ──────────────────────────────────────────────
   7. CHECK ANSWER — highlight correct / wrong
   Returns true if correct, false if wrong
   ────────────────────────────────────────────── */
function checkAnswer() {
  const correctAnswer = quizQuestions[currentQuestionIndex].answer;
  const allOptions    = document.querySelectorAll(".option-btn");

  let isCorrect = false;

  allOptions.forEach(btn => {
    // Disable all buttons after answering
    btn.disabled = true;

    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct"); // always highlight correct answer
    }
    if (btn.textContent === selectedAnswer && selectedAnswer !== correctAnswer) {
      btn.classList.add("wrong");   // highlight user's wrong choice
    }
  });

  if (selectedAnswer === correctAnswer) {
    isCorrect = true;
    score++;                                         // increment score
    scoreTracker.textContent = `Score: ${score}`;   // update live score
  }

  return isCorrect;
}

/* ──────────────────────────────────────────────
   8. SHOW RESULTS on the result screen
   ────────────────────────────────────────────── */
function showResults() {
  showScreen(resultScreen);

  const total      = quizQuestions.length;
  const percentage = Math.round((score / total) * 100);

  // Update score text
  resultScore.textContent = `You scored ${score} out of ${total} (${percentage}%)`;

  // Animate the result bar after short delay
  setTimeout(() => {
    resultBar.style.width = percentage + "%";
  }, 200);

  // Determine performance message
  if (percentage >= 80) {
    resultEmoji.textContent   = "🏆";
    resultHeading.textContent = "Excellent!";
    resultMessage.textContent = "Outstanding performance! You clearly know your stuff. Keep it up!";
  } else if (percentage >= 50) {
    resultEmoji.textContent   = "👍";
    resultHeading.textContent = "Good Job!";
    resultMessage.textContent = "Solid effort! You got more right than wrong. A little more practice and you'll ace it!";
  } else {
    resultEmoji.textContent   = "😅";
    resultHeading.textContent = "Try Again!";
    resultMessage.textContent = "Don't worry — every attempt makes you smarter. Review the topics and give it another shot!";
  }
}

/* ──────────────────────────────────────────────
   9. RESTART QUIZ — reset everything
   ────────────────────────────────────────────── */
function restartQuiz() {
  currentQuestionIndex = 0;
  score                = 0;
  selectedAnswer       = null;

  progressBar.style.width = "0%";

  showScreen(startScreen);
}

/* ──────────────────────────────────────────────
   10. EVENT LISTENERS
   ────────────────────────────────────────────── */

// Start button — go to quiz screen
startBtn.addEventListener("click", () => {
  showScreen(quizScreen);
  loadQuestion();
});

// Next button — validate selection, check answer, load next question
nextBtn.addEventListener("click", () => {
  // Guard: user must select an answer first
  if (!selectedAnswer) {
    alertMsg.textContent = "⚠️ Please select an answer before continuing.";
    return;
  }

  // Check answer and highlight result
  checkAnswer();

  // Short delay so user can see the highlight, then move on
  setTimeout(() => {
    currentQuestionIndex++;
    loadQuestion();
  }, 700);
});

// Submit button — validate, check, then show results
submitBtn.addEventListener("click", () => {
  // Guard: user must select an answer first
  if (!selectedAnswer) {
    alertMsg.textContent = "⚠️ Please select an answer before submitting.";
    return;
  }

  // Check final answer
  checkAnswer();

  // Short delay so user can see the highlight before result screen
  setTimeout(() => {
    showResults();
  }, 800);
});

// Restart button — go back to start screen
restartBtn.addEventListener("click", restartQuiz);