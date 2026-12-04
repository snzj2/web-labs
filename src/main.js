import "./scss/main.scss";
import { createTask, deleteTask, getTasks, updateTaskStatus } from "./api.js";
import { renderTasks } from "./ui.js";

const catalog = document.querySelector(".task-list");
const form = document.querySelector(".task-form");

if (catalog) {
    initCatalog(catalog);
}

if (form) {
    initForm(form);
}

function initCatalog(container) {
    const status = document.querySelector("#catalog-status");
    const error = document.querySelector("#catalog-error");
    const reload = document.querySelector("#reload-tasks");
    let tasks = [];
    let busy = false;

    async function load() {
        busy = true;
        reload.hidden = true;
        container.setAttribute("aria-busy", "true");
        status.textContent = "Загрузка задач…";
        error.textContent = "";

        try {
            tasks = await getTasks();
            renderTasks(container, tasks);
            status.textContent = tasks.length ? "" : "Задач пока нет.";
        } catch (reason) {
            status.textContent = "";
            error.textContent = `Не удалось загрузить задачи. ${reason.message}`;
            reload.hidden = false;
        } finally {
            busy = false;
            container.setAttribute("aria-busy", "false");
        }
    }

    reload.addEventListener("click", load);
    container.addEventListener("click", async event => {
        const button = event.target.closest("button[data-action]");
        if (!button || busy) return;

        const { id } = button.closest(".task-card").dataset;
        const { action } = button.dataset;
        busy = true;
        container.setAttribute("aria-busy", "true");
        button.disabled = true;
        status.textContent = "Сохраняем изменения…";
        error.textContent = "";

        try {
            if (action === "delete") {
                await deleteTask(id);
                tasks = tasks.filter(task => task.id !== id);
            } else {
                const updated = await updateTaskStatus(id, action === "start" ? "в работе" : "завершена");
                tasks = tasks.map(task => task.id === id ? updated : task);
            }
            renderTasks(container, tasks);
            status.textContent = tasks.length ? "Изменения сохранены." : "Задач пока нет.";
        } catch (reason) {
            status.textContent = "";
            error.textContent = `Не удалось изменить задачу. ${reason.message}`;
        } finally {
            busy = false;
            button.disabled = false;
            container.setAttribute("aria-busy", "false");
        }
    });

    load();
}

function initForm(form) {
    const status = document.querySelector("#form-status");
    const error = document.querySelector("#form-error");
    const submit = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (submit.disabled) return;

        const fields = form.elements;
        const task = {
            name: fields.title.value,
            project: fields.project.selectedOptions[0].text,
            deadline: fields.deadline.value,
            description: fields.description.value,
            priority: Number(fields.priority.value),
            urgent: fields.urgent.checked,
            status: "новая",
            hours_spent: 0,
            hourly_rate: 0,
            tags: []
        };

        submit.disabled = true;
        form.setAttribute("aria-busy", "true");
        status.textContent = "Отправляем задачу…";
        error.textContent = "";

        try {
            await createTask(task);
            form.reset();
            status.textContent = "Задача создана. Она доступна в разделе «Задачи».";
        } catch (reason) {
            status.textContent = "";
            error.textContent = `Не удалось создать задачу. ${reason.message}`;
        } finally {
            submit.disabled = false;
            form.setAttribute("aria-busy", "false");
        }
    });
}
