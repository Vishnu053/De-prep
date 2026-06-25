# Interview Master

Interview Master is an offline-first single-page application for focused software interview preparation. It uses plain HTML5, CSS3, and ES2023 modules with no build step, no package manager, and no third-party UI dependencies.

## Run

Open `InterviewMaster/index.html` in a modern browser. For full PWA service-worker behavior, serve the folder with any static server and visit it in the browser.

## Architecture

```mermaid
flowchart LR
  UI[index.html + CSS] --> Router[js/router.js]
  Router --> Modules[Feature modules]
  Modules --> DB[js/db.js]
  DB --> IndexedDB[(InterviewMaster)]
  Modules --> Data[data/*.json]
  SW[sw.js] --> Cache[(Offline cache)]
```

## Folder Explanation

- `index.html` hosts the app shell, sidebar, topbar, and module entry point.
- `css/` contains tokens, layout, responsive rules, cards, components, and motion.
- `js/` contains ES modules for routing, IndexedDB, dashboard, analytics, notes, questions, flashcards, mock interviews, resources, planner, theme, search, and utilities.
- `data/` contains seed content, including 500 categorized interview questions.
- `assets/` contains installable PWA assets.
- `sw.js` implements cache-first offline support with network refresh fallback.

## Database Schema

Database: `InterviewMaster`

Object stores: `topics`, `notes`, `progress`, `resources`, `questions`, `flashcards`, `mockResults`, `planner`, `settings`.

All stores use `id` as the key path. The `js/db.js` module provides `openDatabase`, `getAll`, `get`, `put`, `remove`, `seedStore`, `exportDatabase`, and `importDatabase`.

## How It Works

On startup, `js/app.js` loads JSON seed files, seeds IndexedDB where stores are empty, initializes theme and search, builds the sidebar, and renders the current hash route. Feature modules return accessible HTML fragments. Dashboard and analytics views compute readiness and charts from stored data. Notes autosave to IndexedDB. Settings exports and imports the entire IndexedDB-backed data set.

## Job-Specific Preparation

The included roadmap is tailored for a senior software engineering interview pattern similar to a Ciklum role: JavaScript depth, frontend fundamentals, architecture, security, accessibility, performance, communication, system design, and behavioral evidence.
