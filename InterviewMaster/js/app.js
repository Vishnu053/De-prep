import { seedStore, getAll, exportDatabase, importDatabase } from './db.js';
import { fetchJson } from './utils.js';
import { buildNavigation, createRouter } from './router.js';
import { initTheme } from './theme.js';
import { renderDashboard } from './dashboard.js';
import { renderAnalytics } from './analytics.js';
import { renderPlanner } from './planner.js';
import { renderTracker } from './tracker.js';
import { renderNotes } from './notes.js';
import { renderFlashcards, bindFlashcards } from './flashcards.js';
import { renderMock } from './mock.js';
import { renderQuestions } from './questions.js';
import { renderCheatsheets } from './cheatsheets.js';
import { renderResources } from './resources.js';
import { initSearch } from './search.js';
const navigation = [{route:'dashboard',label:'Dashboard',icon:'◼'},{route:'roadmap',label:'Preparation Roadmap',icon:'◎'},{route:'tracker',label:'Skill Gap',icon:'◇'},{route:'cheatsheets',label:'Cheat Sheets',icon:'▤'},{route:'questions',label:'Interview Questions',icon:'?'},{route:'flashcards',label:'Flashcards',icon:'◫'},{route:'mock',label:'Mock Interview',icon:'◉'},{route:'system-design',label:'System Design',icon:'⌘'},{route:'behavioral',label:'Behavioral',icon:'✦'},{route:'star',label:'STAR Stories',icon:'★'},{route:'resources',label:'Resources',icon:'↗'},{route:'notes',label:'Notes',icon:'✎'},{route:'analytics',label:'Analytics',icon:'⌁'},{route:'settings',label:'Settings',icon:'⚙'}];
let state;
/** Bootstrap the application. */
async function init() { initTheme(); buildNavigation(navigation); state = await loadState(); initSearch(state); createRouter(routeMap(), 'dashboard').render(); registerServiceWorker(); }
/** Load seed data and database data. */
async function loadState() { const [topics, questions, resources, cheatsheets, roadmap] = await Promise.all([fetchJson('data/topics.json'), fetchJson('data/questions.json'), fetchJson('data/resources.json'), fetchJson('data/cheatsheets.json'), fetchJson('data/roadmap.json')]); return { topics: await seedStore('topics', topics), questions: await seedStore('questions', questions), resources: await seedStore('resources', resources.map((item, index) => ({ id: `resource-${index}`, ...item }))), cheatsheets, roadmap, notes: await getAll('notes') }; }
/** Create route map. */
function routeMap() { return { dashboard: () => paint('Dashboard', renderDashboard(state)), roadmap: () => paint('Preparation Roadmap', renderPlanner(state)), tracker: () => paint('Skill Gap', renderTracker(state)), cheatsheets: () => paint('Cheat Sheets', renderCheatsheets(state)), questions: () => paint('Interview Questions', renderQuestions(state)), flashcards: () => { paint('Flashcards', renderFlashcards(state)); bindFlashcards(); }, mock: () => paint('Mock Interview', renderMock(state)), 'system-design': () => paint('System Design', systemDesign()), behavioral: () => paint('Behavioral', stories()), star: () => paint('STAR Stories', stories()), resources: () => paint('Resources', renderResources(state)), notes: () => paint('Notes', renderNotes(state)), analytics: () => paint('Analytics', renderAnalytics(state)), settings: () => paint('Settings', settings()) }; }
/** Paint a route. */
function paint(title, html) { document.getElementById('pageTitle').textContent = title; document.getElementById('view').innerHTML = html; }
/** Render system design catalog. */
function systemDesign() { const systems = ['URL Shortener','Chat App','CRM','Netflix','YouTube','Notification System','Logging System','Ticketing System','Payment System']; return `<div class="grid">${systems.map((name)=>`<article class="card span-4"><h2>${name}</h2><p class="muted">Requirements, high-level design, database, APIs, scaling, trade-offs, and interview questions.</p><button class="button">Study design</button></article>`).join('')}</div>`; }
/** Render STAR stories. */
function stories() { const themes = ['Leadership','Conflict','Failure','Success','Architecture','Performance','Bug Fix','Mentoring','Deadline','Production Incident','Client Handling']; return `<div class="list">${themes.map((theme)=>`<article class="card"><h2>${theme}</h2><p><strong>Situation:</strong> A realistic product engineering challenge. <strong>Task:</strong> Own a measurable outcome. <strong>Action:</strong> Align stakeholders, ship iteratively, measure risk. <strong>Result:</strong> Improved reliability, delivery, or customer trust.</p></article>`).join('')}</div>`; }
/** Render settings. */
function settings() { setTimeout(bindSettings, 0); return `<article class="card"><h2>Settings</h2><p class="muted">Theme uses LocalStorage by exception; application data uses IndexedDB.</p><button id="backup" class="button">Backup Database</button> <label class="ghost">Restore Database<input id="restore" type="file" accept="application/json" hidden></label></article>`; }
/** Bind settings buttons. */
function bindSettings() { document.getElementById('backup').addEventListener('click', async () => { const blob = new Blob([JSON.stringify(await exportDatabase(), null, 2)], { type: 'application/json' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'interview-master-backup.json'; link.click(); }); document.getElementById('restore').addEventListener('change', async (event) => { const data = JSON.parse(await event.target.files[0].text()); await importDatabase(data); location.reload(); }); }
/** Register service worker. */
function registerServiceWorker() { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js'); }
init();
