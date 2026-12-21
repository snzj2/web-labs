<script setup>
import TaskCard from './TaskCard.vue';
import { isOverdue } from '../data/tasks.js';
defineProps({ items: { type: Array, required: true } });
</script>
<template>
    <section class="task-list" aria-label="Список задач">
        <TaskCard v-for="task in items" :key="task.id"
            :id="task.id" :title="task.title" :project="task.project"
            :deadline="task.deadline" :priority="task.priority" :status="task.status"
            :image-url="task.imageUrl || ''" :is-overdue="isOverdue(task)" :hours-spent="task.hours_spent" :hourly-rate="task.hourly_rate">
            <slot :task="task" />
        </TaskCard>
    </section>
</template>
