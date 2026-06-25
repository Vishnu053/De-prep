const DB_NAME = 'InterviewMaster';
const DB_VERSION = 1;
const STORES = ['topics','notes','progress','resources','questions','flashcards','mockResults','planner','settings'];
let databasePromise;
/** Open the IndexedDB database. */
export function openDatabase() { if (databasePromise) return databasePromise; databasePromise = new Promise((resolve, reject) => { const request = indexedDB.open(DB_NAME, DB_VERSION); request.onupgradeneeded = () => STORES.forEach((store) => { if (!request.result.objectStoreNames.contains(store)) request.result.createObjectStore(store, { keyPath: 'id' }); }); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); return databasePromise; }
/** Run an IndexedDB transaction. */
async function transaction(storeName, mode, action) { const db = await openDatabase(); return new Promise((resolve, reject) => { const tx = db.transaction(storeName, mode); const store = tx.objectStore(storeName); const request = action(store); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); }
/** Read all records. */
export function getAll(store) { return transaction(store, 'readonly', (objectStore) => objectStore.getAll()); }
/** Read a record. */
export function get(store, id) { return transaction(store, 'readonly', (objectStore) => objectStore.get(id)); }
/** Save a record. */
export function put(store, value) { return transaction(store, 'readwrite', (objectStore) => objectStore.put(value)); }
/** Delete a record. */
export function remove(store, id) { return transaction(store, 'readwrite', (objectStore) => objectStore.delete(id)); }
/** Seed a store when empty. */
export async function seedStore(store, values) { const existing = await getAll(store); if (existing.length) return existing; await Promise.all(values.map((value) => put(store, value))); return values; }
/** Export all database stores. */
export async function exportDatabase() { const entries = await Promise.all(STORES.map(async (store) => [store, await getAll(store)])); return Object.fromEntries(entries); }
/** Import all database stores. */
export async function importDatabase(data) { await Promise.all(STORES.flatMap((store) => (data[store] || []).map((record) => put(store, record)))); }
