
export const statuses = ['новая', 'в работе', 'завершена'];
export const projects = ['Магазин', 'Портфолио', 'Трекер', 'Сайт кофейни', 'Интернет-магазин'];

// Дата дедлайна хранится как YYYY-MM-DD. Сравниваем с началом текущего дня.
export function isOverdue(task) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Boolean(task.deadline && task.status !== 'завершена'
        && new Date(task.deadline + 'T00:00:00') < today);
}
export function normalizeTask(task) {
    return {
        ...task, id: String(task.id),
        title: task.title ?? task.name ?? '',
        deadline: task.deadline ?? '',
        priority: Number(task.priority ?? 3),
        description: task.description ?? '',
        hours_spent: Number(task.hours_spent ?? 0),
        hourly_rate: Number(task.hourly_rate ?? 0),
        urgent: Boolean(task.urgent),
        tags: task.tags ?? [],
        comments: task.comments ?? []
    };
}
export function earnings(tasks) {
    return tasks.filter(t => t.status === 'завершена')
        .reduce((sum, t) => sum + t.hours_spent * t.hourly_rate, 0);
}
export function money(value) {
    return new Intl.NumberFormat('ru-RU').format(value) + ' руб.';
}
