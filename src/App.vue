<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import BaseButton from './components/BaseButton.vue';
import BaseModal from './components/BaseModal.vue';
import PageSection from './components/PageSection.vue';
import KanbanColumn from './components/KanbanColumn.vue';
import ItemList from './components/ItemList.vue';
import TaskReport from './components/TaskReport.vue';
import TaskStats from './components/TaskStats.vue';
import FilterBar from './components/FilterBar.vue';
import TaskForm from './components/TaskForm.vue';
import { initialTasks, statuses, projects } from './data/tasks.js';
import { defaultFilters, filterTasks, summarize, nextStatus, newTask, readSaved } from './data/logic.js';

const tasks = ref(initialTasks());
const collection = ref([]);
const filters = reactive(defaultFilters());
const active = ref('home');
const detailId = ref('1');
const modalOpen = ref(false);
const ready = ref(false);
const filteredItems = computed(() => filterTasks(tasks.value, filters));
const stats = computed(() => summarize(tasks.value));
const completed = computed(() => tasks.value.filter(t => t.status === 'завершена'));
const detail = computed(() => tasks.value.find(t => t.id === detailId.value));
const projectOptions = computed(() => [...new Set([...projects, ...tasks.value.map(t => t.project)])]);
const reset = () => Object.assign(filters, defaultFilters());

onMounted(() => {
    tasks.value = readSaved('web-labs-tasks-v8', tasks.value);
    collection.value = tasks.value.filter(t => t.status === 'завершена');
    ready.value = true;
});
watch(tasks, items => {
    collection.value = items.filter(t => t.status === 'завершена');
    localStorage.setItem('web-labs-tasks-v8', JSON.stringify(items));
}, { deep: true });
function changeStatus(id) {
    const task = tasks.value.find(t => t.id === id);
    if (task) task.status = nextStatus(task.status);
}
function removeTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id);
    if (detailId.value === id) modalOpen.value = false;
}
function openTask(id) {
    detailId.value = id;
    modalOpen.value = true;
}
function addTask(fields) {
    tasks.value.push(newTask(fields));
    reset();
    active.value = 'catalog';
}
</script>
<template>
    <a class="button page__skip" href="#main">К содержанию</a>
    <AppHeader :active="active" :count="tasks.length" @navigate="active = $event" />
    <main id="main" class="page__main" tabindex="-1">
        <p v-show="!ready" role="status">Загрузка задач…</p>
        <PageSection v-if="active === 'home'">
            <template #header><h1>Доска задач</h1><p>Ведите проекты, следите за сроками и считайте оплату.</p></template>
            <TaskStats :stats="stats" />
            <div class="board">
                <KanbanColumn v-for="status in statuses" :key="status" :title="status">
                    <ItemList :items="tasks.filter(t => t.status === status)" @change-status="changeStatus" @delete-task="removeTask" @open-task="openTask" @reset="reset" />
                </KanbanColumn>
            </div>
            <template #footer><BaseButton @click="active = 'catalog'">Все задачи</BaseButton></template>
        </PageSection>
        <PageSection v-else-if="active === 'catalog'">
            <template #header><h1>Задачи</h1></template>
            <TaskStats :stats="stats" />
            <FilterBar :projects="projectOptions" v-model:query="filters.query" v-model:project="filters.project" v-model:status="filters.status" v-model:overdue="filters.overdue" v-model:sort="filters.sort" @reset="reset" />
            <p class="result-count">Найдено: {{ filteredItems.length }}</p>
            <ItemList :items="filteredItems" @change-status="changeStatus" @delete-task="removeTask" @open-task="openTask" @reset="reset" />
        </PageSection>
        <PageSection v-else-if="active === 'detail'">
            <template #header><h1>Карточка задачи</h1></template>
            <ItemList v-if="detail" :items="[detail]" @change-status="changeStatus" @delete-task="removeTask" @open-task="openTask" />
            <p v-if="detail">{{ detail.description }}</p><p v-else>Задача не найдена.</p>
        </PageSection>
        <PageSection v-else-if="active === 'collection'">
            <template #header><h1>Отчёт за месяц</h1></template>
            <TaskStats :stats="stats" />
            <TaskReport :items="collection" :total="stats.earnings" />
        </PageSection>
        <PageSection v-else>
            <template #header><h1>Новая задача</h1></template>
            <TaskForm :projects="projectOptions" @create="addTask" />
        </PageSection>
        <BaseModal v-if="modalOpen && detail" :title="detail.title" @close="modalOpen = false">
            <p>{{ detail.description }}</p><p>Проект: {{ detail.project }}</p><p>Срок: {{ detail.deadline }} · Приоритет {{ detail.priority }}</p>
        </BaseModal>
    </main>
    <AppFooter />
</template>
