<script setup>
import BaseBadge from './BaseBadge.vue';
import { money } from '../data/tasks.js';
defineProps({
    id: { type: String, required: true },
    title: { type: String, required: true },
    project: { type: String, required: true },
    deadline: { type: String, required: true },
    priority: { type: Number, required: true, validator: value => value >= 1 && value <= 5 },
    status: { type: String, required: true },
    isOverdue: { type: Boolean, required: true },
    imageUrl: { type: String, default: '' },
    hoursSpent: { type: Number, default: 0 },
    hourlyRate: { type: Number, default: 0 }
});
</script>
<template>
    <article class="task-card" :class="{ 'task-card_overdue': isOverdue }" :data-id="id">
        <p class="task-card__project">{{ project }}</p>
        <h3 class="task-card__title">{{ title }}</h3>
        <img v-if="imageUrl" class="task-card__image" :src="imageUrl" :alt="'Схема для задачи: ' + title">
        <div class="badge-row">
            <BaseBadge :variant="status === 'завершена' ? 'success' : status === 'в работе' ? 'progress' : 'neutral'">{{ status }}</BaseBadge>
            <BaseBadge v-if="isOverdue" variant="danger">Просрочена</BaseBadge>
        </div>
        <p class="task-card__hours">Срок: <time :datetime="deadline">{{ deadline || 'не указан' }}</time> · Приоритет {{ priority }}/5</p>
        <p class="task-card__hours">{{ hoursSpent }} ч × {{ hourlyRate }} руб./ч</p>
        <p class="task-card__price">{{ money(hoursSpent * hourlyRate) }}</p>
        <slot />
    </article>
</template>
<style scoped lang="scss">
.task-card_overdue { border-left: 4px solid #b91c1c; }
</style>
