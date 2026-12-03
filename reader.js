'use strict';
const examples = {
  document: {
    title: 'Сервис получает копию документа',
    fields: ['ФИО', 'Дата рождения', 'Номер документа'],
    reason: 'Сервис сам вычисляет возраст. Если копия сохранится, в ней останутся и поля, которые для проверки порога не нужны.'
  },
  token: {
    title: 'Сервис видит публичный знак «18+»',
    fields: ['Признак 18+', 'Адрес кошелька', 'История выдачи'],
    reason: 'В этой модели доверенный издатель выдал непередаваемый токен, а пользователь подтверждает контроль над кошельком. Один и тот же адрес связывает проверки и видимые операции.'
  },
  proof: {
    title: 'Сервис получает подтверждение порога',
    fields: ['Порог достигнут', 'Криптографическое доказательство'],
    reason: 'В этой модели проверка подтверждает возраст по удостоверению доверенного издателя. Имя, дата рождения и постоянный адрес кошелька сервису не передаются.'
  }
};
const receipt = document.querySelector('#receipt');
const badges = document.createElement('div');
badges.className = 'fields';
receipt.insertBefore(badges, document.querySelector('#reason'));
function showExample(mode) {
  const example = examples[mode];
  document.querySelector('#seen').textContent = example.title;
  document.querySelector('#reason').textContent = example.reason;
  badges.replaceChildren(...example.fields.map((field, i) => {
    const badge = document.createElement('span');
    badge.textContent = field;
    badge.style.setProperty('--i', String(i));
    return badge;
  }));
}
document.querySelectorAll('input[name="mode"]').forEach(input => {
  input.addEventListener('change', () => showExample(input.value));
});
showExample(document.querySelector('input[name="mode"]:checked').value);
const links = [...document.querySelectorAll('.toc a')];
const sections = links.map(link => document.querySelector(link.hash));
let pending = false;
function updateCurrent() {
  pending = false;
  const line = window.innerHeight * .3;
  let active = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= line) active = index;
  });
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function onScroll() {
  if (!pending) {pending = true; requestAnimationFrame(updateCurrent);}
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', onScroll);
updateCurrent();
const campusPanel = document.querySelector('.campus');
const campusPhoto = document.querySelector('#campus-photo');
const photoNote = campusPanel.querySelector('.netnote');
campusPanel.addEventListener('toggle', () => {
  if (!campusPanel.open || campusPhoto.dataset.loaded === 'true') return;
  photoNote.textContent = 'Загружается фотография с Wikimedia Commons…';
  campusPhoto.onload = () => {
    campusPhoto.dataset.loaded = 'true';
    campusPhoto.hidden = false;
    photoNote.hidden = true;
  };
  let triedOnline = false;
  campusPhoto.onerror = () => {
    if (!triedOnline) {
      triedOnline = true;
      campusPhoto.src = campusPhoto.dataset.source;
      return;
    }
    photoNote.textContent = 'Фотография доступна при подключении к Wikimedia Commons. Можно открыть оригинал по ссылке выше.';
  };
  campusPhoto.src = "assets/campus.jpg";
});