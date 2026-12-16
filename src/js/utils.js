export function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>]/g, m => m === '&' ? '&' : (m === '<' ? '<' : '>'));
}

export function getThemeIcon(isLight) {
    return isLight
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.93 19.07 1.41-1.41"/><path d="m17.66 6.34 1.41-1.41"/>'
        : '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"/>';
}

export const FOLDER_TO_CATEGORY = {
    reading: 'Verbal Ability',
    vocab: 'Verbal Ability',
    di: 'Quants',
    lr: 'Logical Reasoning',
    grammar: 'Grammar'
};

export function getCategoryForFolder(folderId) {
    return FOLDER_TO_CATEGORY[folderId] || 'Misc';
}

export function getCategoryBadge(cat) {
    if (cat === 'Verbal Ability') return 'verbal';
    if (cat === 'Logical Reasoning') return 'logical';
    if (cat === 'Quants') return 'quants';
    if (cat === 'Grammar') return 'grammar';
    return 'misc';
}

export function generateId(prefix = 'id') {
    return prefix + '_' + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '_' + Math.random().toString(36).substr(2, 8));
}

export function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}