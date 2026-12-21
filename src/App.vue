<script setup>
import { ref } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import BaseButton from './components/BaseButton.vue';
import PageSection from './components/PageSection.vue';
import KanbanColumn from './components/KanbanColumn.vue';
import ItemList from './components/ItemList.vue';
import TaskReport from './components/TaskReport.vue';
import { initialTasks, statuses, earnings } from './data/tasks.js';

const tasks = initialTasks();
const active = ref('home');
</script>
<template>
    <a class="button page__skip" href="#main">К содержанию</a>
    <AppHeader :active="active" :count="tasks.length" @navigate="active = $event" />
    <main id="main" class="page__main" tabindex="-1">
        <PageSection v-if="active === 'home'">
            <template #header><h1>Доска задач</h1><p>Ведите проекты, следите за сроками и считайте оплату.</p></template>
            <div class="board">
                <KanbanColumn v-for="status in statuses" :key="status" :title="status">
                    <ItemList :items="tasks.filter(task => task.status === status)" />
                </KanbanColumn>
            </div>
            <template #footer><BaseButton @click="active = 'catalog'">Все задачи</BaseButton></template>
        </PageSection>
        <PageSection v-else-if="active === 'catalog'">
            <template #header><h1>Задачи</h1></template>
            <ItemList :items="tasks" />
        </PageSection>
        <PageSection v-else-if="active === 'detail'">
            <template #header><h1>Карточка задачи</h1></template>
            <ItemList :items="tasks.slice(0, 1)" />
            <p>{{ tasks[0].description }}</p>
        </PageSection>
        <PageSection v-else-if="active === 'collection'">
            <template #header><h1>Отчёт за месяц</h1></template>
            <TaskReport :items="tasks.filter(task => task.status === 'завершена')" :total="earnings(tasks)" />
        </PageSection>
        <PageSection v-else>
            <template #header><h1>Новая задача</h1></template>
            <p>Создание задач будет подключено в лабораторной работе №8.</p>
            <form class="task-form" @submit.prevent>
                <label class="task-form__label">Название <input class="task-form__control" disabled></label>
                <label class="task-form__label">Дедлайн <input type="date" class="task-form__control" disabled></label>
                <label class="task-form__label">Описание <textarea class="task-form__control" disabled /></label>
                <BaseButton disabled>Создать</BaseButton>
            </form>
        </PageSection>
    </main>
    <AppFooter />
</template>
