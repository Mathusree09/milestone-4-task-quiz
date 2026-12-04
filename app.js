const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('next');
const restartBtn = document.getElementById('restart');
const quizBodyEl = document.getElementById('quiz-body');
const progressTextEl = document.getElementById('progress-text');
const progressBarEl = document.getElementById('progress-bar');

/**
 * Updates the feedback banner text and visual state.
 * @param {string} message
 * @param {'' | 'is-correct' | 'is-incorrect' | 'is-warning'} stateClass
 */
function setFeedback(message, stateClass = '') {
  feedbackEl.textContent = message;
  feedbackEl.className = stateClass ? `feedback ${stateClass}` : 'feedback';
}

/**
 * Handles selecting an answer choice for the active question.
 * Counts each question at most once and displays feedback.
 * @param {number} selectedIndex
 */
function handleAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  const current = questions[index];
  const buttons = answersEl.querySelectorAll('button');
  const isCorrect = selectedIndex === current.answer;

  if (isCorrect) {
    score += 1;
    setFeedback('Correct!', 'is-correct');
  } else {
    setFeedback(
      `Incorrect. Correct answer: ${current.choices[current.answer]}`,
      'is-incorrect'
    );
  }

  buttons.forEach((btn, choiceIdx) => {
    btn.disabled = true;
    btn.setAttribute('aria-pressed', String(choiceIdx === selectedIndex));

    if (choiceIdx === current.answer) {
      btn.classList.add('is-correct');
    } else if (choiceIdx === selectedIndex && !isCorrect) {
      btn.classList.add('is-incorrect');
    }
  });
}

/**
 * Renders the current question and its answer buttons.
 */
function render() {
  const current = questions[index];
  const total = questions.length;

  answered = false;
  quizBodyEl.hidden = false;
  scoreEl.hidden = true;
  scoreEl.textContent = '';
  nextBtn.hidden = false;
  restartBtn.hidden = true;

  progressTextEl.textContent = `Question ${index + 1} of ${total}`;
  progressBarEl.style.width = `${((index + 1) / total) * 100}%`;

  questionEl.textContent = current.text;
  setFeedback('');
  answersEl.replaceChildren();

  current.choices.forEach((choiceText, choiceIdx) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.setAttribute('aria-pressed', 'false');

    const letterSpan = document.createElement('span');
    letterSpan.className = 'answer-letter';
    letterSpan.setAttribute('aria-hidden', 'true');
    letterSpan.textContent = OPTION_LETTERS[choiceIdx] || String(choiceIdx + 1);

    const labelSpan = document.createElement('span');
    labelSpan.className = 'answer-label';
    labelSpan.textContent = choiceText;

    button.append(letterSpan, labelSpan);
    button.addEventListener('click', () => handleAnswer(choiceIdx));
    answersEl.appendChild(button);
  });

  nextBtn.textContent = index === total - 1 ? 'Finish Quiz' : 'Next';
}

/**
 * Displays the final score summary and the Restart Quiz action.
 */
function showFinalScore() {
  const total = questions.length;
  quizBodyEl.hidden = true;
  nextBtn.hidden = true;
  restartBtn.hidden = false;
  progressTextEl.textContent = 'Completed';
  progressBarEl.style.width = '100%';

  scoreEl.hidden = false;
  scoreEl.textContent = `Final score: ${score} out of ${total}`;
  restartBtn.focus();
}

/**
 * Resets quiz state and renders the first question.
 */
function restartQuiz() {
  index = 0;
  score = 0;
  answered = false;
  render();
}

nextBtn.addEventListener('click', () => {
  if (!answered) {
    setFeedback('Please select an answer before continuing.', 'is-warning');
    return;
  }

  index += 1;
  if (index < questions.length) {
    render();
  } else {
    showFinalScore();
  }
});

restartBtn.addEventListener('click', restartQuiz);

render();
