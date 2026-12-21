<script setup>
defineProps({ title: { type: String, required: true } });
</script>
<template>
    <section class="board__column">
        <h2 class="board__heading">{{ title }}</h2>
        <slot />
    </section>
</template>
