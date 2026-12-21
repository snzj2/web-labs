import { defineStore } from 'pinia';
import { useTasksStore } from './collection.js';

export const useCatalogStore = defineStore('catalog', {
    state: () => ({ items: [], isLoading: false, error: '' }),
    getters: {
        getById: state => id => state.items.find(task => task.id === String(id))
    },
    actions: {
        async load() {
            if (this.isLoading) return;
            this.isLoading = true;
            this.error = '';
            try {
                const { initialTasks } = await import('../data/seed.js');
                const taskStore = useTasksStore();
                taskStore.initialize(initialTasks());
                this.syncItems(taskStore.tasks);
            } catch (error) {
                this.error = 'Не удалось загрузить каталог: ' + error.message;
            } finally {
                this.isLoading = false;
            }
        },
        syncItems(tasks) {
            // Отдельное представление каталога, единый источник изменений — TasksStore.
            this.items = [...tasks];
        }
    }
});
