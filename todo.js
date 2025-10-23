 @type {{id:number, text:string, finished:boolean}[]} */
let items = [];


let nextId = 1;

export function getAll() {
  return items.slice();
}

export function add(text) {
  const t = text?.trim();
  if (!t) return false;
  items.push({ id: nextId++, text: t, finished: false });
  return true;
}

export function toggle(id) {
  const idx = items.findIndex((i) => i.id === id);
  if (idx >= 0) {
    items[idx].finished = !items[idx].finished;
    return true;
  }
  return false;
}

export function removeItem(id) {
  const before = items.length;
  items = items.filter((i) => i.id !== id);
  return items.length !== before;
}

export function clear() {
  const count = items.length;
  items = [];
  return count;
}

export function counts() {
  const finished = items.filter((i) => i.finished).length;
  const total = items.length;
  return { total, finished, unfinished: total - finished };
}

export function visibleItems({ hideFinished } = { hideFinished: false }) {
  const all = getAll();
  return hideFinished ? all.filter((i) => !i.finished) : all;
}
