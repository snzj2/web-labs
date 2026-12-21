<script setup>
import { storeToRefs } from 'pinia';
import { useTasksStore } from '../stores/collection.js';
import { statuses } from '../data/tasks.js';
import PageSection from '../components/PageSection.vue';
import KanbanColumn from '../components/KanbanColumn.vue';
import ItemList from '../components/ItemList.vue';
import TaskStats from '../components/TaskStats.vue';
const store = useTasksStore();
const { grouped, stats } = storeToRefs(store);
</script>
<template>
    <PageSection>
        <template #header><h1>Доска задач</h1><p>Ведите проекты, следите за сроками и считайте оплату.</p></template>
        <TaskStats :stats="stats" />
        <p class="top-actions"><RouterLink class="button" :to="{ name: 'checkout' }">Создать задачу</RouterLink> <RouterLink class="button button--quiet" :to="{name:'catalog'}">Все задачи</RouterLink></p>
        <div class="board">
            <KanbanColumn v-for="status in statuses" :key="status" :title="status + ' (' + grouped[status].length + ')'">
                <ItemList v-if="grouped[status].length" :items="grouped[status]" @change-status="store.changeStatus" @delete-task="store.deleteTask" />
                <p v-else>Задач нет</p>
            </KanbanColumn>
        </div>
    </PageSection>
</template>
