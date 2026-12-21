<script setup>
import BaseButton from './BaseButton.vue';
defineProps({ title: { type: String, required: true } });
defineEmits(['close']);
</script>
<template>
    <div class="modal-backdrop" @click.self="$emit('close')" @keydown.esc="$emit('close')">
        <section class="modal" role="dialog" aria-modal="true" :aria-label="title">
            <header class="modal__header"><h2>{{ title }}</h2><BaseButton variant="quiet" @click="$emit('close')">Закрыть</BaseButton></header>
            <slot />
            <footer v-if="$slots.footer"><slot name="footer" /></footer>
        </section>
    </div>
</template>
