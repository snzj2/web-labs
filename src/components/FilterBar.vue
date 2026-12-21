<script setup>
import BaseButton from './BaseButton.vue';
import { statuses } from '../data/tasks.js';
defineProps({ projects: { type: Array, required: true } });
const query = defineModel('query', { type: String, default: '' });
const project = defineModel('project', { type: String, default: '' });
const status = defineModel('status', { type: String, default: '' });
const overdue = defineModel('overdue', { type: Boolean, default: false });
const sort = defineModel('sort', { type: String, default: 'desc' });
defineEmits(['reset']);
</script>
<template>
    <div class="filter-bar">
        <label>Поиск по названию<input v-model.trim="query" class="task-form__control" placeholder="Например, сайт"></label>
        <label>Проект<select v-model="project" class="task-form__control"><option value="">Все проекты</option><option v-for="p in projects" :key="p">{{ p }}</option></select></label>
        <label>Статус<select v-model="status" class="task-form__control"><option value="">Все статусы</option><option v-for="s in statuses" :key="s">{{ s }}</option></select></label>
        <label>Приоритет<select v-model="sort" class="task-form__control"><option value="desc">От 5 к 1</option><option value="asc">От 1 к 5</option></select></label>
        <label class="filter-check"><input v-model="overdue" type="checkbox"> Только просроченные</label>
        <BaseButton variant="quiet" @click="$emit('reset')">Сбросить фильтры</BaseButton>
    </div>
</template>
