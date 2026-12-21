<script setup>
import { reactive, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useTasksStore } from '../stores/collection.js';
import { defaultFilters, filterTasks } from '../data/logic.js';
import { projects } from '../data/tasks.js';
import FilterBar from '../components/FilterBar.vue';
import ItemList from '../components/ItemList.vue';
import TaskStats from '../components/TaskStats.vue';

const catalog = useCatalogStore();
const store = useTasksStore();
const { items } = storeToRefs(catalog);
const { activeProject, stats } = storeToRefs(store);
const filters = reactive(defaultFilters());
const filteredItems = computed(() => filterTasks(items.value, { ...filters, project: activeProject.value }));
const projectOptions = computed(() => [...new Set([...projects, ...items.value.map(t => t.project)])]);
function reset() { Object.assign(filters, defaultFilters()); activeProject.value = ''; }
</script>
<template>
    <h1>Задачи</h1>
    <TaskStats :stats="stats" />
    <FilterBar :projects="projectOptions" v-model:query="filters.query" v-model:project="activeProject" v-model:status="filters.status" v-model:overdue="filters.overdue" v-model:sort="filters.sort" @reset="reset" />
    <p class="result-count">Найдено: {{ filteredItems.length }}</p>
    <ItemList :items="filteredItems" @change-status="store.changeStatus" @delete-task="store.deleteTask" @reset="reset" />
</template>
