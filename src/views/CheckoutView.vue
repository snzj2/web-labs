<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useTasksStore } from '../stores/collection.js';
import { projects } from '../data/tasks.js';
import TaskForm from '../components/TaskForm.vue';
const router = useRouter();
const store = useTasksStore();
const projectOptions = computed(() => [...new Set([...projects, ...store.tasks.map(t => t.project)])]);
function create(fields) {
    const id = store.addTask(fields);
    router.push({ name: 'detail', params: { id } });
}
</script>
<template><h1>Новая задача</h1><TaskForm :projects="projectOptions" @create="create" /></template>
