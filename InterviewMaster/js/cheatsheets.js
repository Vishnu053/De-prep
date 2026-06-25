/** Render cheat sheets. */
export function renderCheatsheets(state) { return `<div class="grid">${Object.entries(state.cheatsheets).map(([title,sheet]) => `<article class="card span-4"><h2>${title}</h2><p>${sheet.summary}</p>${sheet.sections.map((section)=>`<span class="pill">${section}</span>`).join(' ')}</article>`).join('')}</div>`; }
