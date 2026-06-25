/** Render planner. */
export function renderPlanner(state) { return `<div class="list">${state.roadmap.map((week)=>`<article class="card"><h2>Week ${week.week}: ${week.focus}</h2><ul>${week.tasks.map((task)=>`<li><label><input type="checkbox"> ${task}</label></li>`).join('')}</ul></article>`).join('')}</div>`; }
