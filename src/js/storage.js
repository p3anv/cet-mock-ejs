const STORAGE_KEY = 'cet_mock_tests_v3';
const ATTEMPTS_KEY = 'cet_test_attempts';
const THEME_KEY = 'cetprep-theme';
const IMPORT_CACHE_KEY = 'cet_import_cache_v1';

function parse(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw) try { return JSON.parse(raw); } catch { return fallback; }
    return fallback;
}

function save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

export function getAllTests() { return parse(STORAGE_KEY, []); }
export function getTestById(id) { return getAllTests().find(t => t.id === id); }
export function saveTest(test) { save(STORAGE_KEY, [...getAllTests(), test]); }
export function deleteTestById(id) {
    save(STORAGE_KEY, getAllTests().filter(t => t.id !== id));
    save(ATTEMPTS_KEY, getAllAttempts().filter(a => a.testId !== id));
}
export function getAllAttempts() { return parse(ATTEMPTS_KEY, []); }
export function getAttemptsForTest(testId) { return getAllAttempts().filter(a => a.testId === testId); }
export function saveAttempt(attempt) { save(ATTEMPTS_KEY, [...getAllAttempts(), attempt]); }
export function getTheme() { return localStorage.getItem(THEME_KEY); }
export function setTheme(mode) { localStorage.setItem(THEME_KEY, mode); }
export function getImportCache() { return parse(IMPORT_CACHE_KEY, null); }
export function setImportCache(cache) { save(IMPORT_CACHE_KEY, cache); }
export function clearImportCache() { localStorage.removeItem(IMPORT_CACHE_KEY); }
export const STORAGE_KEYS = { STORAGE_KEY, ATTEMPTS_KEY, THEME_KEY, IMPORT_CACHE_KEY };