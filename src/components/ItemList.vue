<script setup>
import BaseButton from './BaseButton.vue';
import TaskCard from './TaskCard.vue';
import { isOverdue } from '../data/tasks.js';
const emit = defineEmits(['change-status', 'delete-task', 'open-task', 'reset']);
defineProps({ items: { type: Array, required: true } });
</script>
<template>
    <section v-if="items.length > 0" class="task-list" aria-label="Список задач">
        <TaskCard v-for="task in items" :key="task.id"
            :id="task.id" :title="task.title" :project="task.project"
            :deadline="task.deadline" :priority="task.priority" :status="task.status"
            :image-url="task.imageUrl || ''" :is-overdue="isOverdue(task)" :hours-spent="task.hours_spent" :hourly-rate="task.hourly_rate"
            @change-status="emit('change-status', $event)" @delete-task="emit('delete-task', $event)" @open-task="emit('open-task', $event)">
            <slot :task="task" />
        </TaskCard>
    </section>
    <div v-else class="empty-state"><p>По вашему запросу ничего не найдено</p><BaseButton variant="quiet" @click="emit('reset')">Сбросить фильтры</BaseButton></div>
</template>
