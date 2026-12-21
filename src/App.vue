<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import BaseButton from './components/BaseButton.vue';
import { useCatalogStore } from './stores/catalog.js';

const catalog = useCatalogStore();
const { isLoading, error } = storeToRefs(catalog);
onMounted(() => catalog.load());
</script>
<template>
    <a class="button page__skip" href="#main">К содержанию</a>
    <AppHeader />
    <main id="main" class="page__main" tabindex="-1">
        <p v-if="isLoading" role="status">Загрузка задач…</p>
        <div v-else-if="error" role="alert">{{ error }} <BaseButton @click="catalog.load()">Повторить</BaseButton></div>
        <RouterView v-else />
    </main>
    <AppFooter />
</template>
