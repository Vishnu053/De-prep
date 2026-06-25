/** Render interview questions. */
export function renderQuestions(state) { return `<div class="toolbar"><select id="difficulty"><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select></div><div class="list">${state.questions.slice(0, 80).map(questionCard).join('')}</div>`; }
/** Render one question. */
function questionCard(question) { return `<article class="card question-card"><span class="pill">${question.category} · ${question.difficulty}</span><h3>${question.question}</h3><details><summary>Reveal answer</summary><p>${question.answer}</p><p class="muted">${question.explanation}</p><strong>Follow-ups</strong><ul>${question.followUps.map((item)=>`<li>${item}</li>`).join('')}</ul></details></article>`; }
