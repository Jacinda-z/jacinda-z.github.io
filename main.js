// Three-question quiz using the Lab Week 6 plain JavaScript structure.
const questions = [
  {
    question: "Which organs do seals use to breathe?",
    options: ["Gills", "Lungs", "Skin"],
    correct: 1,
    explanation: "Seals are mammals and breathe air through lungs."
  },
  {
    question: "What helps reduce heat loss in seals?",
    options: ["Blubber", "Feathers", "A hard shell"],
    correct: 0,
    explanation: "Blubber provides insulation in cold water."
  },
  {
    question: "What can seals detect with their whiskers?",
    options: ["Sunlight", "The colour of rocks", "Water movements"],
    correct: 2,
    explanation: "Sensitive whiskers help seals detect water movements."
  }
];

const count = document.getElementById("question-count");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const next = document.getElementById("next");
let index = 0;
let score = 0;
let answered = false;
let finished = false;

function showQuestion() {
  const item = questions[index];
  answered = false;
  count.textContent = `Question ${index + 1} of ${questions.length}`;
  question.textContent = item.question;
  feedback.textContent = "";
  next.hidden = true;
  answers.replaceChildren();
  item.options.forEach((option, choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(choice));
    answers.append(button);
  });
}

function selectAnswer(choice) {
  if (answered || finished) return;
  answered = true;
  const item = questions[index];
  answers.querySelectorAll("button").forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    else if (i === choice) button.classList.add("incorrect");
  });
  if (choice === item.correct) score++;
  feedback.textContent = (choice === item.correct ? "Correct. " : "Incorrect. ") + item.explanation;
  next.textContent = index === questions.length - 1 ? "View score →" : "Next question →";
  next.hidden = false;
  next.focus();
}

next.addEventListener("click", () => {
  if (finished) {
    index = 0;
    score = 0;
    finished = false;
    showQuestion();
    answers.querySelector("button").focus();
  } else if (index < questions.length - 1) {
    index++;
    showQuestion();
    answers.querySelector("button").focus();
  } else {
    finished = true;
    count.textContent = "Quiz complete";
    question.textContent = `Score: ${score} of ${questions.length}`;
    answers.replaceChildren();
    feedback.textContent = "";
    next.textContent = "Restart quiz ↻";
  }
});

showQuestion();
