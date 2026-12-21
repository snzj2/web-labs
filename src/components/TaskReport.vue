<script setup>
import { money } from '../data/tasks.js';
defineProps({ items: { type: Array, required: true }, total: { type: Number, required: true } });
</script>
<template>
    <div class="month-report">
        <table class="month-report__table">
            <caption class="month-report__caption">Завершённые работы</caption>
            <thead><tr><th class="month-report__cell">Задача</th><th class="month-report__cell">Проект</th><th class="month-report__cell">Часы</th><th class="month-report__cell">Оплата</th><th v-if="$slots.actions" class="month-report__cell">Действия</th></tr></thead>
            <tbody><tr v-for="task in items" :key="task.id">
                <td class="month-report__cell">{{ task.title }}</td><td class="month-report__cell">{{ task.project }}</td>
                <td class="month-report__cell">{{ task.hours_spent }}</td><td class="month-report__cell">{{ money(task.hours_spent * task.hourly_rate) }}</td>
                <td v-if="$slots.actions" class="month-report__cell"><slot name="actions" :task="task" /></td>
            </tr></tbody>
            <tfoot><tr><th class="month-report__cell" colspan="3">Итого</th><td class="month-report__cell">{{ money(total) }}</td><td v-if="$slots.actions" class="month-report__cell"></td></tr></tfoot>
        </table>
    </div>
</template>
