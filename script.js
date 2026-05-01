const SENTENCES = [
  "The quick brown fox jumps over the lazy dog.",
  "Programming is the art of solving problems with code.",
  "Practice makes perfect when it comes to typing fast.",
  "Consistency and focus are the keys to improvement.",
  "Every expert was once a beginner who never gave up."
];
const DURATION = 60;

let timer, timeLeft = DURATION, started = false;
let currentText = '', correctChars = 0, totalTyped = 0;

const promptText  = document.getElementById('promptText');
const userInput   = document.getElementById('userInput');
const timerEl     = document.getElementById('timer');
const wpmEl       = document.getElementById('wpmDisplay');
const accuracyEl  = document.getElementById('accuracy');
const bestScoreEl = document.getElementById('bestScore');
const restartBtn  = document.getElementById('restartBtn');

function loadBestScore() {
  const saved = localStorage.getItem('typingTest.bestWPM');
  bestScoreEl.textContent = saved || 0;
}
function saveBestScore(wpm) {
  const prev = parseInt(localStorage.getItem('typingTest.bestWPM') || 0);
  if (wpm > prev) {
    localStorage.setItem('typingTest.bestWPM', wpm);
    bestScoreEl.textContent = wpm;
  }
}
function getRandomText() {
  return SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
}
function calculateWPM(chars, seconds) {
  const words = chars / 5;
  const minutes = (DURATION - seconds) / 60;
  return minutes > 0 ? Math.round(words / minutes) : 0;
}
function calculateAccuracy(correct, total) {
  if (total === 0) return '100%';
  return Math.round((correct / total) * 100) + '%';
}
function startTimer() {
  if (started) return;
  started = true;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) endTest();
  }, 1000);
}
function endTest() {
  clearInterval(timer);
  userInput.disabled = true;
  const wpm = calculateWPM(correctChars, 0);
  wpmEl.textContent = wpm;
  saveBestScore(wpm);
}
function resetTest() {
  clearInterval(timer);
  started = false; timeLeft = DURATION;
  correctChars = 0; totalTyped = 0;
  timerEl.textContent = DURATION;
  wpmEl.textContent = 0;
  accuracyEl.textContent = '100%';
  userInput.value = '';
  userInput.disabled = false;
  currentText = getRandomText();
  promptText.textContent = currentText;
  userInput.focus();
}
userInput.addEventListener('input', () => {
  startTimer();
  const typed = userInput.value;
  totalTyped = typed.length;
  correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correctChars++;
  }
  const elapsed = DURATION - timeLeft;
  if (elapsed > 0) {
    const wpm = calculateWPM(correctChars, timeLeft);
    wpmEl.textContent = wpm;
  }
  accuracyEl.textContent = calculateAccuracy(correctChars, totalTyped);
});
restartBtn.addEventListener('click', resetTest);
window.addEventListener('load', () => { loadBestScore(); resetTest(); });

