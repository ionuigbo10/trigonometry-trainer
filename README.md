# GCSE Trigonometry Trainer

A browser-based revision quiz for GCSE maths students practising Pythagoras and SOHCAHTOA. Learners work through 17 questions with labelled triangle diagrams, check each answer as they go, and see their score for the round.

## Contents

- [Project goals](#project-goals)
- [User experience](#user-experience)
- [Design](#design)
- [Features](#features)
- [Acceptance criteria and testing](#acceptance-criteria-and-testing)
- [Accessibility](#accessibility)
- [Technologies and tools](#technologies-and-tools)
- [Run locally](#run-locally)
- [Development history](#development-history)

## Project goals

- Give GCSE learners a place to practise right-angled triangle problems.
- Help learners understand their mistakes with a hint after an incorrect answer and a worked calculation after a correct one.
- Build a static website using HTML, CSS, and vanilla JavaScript.

## User experience

The quiz is for learners who already know the basics of Pythagoras and SOHCAHTOA and want to practise applying them.

### User stories

- As a learner, I want to see the sides and angles labelled so I can identify the information given.
- As a learner, I want a hint after a wrong answer so I can try the question again.
- As a learner, I want to see how far through the quiz I am and how many questions I’ve answered correctly.

### Learner journey

1. Open the trainer and read the first question and its diagram.
2. Enter a number in the answer field and select **Check answer**.
3. Read the feedback and try again if needed.
4. Select **Next question** to continue. On question 17, choose **Start again** to return to question 1 and reset the score.

## Design

The page uses a single question card so the prompt, diagram, and answer field stay together. CSS gives the card a maximum width and lets the answer controls wrap on narrower screens. Inline SVG keeps the diagram and labels sharp when resized.

| Element | Colour |
| --- | --- |
| Page background | `#f3f5fc` |
| Question card | `#ffffff` |
| Main text | `#1c2440` |
| Header | `#25205c` |
| Primary button | `#373174` |

## Features

- **Fixed question bank.** Find missing sides using Pythagoras, calculate sine, cosine and tangent ratios, and use inverse trig to find angles. Questions state the required rounding where it applies.
- **Labelled triangle diagrams.** JavaScript fills in the side and angle labels from the current question object.
- **Immediate feedback.** Correct answers show a short explanation. Wrong answers show a hint.
- **Score and progress.** The heading shows the current question and the total. A JavaScript `Set` stores the indexes of correctly answered questions so each one can earn only one point per round.

## Acceptance criteria and testing

| Behaviour | Verification |
| --- | --- |
| Correct answers show an explanation and award a point. | Checked all 17 expected answers in Node.js. |
| Incorrect answers show a hint and leave the score unchanged. | Checked incorrect submissions in Node.js. |
| Repeated correct answers earn one point per question. | Checked duplicate submissions in Node.js. |
| Navigation visits all 17 questions in order. | Checked the heading at each step in Node.js. |
| **Start again** resets the score and returns to question 1. | Checked the last-to-first transition in Node.js. |

The Node.js checks exercise the quiz logic with stand-ins for the browser elements.

## Accessibility

- The answer input has a visible label with the expected unit or format.
- Each SVG has a title describing the information shown in the diagram.
- The score and feedback use status regions so assistive technology can announce updates.
- Native form controls support keyboard use, with visible focus styles in CSS.

## Technologies and tools

- **HTML** for the structure and answer form
- **CSS** for layout, colour and focus styles
- **SVG** for the triangle diagrams
- **Vanilla JavaScript** for questions, navigation, feedback and scoring
- **Node.js** for local logic checks
- **Git and GitHub** for version control

## Run locally

```bash
git clone https://github.com/ionuigbo10/trigonometry-trainer.git
cd trigonometry-trainer
```

Open `index.html` in a browser. The trainer runs directly from the file.

## Development history

The [commit history](https://github.com/ionuigbo10/trigonometry-trainer/commits/main/) reconstructs the build from a single Pythagoras question to the full quiz. To add a question, copy an entry in the `questions` array in [`script.js`](script.js) and update its prompt, diagram labels, answer, explanation and hint. The quiz uses the array length to update the progress and score totals.
