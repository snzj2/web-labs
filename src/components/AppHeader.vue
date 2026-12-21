<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useTasksStore } from '../stores/collection.js';
const store = useTasksStore();
const { totalCount, completed, tasks } = storeToRefs(store);
const exampleId = computed(() => tasks.value[0]?.id || '1');
</script>
<template>
    <header class="site-header">
        <div class="site-header__inner">
            <RouterLink class="site-header__logo" :to="{ name: 'home' }">Список дел</RouterLink>
            <span class="header-count">Задач: {{ totalCount }} · завершено: {{ completed.length }}</span>
            <nav class="site-header__nav" aria-label="Основное меню">
                <RouterLink class="site-header__link" :to="{name: 'home'}">Доска</RouterLink>
                <RouterLink class="site-header__link" :to="{name: 'catalog'}">Задачи</RouterLink>
                <RouterLink class="site-header__link" :to="{name: 'detail', params: {id: exampleId}}">Карточка задачи</RouterLink>
                <RouterLink class="site-header__link" :to="{name: 'collection'}">Отчёт за месяц</RouterLink>
                <RouterLink class="site-header__link" :to="{name: 'checkout'}">Новая задача</RouterLink>
            </nav>
        </div>
    </header>
</template>
<style scoped>
.site-header__logo { text-decoration: none; }
.site-header__link { text-decoration: none; }
.site-header__link.router-link-active { background: #e0eee7; }
</style>
