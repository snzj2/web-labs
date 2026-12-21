<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCatalogStore } from '../stores/catalog.js';
import { useTasksStore } from '../stores/collection.js';
import { statuses, money, isOverdue } from '../data/tasks.js';
import BaseButton from '../components/BaseButton.vue';
import BaseBadge from '../components/BaseBadge.vue';
const route = useRoute();
const router = useRouter();
const catalog = useCatalogStore();
const store = useTasksStore();
const task = computed(() => catalog.getById(route.params.id));
const comment = ref('');
watch(() => route.params.id, () => { comment.value = ''; });
function addComment() {
    if (!comment.value.trim()) return;
    store.addComment(task.value.id, comment.value);
    comment.value = '';
}
function remove() {
    store.deleteTask(task.value.id);
    router.push({ name: 'catalog' });
}
</script>
<template>
    <div v-if="task">
        <p><RouterLink :to="{ name: 'catalog' }">← К задачам</RouterLink></p>
        <h1>{{ task.title }}</h1>
        <article class="task-detail">
            <div class="badge-row"><BaseBadge>{{ task.status }}</BaseBadge><BaseBadge v-if="isOverdue(task)" variant="danger">Просрочена</BaseBadge></div>
            <dl class="detail-grid">
                <dt>Проект</dt><dd>{{ task.project }}</dd><dt>Дедлайн</dt><dd>{{ task.deadline || 'Не указан' }}</dd>
                <dt>Приоритет</dt><dd>{{ task.priority }}/5</dd><dt>Срочная</dt><dd>{{ task.urgent ? 'Да' : 'Нет' }}</dd>
                <dt>Трудозатраты</dt><dd>{{ task.hours_spent }} ч</dd><dt>Ставка</dt><dd>{{ money(task.hourly_rate) }}/ч</dd>
                <dt>Стоимость</dt><dd>{{ money(task.hours_spent * task.hourly_rate) }}</dd><dt>Теги</dt><dd>{{ task.tags.join(', ') || 'Нет' }}</dd>
            </dl>
            <h2>Описание</h2><p>{{ task.description || 'Описание не задано.' }}</p>
            <img v-if="task.imageUrl" class="task-detail__image" :src="task.imageUrl" :alt="'Схема задачи ' + task.title">
            <h2>Смена статуса</h2>
            <div class="task-card__actions"><BaseButton v-for="status in statuses" :key="status" :disabled="task.status === status" @click="store.changeStatus(task.id, status)">{{ status }}</BaseButton><BaseButton variant="danger" @click="remove">Удалить</BaseButton></div>
            <h2>Комментарии ({{ task.comments.length }})</h2>
            <p v-if="!task.comments.length">Комментариев пока нет.</p>
            <ul v-else class="comments"><li v-for="entry in task.comments" :key="entry.id"><small>{{ new Date(entry.date).toLocaleString('ru-RU') }}</small><p>{{ entry.text }}</p></li></ul>
            <form class="comment-form" @submit.prevent="addComment">
                <label>Добавить комментарий<textarea v-model.trim="comment" rows="3" maxlength="500" class="task-form__control" /></label>
                <BaseButton type="submit" :disabled="!comment.trim()">Отправить</BaseButton>
            </form>
        </article>
    </div>
    <div v-else class="empty-state"><h1>Задача не найдена</h1><RouterLink class="button" :to="{name:'catalog'}">Вернуться к задачам</RouterLink></div>
</template>
