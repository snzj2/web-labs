<script setup>
defineProps({
    active: { type: String, required: true },
    count: { type: Number, default: 0 }
});
const emit = defineEmits(['navigate']);
const links = [
    ['home', 'Доска'], ['catalog', 'Задачи'], ['detail', 'Карточка задачи'],
    ['collection', 'Отчёт за месяц'], ['checkout', 'Новая задача']
];
</script>
<template>
    <header class="site-header">
        <div class="site-header__inner">
            <button type="button" class="site-header__logo" @click="emit('navigate', 'home')">Список дел</button>
            <span class="header-count">Задач: {{ count }}</span>
            <nav class="site-header__nav" aria-label="Основное меню">
                <button v-for="[page, label] in links" :key="page" type="button"
                    class="site-header__link" :aria-current="active === page ? 'page' : undefined"
                    @click="emit('navigate', page)">{{ label }}</button>
            </nav>
        </div>
    </header>
</template>
<style scoped>
button { border: 0; background: transparent; cursor: pointer; font-family: inherit; }
.site-header__logo { padding: 0; }
.site-header__link { font-size: inherit; }
</style>
