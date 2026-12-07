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
  {
    topic: "SOHCAHTOA · Cosine",
    prompt: "What is cos θ? Give your answer as a decimal.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 4 cm adjacent side and a 5 cm hypotenuse",
    angleLabel: "θ",
    baseLabel: "4 cm",
    verticalLabel: "",
    hypotenuseLabel: "5 cm",
    correctAnswer: 0.8,
    answerLabel: "Your answer (decimal)",
    explanation: "cos θ = adjacent ÷ hypotenuse = 4 ÷ 5 = 0.8.",
    hint: "Use CAH. Divide the side adjacent to θ by the hypotenuse.",
  },
  {
    topic: "SOHCAHTOA · Tangent",
    prompt: "What is tan θ? Give your answer as a decimal.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 3 cm opposite side and a 4 cm adjacent side",
    angleLabel: "θ",
    baseLabel: "4 cm",
    verticalLabel: "3 cm",
    hypotenuseLabel: "",
    correctAnswer: 0.75,
    answerLabel: "Your answer (decimal)",
    explanation: "tan θ = opposite ÷ adjacent = 3 ÷ 4 = 0.75.",
    hint: "Use TOA. Divide the side opposite θ by the side adjacent to θ.",
  },
  {
    topic: "Pythagoras",
    prompt: "Find the hypotenuse.",
    diagramDescription: "Right-angled triangle with 8 cm base, 6 cm vertical side and unknown hypotenuse.",
    angleLabel: "",
    baseLabel: "8 cm",
    verticalLabel: "6 cm",
    hypotenuseLabel: "? cm",
    correctAnswer: 10,
    answerLabel: "Your answer (cm)",
    explanation: "√(6² + 8²) = 10 cm.",
    hint: "Add the squares of the two shorter sides and take the square root.",
  },
  {
    topic: "Pythagoras",
    prompt: "Find the missing vertical side.",
    diagramDescription: "Right-angled triangle with 12 cm base, unknown vertical side and 13 cm hypotenuse.",
    angleLabel: "",
    baseLabel: "12 cm",
    verticalLabel: "? cm",
    hypotenuseLabel: "13 cm",
    correctAnswer: 5,
    answerLabel: "Your answer (cm)",
    explanation: "√(13² − 12²) = 5 cm.",
    hint: "Subtract the square of the base from the square of the hypotenuse.",
  },
  {
    topic: "Pythagoras",
    prompt: "Find the missing base.",
    diagramDescription: "Right-angled triangle with unknown base, 15 cm vertical side and 17 cm hypotenuse.",
    angleLabel: "",
    baseLabel: "? cm",
    verticalLabel: "15 cm",
    hypotenuseLabel: "17 cm",
    correctAnswer: 8,
    answerLabel: "Your answer (cm)",
    explanation: "√(17² − 15²) = 8 cm.",
    hint: "Subtract 15² from 17², then take the square root.",
  },
  {
    topic: "Pythagoras",
    prompt: "Find the hypotenuse.",
    diagramDescription: "Right-angled triangle with 24 cm base, 7 cm vertical side and unknown hypotenuse.",
    angleLabel: "",
    baseLabel: "24 cm",
    verticalLabel: "7 cm",
    hypotenuseLabel: "? cm",
    correctAnswer: 25,
    answerLabel: "Your answer (cm)",
    explanation: "√(7² + 24²) = 25 cm.",
    hint: "Use both shorter sides in Pythagoras’ theorem.",
  },
  {
    topic: "SOHCAHTOA · Sine",
    prompt: "Find sin θ as a decimal.",
    diagramDescription: "Right-angled triangle with angle θ at the left, 7 cm vertical side and 25 cm hypotenuse.",
    angleLabel: "θ",
    baseLabel: "",
    verticalLabel: "7 cm",
    hypotenuseLabel: "25 cm",
    correctAnswer: 0.28,
    answerLabel: "Your answer (decimal)",
    explanation: "sin θ = 7 ÷ 25 = 0.28.",
    hint: "Use SOH. Divide the opposite side by the hypotenuse.",
  },
  {
    topic: "SOHCAHTOA · Cosine",
    prompt: "Find cos θ as a decimal.",
    diagramDescription: "Right-angled triangle with angle θ at the left, 24 cm base and 25 cm hypotenuse.",
    angleLabel: "θ",
    baseLabel: "24 cm",
    verticalLabel: "",
    hypotenuseLabel: "25 cm",
    correctAnswer: 0.96,
    answerLabel: "Your answer (decimal)",
    explanation: "cos θ = 24 ÷ 25 = 0.96.",
    hint: "Use CAH. Divide the adjacent side by the hypotenuse.",
  },
  {
    topic: "SOHCAHTOA · Tangent",
    prompt: "Find tan θ to 2 decimal places.",
    diagramDescription: "Right-angled triangle with angle θ at the left, 12 cm base and 5 cm vertical side.",
    angleLabel: "θ",
    baseLabel: "12 cm",
    verticalLabel: "5 cm",
    hypotenuseLabel: "",
    correctAnswer: 0.42,
    answerLabel: "Your answer (decimal, 2 decimal places)",
    explanation: "tan θ = 5 ÷ 12, which rounds to 0.42.",
    hint: "Use TOA. Divide the opposite side by the adjacent side and round to 2 decimal places.",
  },
  {
    topic: "SOHCAHTOA · Sine",
    prompt: "The marked angle is 30°. Find the side opposite it.",
    diagramDescription: "Right-angled triangle with angle 30° at the left, unknown vertical side and 14 cm hypotenuse.",
    angleLabel: "30°",
    baseLabel: "",
    verticalLabel: "? cm",
    hypotenuseLabel: "14 cm",
    correctAnswer: 7,
    answerLabel: "Your answer (cm)",
    explanation: "Opposite = 14 × sin 30° = 7 cm.",
    hint: "Use SOH. Multiply the hypotenuse by sin 30°.",
  },
  {
    topic: "SOHCAHTOA · Cosine",
    prompt: "The marked angle is 60°. Find the length of the adjacent side.",
    diagramDescription: "Right-angled triangle with angle 60° at the left, unknown base and 18 cm hypotenuse.",
    angleLabel: "60°",
    baseLabel: "? cm",
    verticalLabel: "",
    hypotenuseLabel: "18 cm",
    correctAnswer: 9,
    answerLabel: "Your answer (cm)",
    explanation: "Adjacent = 18 × cos 60° = 9 cm.",
    hint: "Use CAH. Multiply the hypotenuse by cos 60°.",
  },
  {
    topic: "SOHCAHTOA · Tangent",
    prompt: "The marked angle is 45°. Find the length of the opposite side.",
    diagramDescription: "Right-angled triangle with angle 45° at the left, 9 cm base and unknown vertical side.",
    angleLabel: "45°",
    baseLabel: "9 cm",
    verticalLabel: "? cm",
    hypotenuseLabel: "",
    correctAnswer: 9,
    answerLabel: "Your answer (cm)",
    explanation: "Opposite = 9 × tan 45° = 9 cm.",
    hint: "Use TOA. Multiply the adjacent side by tan 45°.",
  },
  {
    topic: "SOHCAHTOA · Inverse sine",
    prompt: "Find θ to the nearest degree.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 6 cm opposite side and a 10 cm hypotenuse.",
    angleLabel: "θ",
    baseLabel: "",
    verticalLabel: "6 cm",
    hypotenuseLabel: "10 cm",
    correctAnswer: 37,
    answerLabel: "Your answer (degrees)",
    explanation: "θ = sin⁻¹(6 ÷ 10) ≈ 36.87°, which rounds to 37°.",
    hint: "Divide the opposite side by the hypotenuse. Apply inverse sine to that ratio, then round.",
  },
  {
    topic: "SOHCAHTOA · Inverse cosine",
    prompt: "Find θ to 1 decimal place.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 12 cm adjacent side and a 13 cm hypotenuse.",
    angleLabel: "θ",
    baseLabel: "12 cm",
    verticalLabel: "",
    hypotenuseLabel: "13 cm",
    correctAnswer: 22.6,
    answerLabel: "Your answer (degrees)",
    explanation: "θ = cos⁻¹(12 ÷ 13) ≈ 22.62°, which rounds to 22.6°.",
    hint: "Divide the adjacent side by the hypotenuse. Apply inverse cosine to that ratio, then round.",
  },
  {
    topic: "SOHCAHTOA · Inverse tangent",
    prompt: "Find θ to 2 decimal places.",
    diagramDescription: "Right-angled triangle with angle θ at the left, a 7 cm opposite side and a 10 cm adjacent side.",
    angleLabel: "θ",
    baseLabel: "10 cm",
    verticalLabel: "7 cm",
    hypotenuseLabel: "",
    correctAnswer: 34.99,
    answerLabel: "Your answer (degrees)",
    explanation: "θ = tan⁻¹(7 ÷ 10) ≈ 34.992°, which rounds to 34.99°.",
    hint: "Divide the opposite side by the adjacent side. Apply inverse tangent to that ratio, then round.",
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
  if (questionIndex === questions.length - 1) {
    questionIndex = 0;
    correctQuestionIndexes.clear();
    showScore();
  } else {
    questionIndex += 1;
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

const calculatorForm = document.querySelector("#calculator-form");
const operationInput = document.querySelector("#calculator-operation");
const firstNumber = document.querySelector("#calculator-first");
const firstNumberLabel = document.querySelector("#calculator-first-label");
const secondNumber = document.querySelector("#calculator-second");
const secondNumberField = document.querySelector("#calculator-second-field");
const calculatorResult = document.querySelector("#calculator-result");

const operations = {
  add: { label: "First number", usesSecondNumber: true, calculate: (a, b) => a + b },
  subtract: { label: "First number", usesSecondNumber: true, calculate: (a, b) => a - b },
  multiply: { label: "First number", usesSecondNumber: true, calculate: (a, b) => a * b },
  divide: { label: "First number", usesSecondNumber: true, calculate: (a, b) => a / b },
  square: { label: "Number", calculate: (a) => a ** 2 },
  sqrt: { label: "Number", calculate: Math.sqrt },
  sin: { label: "Angle (degrees)", calculate: (a) => a % 180 === 0 ? 0 : Math.sin(toRadians(a)) },
  cos: { label: "Angle (degrees)", calculate: (a) => Math.abs(a % 180) === 90 ? 0 : Math.cos(toRadians(a)) },
  tan: {
    label: "Angle (degrees)",
    calculate: (a) => Math.abs(a % 180) === 90 ? NaN : Math.tan(toRadians(a)),
  },
  asin: { label: "Ratio", resultUnit: "°", calculate: (a) => toDegrees(Math.asin(a)) },
  acos: { label: "Ratio", resultUnit: "°", calculate: (a) => toDegrees(Math.acos(a)) },
  atan: { label: "Ratio", resultUnit: "°", calculate: (a) => toDegrees(Math.atan(a)) },
};

function toRadians(degrees) {
  return (degrees % 360) * Math.PI / 180;
}

function toDegrees(radians) {
  return radians * 180 / Math.PI;
}

function showCalculatorFields() {
  const operation = operations[operationInput.value];
  firstNumberLabel.textContent = operation.label;
  secondNumberField.hidden = !operation.usesSecondNumber;
  secondNumber.disabled = secondNumberField.hidden;
}

operationInput.addEventListener("change", showCalculatorFields);
calculatorForm.addEventListener("input", () => {
  calculatorResult.value = "";
});

calculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const operation = operations[operationInput.value];
  const result = operation.calculate(firstNumber.valueAsNumber, secondNumber.valueAsNumber);

  calculatorResult.value = Number.isFinite(result)
    ? `Result: ${Number(result.toPrecision(12))}${operation.resultUnit ?? ""}`
    : "This calculation has no finite real result.";
});

showCalculatorFields();
