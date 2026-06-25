/** Render resources. */
export function renderResources(state) { return `<div class="list">${state.resources.map((group)=>`<article class="card"><h2>${group.topic}</h2>${group.items.map((item)=>`<p><span class="pill">${item.type}</span> <a href="${item.url}" target="_blank" rel="noreferrer">${item.title}</a></p>`).join('')}</article>`).join('')}</div>`; }
