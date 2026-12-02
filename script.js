let currentLang = localStorage.getItem('siteLang') || 'ru';

const grid = document.getElementById('radicalGrid');
const panel = document.getElementById('detailPanel');
const langCheckbox = document.getElementById('langCheckbox');
const pageTitle = document.getElementById('pageTitle');
const navGuide = document.getElementById('navGuide');
const navExercises = document.getElementById('navExercises');
const navPart2 = document.getElementById('navPart2');

function updateUIText() {
  const isRu = currentLang === 'ru';
  if (langCheckbox) langCheckbox.checked = !isRu;
  
  if (pageTitle) pageTitle.textContent = isRu ? 'Ключи китайского языка' : 'Chinese Radicals';
  if (navGuide) navGuide.textContent = isRu ? 'Справочник' : 'Guide';
  if (navExercises) navExercises.textContent = isRu ? 'Упражнения 1' : 'Exercises 1';
  if (navPart2) navPart2.textContent = isRu ? 'Упражнения 2' : 'Exercises 2';
  
  if (panel && panel.innerHTML.includes('placeholder')) {
    panel.innerHTML = `<p class="placeholder">${isRu ? '👈 Нажмите на ключ...' : '👈 Click on a radical...'}</p>`;
  }
}

function renderGrid() {
  if (!grid) return;
  grid.innerHTML = ''; 
  
  radicals.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.className = 'radical-btn';
    btn.innerHTML = `
      <span class="radical-char">${item.radical}</span>
      <span class="radical-name">${item.name}</span>
    `;
    btn.addEventListener('click', () => showDetail(item, btn));
    grid.appendChild(btn);
  });
}

function showDetail(item, btn) {
  document.querySelectorAll('.radical-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Формируем список иероглифов с пиньинем и переводами
const charsHtml = item.chars.map(c => {
  // Делим строку по длинному тире " — "
  const parts = c.split(' — ');
  if (parts.length === 2) {
    // Левая часть (иероглиф и пиньинь) остается всегда
    const hanziAndPinyin = parts[0]; 
    
    // Правая часть (переводы) делится по вертикальной черте "|"
    const translations = parts[1].split('|');
    const ruTranslation = translations[0].trim();
    const enTranslation = translations[1] ? translations[1].trim() : ruTranslation;

    // Выбираем нужный язык
    const finalTranslation = currentLang === 'ru' ? ruTranslation : enTranslation;

    // Форматируем вывод: иероглиф + пиньинь серым цветом + перевод
    const formattedHanzi = hanziAndPinyin.replace('(', '<span style="color:#888; font-size: 0.85em; margin-left: 4px;">').replace(')', '</span>');

    return `<li><span class="big">${formattedHanzi}</span> ${finalTranslation}</li>`;
  }
  return `<li><span class="big">${c}</span></li>`;
}).join('');

  const description = currentLang === 'ru' ? item.meaningRu : item.meaningEn;
  const descLabel = currentLang === 'ru' ? 'Значение:' : 'Description:';
  const examplesLabel = currentLang === 'ru' ? 'Иероглифы:' : 'Examples:';

  panel.innerHTML = `
    <div class="detail-char">${item.radical}</div>
    <div class="detail-name">${item.name}</div>
    <div class="detail-meaning"><strong>${descLabel}</strong> ${description}</div>
    <div class="chars-title">${examplesLabel}</div>
    <ul class="chars-list">${charsHtml}</ul>
  `;
}

if (langCheckbox) {
  langCheckbox.addEventListener('change', () => {
    currentLang = langCheckbox.checked ? 'en' : 'ru';
    localStorage.setItem('siteLang', currentLang);
    updateUIText();
    renderGrid();
    if (panel) panel.innerHTML = `<p class="placeholder">${currentLang === 'ru' ? '👈 Нажмите на ключ...' : '👈 Click on a radical...'}</p>`;
  });
}

updateUIText();
renderGrid();