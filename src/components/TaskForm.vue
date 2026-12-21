<script setup>
import { reactive, computed, ref } from 'vue';
import BaseButton from './BaseButton.vue';
defineProps({ projects: { type: Array, required: true } });
const emit = defineEmits(['create']);
const empty = () => ({ title: '', project: '', deadline: '', description: '', priority: 3, urgent: false, hours_spent: 0, hourly_rate: 0 });
const form = reactive(empty());
const submitted = ref(false);
const errors = computed(() => ({
    title: form.title.trim().length < 3 || form.title.length > 80 ? 'Введите от 3 до 80 символов.' : '',
    project: !form.project ? 'Выберите проект.' : '',
    deadline: !form.deadline || Number.isNaN(Date.parse(form.deadline)) ? 'Укажите дату.' : '',
    description: !form.description.trim() || form.description.length > 500 ? 'Введите описание до 500 символов.' : '',
    priority: !Number.isInteger(form.priority) || form.priority < 1 || form.priority > 5 ? 'Приоритет от 1 до 5.' : '',
    hours: !Number.isFinite(form.hours_spent) || form.hours_spent < 0 || !Number.isFinite(form.hourly_rate) || form.hourly_rate < 0 ? 'Часы и ставка не могут быть отрицательными.' : ''
}));
function submit() {
    submitted.value = true;
    if (Object.values(errors.value).some(Boolean)) return;
    emit('create', { ...form });
    Object.assign(form, empty());
    submitted.value = false;
}
</script>
<template>
    <form class="task-form" novalidate @submit.prevent="submit">
        <label class="task-form__field">Название задачи<input v-model.trim="form.title" class="task-form__control" maxlength="80"><span v-if="submitted && errors.title" class="field-error">{{ errors.title }}</span></label>
        <label class="task-form__field">Проект<select v-model="form.project" class="task-form__control"><option value="">Выбери проект</option><option v-for="p in projects" :key="p">{{ p }}</option></select><span v-if="submitted && errors.project" class="field-error">{{ errors.project }}</span></label>
        <label class="task-form__field">Дедлайн<input v-model="form.deadline" type="date" class="task-form__control"><span v-if="submitted && errors.deadline" class="field-error">{{ errors.deadline }}</span></label>
        <label class="task-form__field">Приоритет ({{ form.priority }}/5)<input v-model.number="form.priority" type="range" min="1" max="5" class="task-form__control"><span v-if="submitted && errors.priority" class="field-error">{{ errors.priority }}</span></label>
        <label class="task-form__field">Описание<textarea v-model.trim="form.description" rows="4" maxlength="500" class="task-form__control"/><span v-if="submitted && errors.description" class="field-error">{{ errors.description }}</span></label>
        <div class="form-pair"><label>Часы<input v-model.number="form.hours_spent" type="number" step="0.5" min="0" class="task-form__control"></label><label>Ставка, руб./ч<input v-model.number="form.hourly_rate" type="number" min="0" class="task-form__control"></label></div>
        <span v-if="submitted && errors.hours" class="field-error">{{ errors.hours }}</span>
        <label class="task-form__field"><input v-model="form.urgent" type="checkbox"> Срочная задача</label>
        <BaseButton type="submit">Создать задачу</BaseButton>
    </form>
</template>
