// Guess the sandwich: a dark silhouette, its ingredients as clues, three answers.
// Everything comes from menu-catalog.js, so new sandwiches join the game by themselves.
const Riddle = (() => {
  const $ = selector => document.querySelector(selector);
  const box = $('#riddle'), photo = $('#riddle-photo'), clues = $('#riddle-clues'), answers = $('#riddle-answers');
  const status = $('#riddle-status'), after = $('#riddle-after'), order = $('#riddle-order'), next = $('#riddle-next');
  const common = ['brioche', 'lettuce', 'patty', 'chicken'];
  const shuffle = list => list.map(value => [Math.random(), value]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
  const pool = () => menu.filter(item => item.ingredients && !item.comingSoon);
  let queue = [], item, options = [], wrong = [], solved = false;

  function start() {
    if (!queue.length) queue = shuffle(pool().filter(entry => entry !== item));
    item = queue.pop();
    options = shuffle([item, ...shuffle(pool().filter(entry => entry !== item && entry.category === item.category)).slice(0, 2)]);
    wrong = [];
    solved = false;
    sync();
  }

  function sync() {
    if (!item) return start();
    const special = item.ingredients.filter(key => !common.includes(key));
    const shown = solved ? special : special.slice(0, 2 + wrong.length);
    box.dataset.state = solved ? 'solved' : 'asking';
    if (photo.getAttribute('src') !== item.photo) photo.src = item.photo;
    photo.alt = solved ? nameOf(item) : t('riddlePhoto');
    clues.replaceChildren(...shown.map(key => node('li', '', ingredientNames[key][language])));
    answers.replaceChildren(...options.map(option => {
      const button = node('button', 'riddle-answer', nameOf(option));
      button.type = 'button';
      button.dataset.answer = option.id;
      button.disabled = solved || wrong.includes(option.id);
      if (wrong.includes(option.id)) button.classList.add('is-wrong');
      if (solved && option === item) button.classList.add('is-right');
      return button;
    }));
    status.textContent = solved ? t('riddleRight')(nameOf(item)) : wrong.length ? t('riddleWrong') : '';
    after.hidden = !solved;
    order.textContent = t('chooseSize');
    next.textContent = t('riddleNext');
  }

  answers.addEventListener('click', event => {
    const button = event.target.closest('[data-answer]');
    if (!button || solved) return;
    if (button.dataset.answer === item.id) solved = true;
    else wrong.push(button.dataset.answer);
    sync();
    (solved ? order : answers.querySelector('button:not(:disabled)')).focus({preventScroll:true});
    if (solved) after.scrollIntoView({block:'nearest'});
  });
  next.addEventListener('click', () => { start(); answers.querySelector('button').focus({preventScroll:true}); });
  order.addEventListener('click', () => openBuild(item, order));
  return {sync};
})();
