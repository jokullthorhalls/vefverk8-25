
import { qs, el } from './lib/elements.js';
import * as todo from './lib/todo.js';


const root = qs('.todo-list');
const form = qs('.form');
const input = qs('#string');
const list = qs('.list');
const empty = qs('.empty');

const finishedSpan = qs('.stats .finished');
const unfinishedSpan = qs('.stats .unfinished');

const toggleFinishedBtn = qs('.toggle-finished');
const clearAllBtn = qs('.clear-all');


const state = {
  hideFinished: false,
};


function updateStats() {
  const { finished, unfinished } = todo.counts();
  finishedSpan.textContent = String(finished);
  unfinishedSpan.textContent = String(unfinished);
}

function setEmptyVisibility(areVisibleItems) {
  
  if (!areVisibleItems) {
    empty.classList.remove('hidden');
    list.classList.add('hidden');
  } else {
    empty.classList.add('hidden');
    list.classList.remove('hidden');
  }
}

function buildItemNode(item) {


  const checkbox = el('input', {
    type: 'checkbox',
    checked: item.finished || null,
    'aria-label': item.finished ? 'Merkja óklárað' : 'Merkja klárað',
    onchange: () => {
      todo.toggle(item.id);
      render();
    },
  });

  const label = el('label', {}, checkbox, el('span', { class: 'item' }, item.text));

  const removeBtn = el(
    'button',
    {
      title: 'Fjarlægja atriði',
      onclick: () => {
        todo.removeItem(item.id);
        render();
      },
    },
    '🗑️',
  );

  return el('li', { class: item.finished ? 'finished' : '' }, label, removeBtn);
}

function render() {
  
  list.innerHTML = '';

  const items = todo.visibleItems({ hideFinished: state.hideFinished });
  items.forEach((i) => list.appendChild(buildItemNode(i)));

 
  setEmptyVisibility(items.length > 0);

  
  updateStats();

  
  toggleFinishedBtn.textContent = state.hideFinished ? 'Sýna kláruð atriði' : 'Fela kláruð atriði';

  
  root.dataset.finished = state.hideFinished ? 'hidden' : 'shown';
}


form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  if (todo.add(value)) {
    input.value = '';
    render();
    input.focus();
  }
});

toggleFinishedBtn.addEventListener('click', () => {
  state.hideFinished = !state.hideFinished;
  render();
});

clearAllBtn.addEventListener('click', () => {
  
  if (todo.clear() >= 0) {
    render();
  }
});


render();
