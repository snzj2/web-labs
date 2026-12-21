import { isOverdue, statuses, earnings, normalizeTask } from './tasks.js';

export const defaultFilters = () => ({ query: '', project: '', status: '', overdue: false, sort: 'desc' });

export function filterTasks(tasks, filters) {
    const query = filters.query.trim().toLocaleLowerCase('ru');
    return [...tasks].filter(task =>
        task.title.toLocaleLowerCase('ru').includes(query)
        && (!filters.project || task.project === filters.project)
        && (!filters.status || task.status === filters.status)
        && (!filters.overdue || isOverdue(task))
    ).sort((a, b) => filters.sort === 'asc' ? a.priority - b.priority : b.priority - a.priority);
}
export function summarize(tasks) {
    const counts = Object.fromEntries(statuses.map(status => [
        status, tasks.filter(task => task.status === status).length
    ]));
    return {
        counts, total: tasks.length,
        percent: tasks.length ? Math.round(counts['завершена'] / tasks.length * 100) : 0,
        earnings: earnings(tasks)
    };
}
export function nextStatus(status) {
    return statuses[Math.min(statuses.indexOf(status) + 1, statuses.length - 1)];
}
export function newTask(fields) {
    return normalizeTask({
        ...fields, id: crypto.randomUUID(), status: 'новая', tags: [], comments: []
    });
}
export function readSaved(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.map(normalizeTask) : fallback;
    } catch { return fallback; }
}
