import { defineStore } from 'pinia';
import { normalizeTask } from '../data/tasks.js';
import { summarize, nextStatus, newTask, readSaved } from '../data/logic.js';

const KEY = 'web-labs-tasks-v9';
export const useTasksStore = defineStore('tasks', {
    state: () => ({ tasks: [], activeProject: '', initialized: false }),
    getters: {
        stats: state => summarize(state.tasks),
        grouped: state => ({
            'новая': state.tasks.filter(t => t.status === 'новая'),
            'в работе': state.tasks.filter(t => t.status === 'в работе'),
            'завершена': state.tasks.filter(t => t.status === 'завершена')
        }),
        completed: state => state.tasks.filter(t => t.status === 'завершена'),
        totalCount() { return this.stats.total; },
        totalPrice() { return this.stats.earnings; }
    },
    actions: {
        initialize(seed) {
            if (this.initialized) return;
            this.tasks = readSaved(KEY, readSaved('web-labs-tasks-v8', seed)).map(normalizeTask);
            try { this.activeProject = localStorage.getItem('web-labs-active-project') || ''; } catch {}
            this.initialized = true;
        },
        addTask(fields) {
            const task = newTask(fields);
            this.tasks.push(task);
            return task.id;
        },
        changeStatus(id, status) {
            const task = this.tasks.find(t => t.id === String(id));
            if (task && (!status || ['новая', 'в работе', 'завершена'].includes(status))) {
                task.status = status || nextStatus(task.status);
            }
        },
        addComment(id, text) {
            const task = this.tasks.find(t => t.id === String(id));
            if (task && text.trim()) task.comments.push({
                id: crypto.randomUUID(), text: text.trim(), date: new Date().toISOString()
            });
        },
        deleteTask(id) {
            this.tasks = this.tasks.filter(t => t.id !== String(id));
        },
        clearCollection() {
            this.tasks = this.tasks.filter(t => t.status !== 'завершена');
        }
    }
});

export const useCollectionStore = useTasksStore;

export function subscribeTasks(store, catalog) {
    // Все изменения проходят через actions. Каталог читает актуальное состояние задач.
    store.$subscribe((_mutation, state) => {
        if (!state.initialized) return;
        catalog.syncItems(state.tasks);
        try {
            localStorage.setItem(KEY, JSON.stringify(state.tasks));
            localStorage.setItem('web-labs-active-project', state.activeProject);
        } catch (error) {
            console.error('Не удалось сохранить задачи:', error);
        }
    }, { detached: true, flush: 'sync' });
}
