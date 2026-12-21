<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useTasksStore } from '../stores/collection.js';
import TaskStats from '../components/TaskStats.vue';
import TaskReport from '../components/TaskReport.vue';
import BaseButton from '../components/BaseButton.vue';
import BaseModal from '../components/BaseModal.vue';
const store = useTasksStore();
const { completed, stats, totalPrice } = storeToRefs(store);
const confirmClear = ref(false);
function clear() { store.clearCollection(); confirmClear.value = false; }
</script>
<template>
    <h1>Отчёт за месяц</h1>
    <TaskStats :stats="stats" />
    <TaskReport v-if="completed.length" :items="completed" :total="totalPrice">
        <template #actions="{task}"><RouterLink :to="{name:'detail',params:{id:task.id}}">Открыть</RouterLink> <BaseButton variant="quiet" @click="store.changeStatus(task.id, 'в работе')">Вернуть в работу</BaseButton></template>
    </TaskReport>
    <p v-else>Завершённых задач нет.</p>
    <p><BaseButton variant="danger" :disabled="!completed.length" @click="confirmClear = true">Удалить завершённые задачи</BaseButton></p>
    <BaseModal v-if="confirmClear" title="Удалить завершённые задачи?" @close="confirmClear = false">
        <p>Все завершённые задачи будут удалены из трекера.</p><BaseButton variant="danger" @click="clear">Подтвердить удаление</BaseButton>
    </BaseModal>
</template>
