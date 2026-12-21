<script setup>
import { money } from '../data/tasks.js';
defineProps({ stats: { type: Object, required: true } });
</script>
<template>
    <div class="stats" aria-label="Итоги по задачам">
        <div v-for="(count, status) in stats.counts" :key="status"><small>{{ status }}</small><strong>{{ count }}</strong></div>
        <div><small>Выполнено</small><strong>{{ stats.percent }}%</strong></div>
        <div><small>Заработок</small><strong>{{ money(stats.earnings) }}</strong></div>
    </div>
</template>
