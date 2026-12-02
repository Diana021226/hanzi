let currentLang = localStorage.getItem('siteLang') || 'ru';
let currentIndex = 0;
let score = 0;
let answered = false;
let shuffledExercises = [];

const card = document.getElementById('exerciseCard');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const scoreEl = document.getElementById('score');
const currentNum = document.getElementById('currentNum');
const totalNum = document.getElementById('totalNum');
const langCheckbox = document.getElementById('langCheckbox');
const pageTitle = document.getElementById('pageTitle');
const navGuide = document.getElementById('navGuide');
const navExercises = document.getElementById('navExercises');
const navPart2 = document.getElementById('navPart2');

function updateUIText() {
  const isRu = currentLang === 'ru';
  if (langCheckbox) langCheckbox.checked = !isRu;
  
  if (pageTitle) pageTitle.textContent = isRu ? 'Упражнения 2' : 'Exercises 2';
  if (navGuide) navGuide.textContent = isRu ? 'Справочник' : 'Guide';
  if (navExercises) navExercises.textContent = isRu ? 'Упражнения 1' : 'Exercises 1';
  if (navPart2) navPart2.textContent = isRu ? 'Упражнения 2' : 'Exercises 2';
  
  const progressText = document.querySelector('.progress');
  const scoreText = document.querySelector('.score');
  if (progressText) progressText.innerHTML = isRu 
    ? `Задание <span id="currentNum">${currentIndex + 1}</span> из <span id="totalNum">${shuffledExercises.length}</span>`
    : `Task <span id="currentNum">${currentIndex + 1}</span> of <span id="totalNum">${shuffledExercises.length}</span>`;
  if (scoreText) scoreText.innerHTML = isRu 
    ? `Правильно: <span id="score">${score}</span>` 
    : `Correct: <span id="score">${score}</span>`;
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initGame() {
  shuffledExercises = shuffleArray(exercisesPart2);
  currentIndex = 0;
  score = 0;
  renderExercise();
}

function renderExercise() {
  answered = false;
  feedback.textContent = '';
  feedback.className = 'feedback';
  nextBtn.style.display = 'none';
  if (nextBtn) nextBtn.textContent = currentLang === 'ru' ? 'Следующее задание →' : 'Next task →';

  const ex = shuffledExercises[currentIndex];
  updateUIText();

  let first = ex.firstChar ? `<span class="inline-char">${ex.firstChar}</span>` : '';
  let second = ex.secondChar ? `<span class="inline-char">${ex.secondChar}</span>` : '';
  let wordHtml = '';

  if (ex.position === "bottom") {
    wordHtml = `
      ${first}
      <div class="char-vertical" style="display: inline-flex; vertical-align: middle;">
        <div class="char-top">${ex.remainder}</div>
        <div class="char-bottom"><span class="blank">?</span></div>
      </div>
      ${second}
    `;
  } else if (ex.position === "top") {
    wordHtml = `
      ${first}
      <div class="char-vertical" style="display: inline-flex; vertical-align: middle;">
        <div class="char-top"><span class="blank">?</span></div>
        <div class="char-bottom">${ex.remainder}</div>
      </div>
      ${second}
    `;
  } else {
    wordHtml = `
      ${first}
      <span class="inline-char"><span class="blank">?</span>${ex.remainder}</span>
      ${second}
    `;
  }

  const optionsHtml = ex.options.map(opt => 
    `<button class="option-btn" data-opt="${opt}">${opt}</button>`
  ).join('');

  const meaning = currentLang === 'ru' ? ex.meaningRu : ex.meaningEn;

  card.innerHTML = `
    <div class="exercise-word">${wordHtml}</div>
    <div class="exercise-meaning">${meaning}</div>
    <div class="options">${optionsHtml}</div>
  `;

  card.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => checkAnswer(btn, ex));
  });
}

function checkAnswer(btn, ex) {
  if (answered) return;
  answered = true;

  const chosen = btn.dataset.opt;
  const allBtns = card.querySelectorAll('.option-btn');
  const meaning = currentLang === 'ru' ? ex.meaningRu : ex.meaningEn;

  if (chosen === ex.answer) {
    btn.classList.add('correct');
    score++;
    feedback.textContent = currentLang === 'ru' ? `✅ Верно! ${ex.full} (${meaning})` : `✅ Correct! ${ex.full} (${meaning})`;
    feedback.className = 'feedback ok';
  } else {
    btn.classList.add('wrong');
    allBtns.forEach(b => {
      if (b.dataset.opt === ex.answer) b.classList.add('correct');
    });
    feedback.textContent = currentLang === 'ru' 
      ? `❌ Неверно. Правильный ключ: ${ex.answer} → ${ex.full}` 
      : `❌ Incorrect. Correct radical: ${ex.answer} → ${ex.full}`;
    feedback.className = 'feedback err';
  }
  
  updateUIText();
  allBtns.forEach(b => b.disabled = true);
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < shuffledExercises.length) {
    renderExercise();
  } else {
    showResults();
  }
});

function showResults() {
  card.innerHTML = `
    <div class="exercise-word">🎉</div>
    <div class="exercise-meaning">
      ${currentLang === 'ru' ? 'Вы прошли все задания!' : 'You have completed all tasks!'}<br>
      ${currentLang === 'ru' ? 'Правильных ответов:' : 'Correct answers:'} <strong>${score} ${currentLang === 'ru' ? 'из' : 'out of'} ${shuffledExercises.length}</strong>
    </div>
  `;
  feedback.textContent = '';
  nextBtn.textContent = currentLang === 'ru' ? 'Пройти заново 🔄' : 'Play again 🔄';
  nextBtn.style.display = 'inline-block';
  
  nextBtn.onclick = () => {
    nextBtn.textContent = currentLang === 'ru' ? 'Следующее задание →' : 'Next task →';
    nextBtn.onclick = null; 
    location.reload(); 
  };
}

if (langCheckbox) {
  langCheckbox.addEventListener('change', () => {
    currentLang = langCheckbox.checked ? 'en' : 'ru';
    localStorage.setItem('siteLang', currentLang);
    renderExercise(); // Перерисовываем задание на новом языке
  });
}

initGame();