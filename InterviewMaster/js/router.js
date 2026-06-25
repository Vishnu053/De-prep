/** Create hash router. */
export function createRouter(routes, fallback = 'dashboard') { const render = () => { const key = location.hash.replace('#/', '') || fallback; (routes[key] || routes[fallback])(); document.querySelectorAll('[data-route]').forEach((link) => link.classList.toggle('active', link.dataset.route === key)); }; addEventListener('hashchange', render); return { render }; }
/** Build sidebar navigation. */
export function buildNavigation(items) { const nav = document.getElementById('nav'); nav.innerHTML = items.map((item) => `<a href="#/${item.route}" data-route="${item.route}">${item.icon}<span>${item.label}</span></a>`).join(''); }
