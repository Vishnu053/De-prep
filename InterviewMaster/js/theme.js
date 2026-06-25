/** Apply saved theme and accent. */
export function initTheme() { const saved = localStorage.getItem('theme') || 'dark'; document.body.classList.toggle('light', saved === 'light'); document.getElementById('themeToggle').addEventListener('click', toggleTheme); }
/** Toggle theme preference. */
export function toggleTheme() { const isLight = document.body.classList.toggle('light'); localStorage.setItem('theme', isLight ? 'light' : 'dark'); }
