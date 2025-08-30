const greetEl = document.getElementById('greet');
const btn = document.getElementById('btn');
const countEl = document.getElementById('count');

let count = 0;
btn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = String(count);
  greetEl.textContent = count === 1 ? 'First click!' : `Clicked ${count} times.`;
  localStorage.setItem('hello-count', String(count));
});

// Restore previous count if it exists
const saved = Number(localStorage.getItem('hello-count'));
if (!Number.isNaN(saved) && saved > 0) {
  count = saved;
  countEl.textContent = String(count);
  greetEl.textContent = `Welcome back. Clicked ${count} times.`;
}
