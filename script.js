// Theme toggle
const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = getComputedStyle(root).getPropertyValue('--bg').trim() === '#101a18';
  root.setAttribute('data-theme', dark ? 'light' : 'dark');
});

// Counter
let count = 0;
const countEl = document.getElementById('count');
const setCount = n => { count = n; countEl.textContent = count; };
document.getElementById('inc').addEventListener('click', () => setCount(count + 1));
document.getElementById('dec').addEventListener('click', () => setCount(count - 1));
document.getElementById('reset').addEventListener('click', () => setCount(0));

// To-do list (kept in memory)
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const input = document.getElementById('task');

function addTask(text) {
  const li = document.createElement('li');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.setAttribute('aria-label', 'Mark done');
  box.addEventListener('change', () => li.classList.toggle('done', box.checked));
  const label = document.createElement('span');
  label.textContent = text;
  const del = document.createElement('button');
  del.type = 'button';
  del.textContent = 'Remove';
  del.addEventListener('click', () => { li.remove(); refresh(); });
  li.append(box, label, del);
  list.appendChild(li);
  refresh();
}
function refresh() { empty.hidden = list.children.length > 0; }
function submit() {
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
}
document.getElementById('add').addEventListener('click', submit);
input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

['Read the code', 'Change a colour', 'Add your own feature'].forEach(addTask);
