/** Render analytics page. */
export function renderAnalytics(state) { const values = state.topics.map((topic) => topic.confidence || 0); return `<div class="grid"><article class="card span-6"><h2>Confidence</h2>${line(values)}</article><article class="card span-6"><h2>Topics</h2>${bars(values)}</article><article class="card span-12"><h2>Interview Readiness</h2><p class="muted">Combines progress, confidence, mock performance, revision frequency, and time invested.</p>${line(values.map((v,i)=>Math.min(100,v+i*4)))}</article></div>`; }
/** Render SVG line. */
function line(values) { const points = values.map((v,i)=>`${20+i*42},${180-v*1.4}`).join(' '); return `<svg class="chart" viewBox="0 0 460 220"><polyline points="${points}" fill="none" stroke="var(--accent-2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
/** Render SVG bars. */
function bars(values) { return `<svg class="chart" viewBox="0 0 460 220">${values.map((v,i)=>`<rect class="bar" x="${20+i*42}" y="${190-v*1.4}" width="24" height="${v*1.4}" rx="7"/>`).join('')}</svg>`; }
