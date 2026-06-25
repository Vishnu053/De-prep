/** Select one element. */
export function $(selector, parent = document) { return parent.querySelector(selector); }
/** Select many elements. */
export function $$(selector, parent = document) { return [...parent.querySelectorAll(selector)]; }
/** Escape HTML. */
export function escapeHtml(value = '') { return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char])); }
/** Debounce a function. */
export function debounce(callback, delay = 250) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => callback(...args), delay); }; }
/** Fetch JSON data. */
export async function fetchJson(path) { const response = await fetch(path); if (!response.ok) throw new Error(`Unable to load ${path}`); return response.json(); }
/** Format date. */
export function formatDate(value = new Date()) { return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value)); }
/** Calculate average. */
export function average(values) { return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0; }
