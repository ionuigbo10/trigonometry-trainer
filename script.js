const form = document.querySelector("#answer-form");
const answer = document.querySelector("#answer");
const feedback = document.querySelector("#feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = answer.valueAsNumber === 5
    ? "Correct! √(3² + 4²) = 5 cm."
    : "Try again. Square both shorter sides, add them, then take the square root.";
});
