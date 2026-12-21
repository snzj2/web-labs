import menuPlan from '../../assets/menu-plan.png';
import data from '../../db.json';
import { normalizeTask } from './tasks.js';

export function initialTasks() {
    // Дополняем 15 записей ЛР6 учебными дедлайнами, приоритетами и описаниями.
    return data.tasks.map((task, i) => normalizeTask({
        ...task,
        imageUrl: task.id === '5' ? menuPlan : '',
        deadline: task.deadline ?? ('2026-12-' + String(15 + i).padStart(2, '0')),
        priority: task.priority ?? (i % 5 + 1),
        description: task.description ?? ('Выполнить работу «' + task.name + '» по проекту «' + task.project + '».')
    }));
}
