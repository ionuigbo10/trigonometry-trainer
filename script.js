const questions = [
  {
    topic: "Pythagoras",
    prompt: "The two sides that meet at the right angle are 3 cm and 4 cm long. What is the length of the hypotenuse?",
    diagramDescription: "Right-angled triangle with a 4 cm base, a 3 cm vertical side and an unknown hypotenuse",
    angleLabel: "",
    baseLabel: "4 cm",
    verticalLabel: "3 cm",
    hypotenuseLabel: "? cm",
    correctAnswer: 5,
    answerLabel: "Your answer (cm)",
    explanation: "√(3² + 4²) = 5 cm.",
    hint: "Square 3 and 4, add the results, then take the square root.",
  },
  {
    topic: "SOHCAHTOA · Sine",
    prompt: "What is sin θ? Give your answer as a decimal.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 3 cm opposite side and a 5 cm hypotenuse",
    angleLabel: "θ",
    baseLabel: "",
    verticalLabel: "3 cm",
    hypotenuseLabel: "5 cm",
    correctAnswer: 0.6,
    answerLabel: "Your answer (decimal)",
    explanation: "sine = opposite ÷ hypotenuse = 3 ÷ 5.",
    hint: "Use SOH. Divide the side opposite θ by the hypotenuse.",
  },
];

const form = document.querySelector("#answer-form");
const answerInput = document.querySelector("#answer");
const feedback = document.querySelector("#feedback");
const score = document.querySelector("#score");

const nextButton = document.querySelector("#next-question");
const correctQuestionIndexes = new Set();
let questionIndex = 0;

function showScore() {
  score.textContent = `Score: ${correctQuestionIndexes.size} / ${questions.length}`;
}

function showQuestion() {
  const question = questions[questionIndex];
  document.querySelector("#question").textContent =
    `Question ${questionIndex + 1} of ${questions.length} · ${question.topic}`;
  document.querySelector("#question-prompt").textContent = question.prompt;
  document.querySelector("#diagram-title").textContent = question.diagramDescription;
  document.querySelector("#angle-label").textContent = question.angleLabel;
  document.querySelector("#base-label").textContent = question.baseLabel;
  document.querySelector("#vertical-label").textContent = question.verticalLabel;
  document.querySelector("#hypotenuse-label").textContent = question.hypotenuseLabel;
  document.querySelector("#answer-label").textContent = question.answerLabel;

  form.reset();
  feedback.textContent = "";
  nextButton.textContent = questionIndex === questions.length - 1 ? "Start again" : "Next question";
}

nextButton.addEventListener("click", () => {
  questionIndex = (questionIndex + 1) % questions.length;
  if (questionIndex === 0) {
    correctQuestionIndexes.clear();
    showScore();
  }
  showQuestion();
  answerInput.focus();
});

form.addEventListener("submit", (event) => {
  // Keep the page open so the learner can see the feedback.
  event.preventDefault();

  const question = questions[questionIndex];
  const learnerAnswer = answerInput.valueAsNumber;

  if (learnerAnswer === question.correctAnswer) {
    correctQuestionIndexes.add(questionIndex);
    showScore();
    feedback.textContent = `Correct! ${question.explanation}`;
  } else {
    feedback.textContent = `Try again. ${question.hint}`;
  }
});

showQuestion();
showScore();
