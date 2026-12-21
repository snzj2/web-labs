<template>
    <section class="page-section">
        <header><slot name="header" /></header>
        <div><slot /></div>
        <footer v-if="$slots.footer"><slot name="footer" /></footer>
    </section>
</template>
<style scoped>footer { margin-top: 1rem; }</style>
