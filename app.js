// The supplied three-question practice array is preserved.
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const restartButton = document.getElementById('restart');
const scoreEl = document.getElementById('score');
const progressLabel = document.getElementById('progress-label');
const scoreLive = document.getElementById('score-live');
const progressFill = document.getElementById('progress-fill');

function renderQuestion() {
  const current = questions[index];
  questionEl.textContent = current.text;
  answersEl.replaceChildren();
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  scoreEl.textContent = '';
  answered = false;
  nextButton.disabled = true;
  nextButton.hidden = false;
  restartButton.hidden = true;
  nextButton.textContent = index === questions.length - 1 ? 'See final score' : 'Next question';
  progressLabel.textContent = `Question ${index + 1} of ${questions.length}`;
  scoreLive.textContent = `Score: ${score}`;
  progressFill.style.width = `${(index / questions.length) * 100}%`;

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choice;
    button.addEventListener('click', () => selectAnswer(choiceIndex));
    answersEl.append(button);
  });
}

function selectAnswer(choiceIndex) {
  // Ignore repeat clicks so a question can contribute to the score only once.
  if (answered) return;
  answered = true;
  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  if (isCorrect) score += 1;

  [...answersEl.children].forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) button.classList.add('correct');
    if (buttonIndex === choiceIndex && !isCorrect) button.classList.add('incorrect');
  });

  feedbackEl.textContent = isCorrect ? 'Correct! Well done.' : `Incorrect. The correct answer is ${current.choices[current.answer]}.`;
  feedbackEl.classList.add(isCorrect ? 'good' : 'bad');
  scoreLive.textContent = `Score: ${score}`;
  nextButton.disabled = false;
}

function showFinalScore() {
  questionEl.textContent = 'Quiz complete!';
  answersEl.replaceChildren();
  feedbackEl.textContent = 'You have answered all three questions.';
  feedbackEl.className = 'feedback good';
  progressLabel.textContent = 'Completed';
  progressFill.style.width = '100%';
  scoreLive.textContent = `Score: ${score}`;
  scoreEl.textContent = `Your final score: ${score} out of ${questions.length}`;
  nextButton.hidden = true;
  restartButton.hidden = false;
}

nextButton.addEventListener('click', () => {
  if (!answered) return;
  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
  } else {
    showFinalScore();
  }
});

restartButton.addEventListener('click', () => {
  index = 0;
  score = 0;
  renderQuestion();
});

renderQuestion();
