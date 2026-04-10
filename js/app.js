/**
 * Personal Dashboard — app.js
 * Single JavaScript entry point (TC-4).
 * No external frameworks or libraries (TC-1).
 */

document.addEventListener('DOMContentLoaded', () => {
  // Widget initialisation order mirrors localStorage load sequence:
  // theme → timer duration → tasks → links (Task 10.1)
  initTheme();
  initGreetingClock();
  initTimer();
  initTodo();
  initLinks();
});

/* ============================================================
   Local Storage Helpers (Requirement 5)
   ============================================================ */

let storageAvailable = true;

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    storageAvailable = false;
    showStorageWarning();
  }
}

function loadFromStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    storageAvailable = false;
    showStorageWarning();
    return null;
  }
}

function showStorageWarning() {
  const banner = document.getElementById('storage-warning');
  if (banner) banner.classList.remove('hidden');
}

/* ============================================================
   Theme (Requirement 6)
   ============================================================ */

function initTheme() {
  const saved = loadFromStorage('theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(saved || preferred);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  saveToStorage('theme', theme);
}

/* ============================================================
   Greeting & Clock (Requirement 1)
   ============================================================ */

function initGreetingClock() {
  updateGreetingClock();
  setInterval(updateGreetingClock, 1000);
}

function updateGreetingClock() {
  const now = new Date();
  document.getElementById('clock-display').textContent = formatTime(now);
  document.getElementById('date-display').textContent = formatDate(now);
  document.getElementById('greeting-text').textContent = getGreeting(now.getHours());
}

function formatTime(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 18) return 'Good afternoon';
  if (hour >= 18 && hour < 21) return 'Good evening';
  return 'Good night';
}

/* ============================================================
   Focus Timer (Requirement 2 & 7)
   ============================================================ */

let timerInterval = null;
let timerSeconds = 0;
let timerDefault = 25 * 60;

function initTimer() {
  const saved = loadFromStorage('timerDuration');
  if (saved && saved >= 1 && saved <= 120) {
    timerDefault = saved * 60;
    document.getElementById('timer-duration').value = saved;
  }
  timerSeconds = timerDefault;
  renderTimer();

  document.getElementById('timer-start').addEventListener('click', startTimer);
  document.getElementById('timer-stop').addEventListener('click', stopTimer);
  document.getElementById('timer-reset').addEventListener('click', resetTimer);
  document.getElementById('timer-duration').addEventListener('change', onDurationChange);
}

function startTimer() {
  if (timerInterval) return;
  document.getElementById('widget-timer').classList.add('timer-active');
  timerInterval = setInterval(() => {
    timerSeconds--;
    renderTimer();
    if (timerSeconds <= 0) {
      stopTimer();
      notifyTimerDone();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById('widget-timer').classList.remove('timer-active');
}

function resetTimer() {
  stopTimer();
  timerSeconds = timerDefault;
  renderTimer();
}

function renderTimer() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
}

function notifyTimerDone() {
  if (Notification && Notification.permission === 'granted') {
    new Notification('Focus session complete!');
  } else {
    alert('Focus session complete!');
  }
}

function onDurationChange(e) {
  const val = parseInt(e.target.value, 10);
  const errEl = document.getElementById('timer-duration-error');
  if (isNaN(val) || val < 1 || val > 120) {
    errEl.textContent = 'Duration must be between 1 and 120 minutes.';
    return;
  }
  errEl.textContent = '';
  timerDefault = val * 60;
  saveToStorage('timerDuration', val);
  resetTimer();
}

/* ============================================================
   To-Do List (Requirement 3 & 8)
   ============================================================ */

let tasks = [];
let taskSort = 'default';

function initTodo() {
  tasks = loadFromStorage('tasks') || [];
  taskSort = loadFromStorage('taskSort') || 'default';
  document.getElementById('todo-sort').value = taskSort;
  renderTasks();

  document.getElementById('todo-add').addEventListener('click', addTask);
  document.getElementById('todo-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
  });
  document.getElementById('todo-sort').addEventListener('change', (e) => {
    taskSort = e.target.value;
    saveToStorage('taskSort', taskSort);
    renderTasks();
  });
}

function addTask() {
  const input = document.getElementById('todo-input');
  const errEl = document.getElementById('todo-input-error');
  const text = input.value.trim();
  if (!text) {
    errEl.textContent = 'Task cannot be empty.';
    return;
  }
  errEl.textContent = '';
  tasks.push({ id: Date.now(), text, completed: false, createdAt: Date.now() });
  saveToStorage('tasks', tasks);
  input.value = '';
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveToStorage('tasks', tasks);
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveToStorage('tasks', tasks);
  renderTasks();
}

function editTask(id, newText) {
  const task = tasks.find(t => t.id === id);
  if (task && newText.trim()) {
    task.text = newText.trim();
    saveToStorage('tasks', tasks);
    renderTasks();
  }
}

function getSortedTasks() {
  const copy = [...tasks];
  if (taskSort === 'alpha') {
    copy.sort((a, b) => a.text.localeCompare(b.text));
  } else if (taskSort === 'completed-last') {
    copy.sort((a, b) => Number(a.completed) - Number(b.completed));
  }
  return copy;
}

function renderTasks() {
  const list = document.getElementById('todo-list');
  const sorted = getSortedTasks();
  if (sorted.length === 0) {
    list.innerHTML = '<li class="empty-state">No tasks yet. Add one above!</li>';
    return;
  }
  list.innerHTML = sorted.map(task => `
    <li class="todo-item${task.completed ? ' completed' : ''}" data-id="${task.id}">
      <input type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark complete" />
      <span class="todo-text">${escapeHtml(task.text)}</span>
      <button class="btn btn-edit" aria-label="Edit task">✏️</button>
      <button class="btn btn-danger btn-delete" aria-label="Delete task">🗑️</button>
    </li>
  `).join('');

  list.querySelectorAll('.todo-item').forEach(item => {
    const id = Number(item.dataset.id);
    item.querySelector('input[type="checkbox"]').addEventListener('change', () => toggleTask(id));
    item.querySelector('.btn-delete').addEventListener('click', () => deleteTask(id));
    item.querySelector('.btn-edit').addEventListener('click', () => startEditTask(id, item));
  });
}

function startEditTask(id, item) {
  const span = item.querySelector('.todo-text');
  const original = span.textContent;
  const input = document.createElement('input');
  input.type = 'text';
  input.value = original;
  input.style.flex = '1';
  span.replaceWith(input);
  input.focus();

  const confirm = () => {
    editTask(id, input.value || original);
  };
  input.addEventListener('blur', confirm);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') confirm();
    if (e.key === 'Escape') renderTasks();
  });
}

/* ============================================================
   Quick Links (Requirement 4)
   ============================================================ */

let links = [];

function initLinks() {
  links = loadFromStorage('links') || [];
  renderLinks();

  document.getElementById('link-add').addEventListener('click', addLink);
}

function addLink() {
  const labelEl = document.getElementById('link-label');
  const urlEl = document.getElementById('link-url');
  const errEl = document.getElementById('link-input-error');
  const label = labelEl.value.trim();
  const url = urlEl.value.trim();

  if (!label || !url) {
    errEl.textContent = 'Label and URL are required.';
    return;
  }
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    errEl.textContent = 'URL must start with http:// or https://';
    return;
  }
  errEl.textContent = '';
  links.push({ id: Date.now(), label, url });
  saveToStorage('links', links);
  labelEl.value = '';
  urlEl.value = '';
  renderLinks();
}

function deleteLink(id) {
  links = links.filter(l => l.id !== id);
  saveToStorage('links', links);
  renderLinks();
}

function renderLinks() {
  const list = document.getElementById('links-list');
  if (links.length === 0) {
    list.innerHTML = '<li class="empty-state">No links saved yet.</li>';
    return;
  }
  list.innerHTML = links.map(link => `
    <li class="link-item" data-id="${link.id}">
      <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>
      <button class="btn-delete" aria-label="Delete link">×</button>
    </li>
  `).join('');

  list.querySelectorAll('.link-item').forEach(item => {
    const id = Number(item.dataset.id);
    item.querySelector('.btn-delete').addEventListener('click', () => deleteLink(id));
  });
}

/* ============================================================
   Utility
   ============================================================ */

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
