<script setup>
defineProps({ variant: { type: String, default: 'neutral' } });
</script>
<template>
    <span class="badge" :class="'badge--' + variant"><slot /></span>
</template>
<style scoped lang="scss">
.badge { display: inline-block; border-radius: 1rem; padding: .2rem .65rem; font-size: .82rem; background: #e2e8f0; }
.badge--success { background: #dcfce7; color: #15803d; }
.badge--progress { background: #fef3c7; color: #92400e; }
.badge--danger { background: #fee2e2; color: #991b1b; }
</style>
