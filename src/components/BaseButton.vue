<script setup>
defineProps({
    variant: { type: String, default: 'primary' },
    type: { type: String, default: 'button' },
    disabled: { type: Boolean, default: false }
});
</script>
<template>
    <button :type="type" class="button" :class="{ 'button--danger': variant === 'danger', 'button--quiet': variant === 'quiet' }" :disabled="disabled"><slot /></button>
</template>
<style scoped>
.button:disabled { opacity: .5; cursor: not-allowed; }
.button--quiet { background: transparent; border-color: #779487; color: #245c45; }
.button--quiet:hover { background: #e0eee7; }
</style>
