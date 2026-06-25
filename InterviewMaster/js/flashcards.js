/** Render flashcards. */
export function renderFlashcards(state) { const cards = state.questions.slice(0, 24); return `<div class="grid">${cards.map((card)=>`<article class="card flashcard span-4" tabindex="0"><div class="flash-inner"><div class="front"><span class="pill">${card.difficulty}</span><h3>${card.question}</h3></div><div class="back"><p>${card.answer}</p></div></div></article>`).join('')}</div>`; }
/** Bind flashcard flips. */
export function bindFlashcards() { document.querySelectorAll('.flashcard').forEach((card) => card.addEventListener('click', () => card.classList.toggle('flipped'))); }
