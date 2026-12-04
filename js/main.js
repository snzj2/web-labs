"use strict";

class Task {
    constructor(id, name, project, status, hours_spent, hourly_rate, urgent, tags) {
        this.id = id;
        this.name = name;
        this.project = project;
        this.status = status;
        this.hours_spent = hours_spent;
        this.hourly_rate = hourly_rate;
        this.urgent = urgent;
        this.tags = tags;
    }

    getFormattedPrice() {
        return `${this.hours_spent * this.hourly_rate} руб.`;
    }

    render() {
        const card = document.createElement("article");
        card.className = "task-card";
        card.dataset.id = this.id;

        const project = document.createElement("p");
        project.className = "task-card__project";
        project.textContent = this.project;

        const title = document.createElement("h2");
        title.setAttribute("class", "task-card__title");
        title.textContent = this.name;

        const status = document.createElement("span");
        status.className = "task-card__status";
        status.textContent = this.status;

        if (this.status === "завершена") {
            status.classList.add("task-card__status--completed");
        } else if (this.status === "в работе") {
            status.classList.add("task-card__status--progress");
        }

        const hours = document.createElement("p");
        hours.className = "task-card__hours";
        hours.textContent = `${this.hours_spent} ч × ${this.hourly_rate} руб./ч`;

        const price = document.createElement("p");
        price.className = "task-card__price";
        price.textContent = this.getFormattedPrice();
        const startButton = document.createElement("button");
        startButton.className = "button";
        startButton.textContent = "Взять в работу";
        startButton.dataset.action = "start";

        const finishButton = document.createElement("button");
        finishButton.className = "button";
        finishButton.textContent = "Завершить";
        finishButton.dataset.action = "finish";

        const deleteButton = document.createElement("button");
        deleteButton.className = "button";
        deleteButton.textContent = "Удалить";
        deleteButton.dataset.action = "delete";

        const actions = document.createElement("div");
        actions.className = "task-card__actions";

        deleteButton.classList.add("button--danger");

        if (this.status === "новая") {
            actions.append(startButton);
        }

        if (this.status === "в работе") {
            actions.append(finishButton);
        }

        actions.append(deleteButton);

        card.append(project, title, status, hours, price, actions);

        return card;
    }
}

let tasks = [
    new Task(1, "Разработка сайта", "Магазин", "завершена", 5, 1000, false, ["разработка"]),
    new Task(2, "Создание макета", "Магазин", "завершена", 3, 800, false, ["дизайн"]),
    new Task(3, "Верстка главной", "Магазин", "в работе", 4, 900, true, ["вёрстка"]),
    new Task(4, "Настройка сервера", "Магазин", "новая", 0, 1200, true, ["сервер"]),
    new Task(5, "Разработка меню", "Магазин", "завершена", 2, 700, false, ["разработка"]),

    new Task(6, "Создание логотипа", "Портфолио", "завершена", 3, 600, false, ["дизайн"]),
    new Task(7, "Верстка каталога", "Портфолио", "в работе", 5, 900, false, ["вёрстка"]),
    new Task(8, "Адаптация сайта", "Портфолио", "новая", 0, 1000, false, ["адаптация"]),
    new Task(9, "Тестирование", "Портфолио", "завершена", 4, 800, false, ["тестирование"]),
    new Task(10, "Исправление ошибок", "Портфолио", "в работе", 2, 700, true, ["исправления"]),

    new Task(11, "Создание базы данных", "Трекер", "завершена", 6, 1200, false, ["база данных"]),
    new Task(12, "Разработка карточек", "Трекер", "в работе", 3, 900, false, ["разработка"]),
    new Task(13, "Добавление фильтров", "Трекер", "новая", 0, 800, false, ["разработка"]),
    new Task(14, "Настройка профиля", "Трекер", "в работе", 4, 1000, true, ["разработка"]),
    new Task(15, "Разработка поиска", "Трекер", "новая", 0, 900, false, ["разработка"])
];
const savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks).map(data =>
        Object.assign(new Task(), data)
    );
}

function renderTasks(container, tasks) {
    container.replaceChildren();
    tasks.forEach(task => container.append(task.render()));
}

function calculateEarnings(tasks) {
    return tasks
        .filter(task => task.status === "завершена")
        .reduce((sum, task) => sum + task.hours_spent * task.hourly_rate, 0);
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

const container = document.querySelector(".task-list");

if (container) {
    renderTasks(container, tasks);
    console.log("Итоговый заработок:", calculateEarnings(tasks), "руб.");
    container.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const card = button.closest(".task-card");
        const id = Number(card.dataset.id);

        const task = tasks.find(task => task.id === id);

        if (!task) return;

        const action = button.dataset.action;

        if (action === "start") {
            task.status = "в работе";
        } else if (action === "finish") {
            task.status = "завершена";
        } else if (action === "delete") {
            const index = tasks.indexOf(task);
            tasks.splice(index, 1);
        }

        saveTasks(tasks);
        renderTasks(container, tasks);
    });
}

const form = document.querySelector(".task-form");

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.elements["title"].value;
        const project = form.elements["project"].selectedOptions[0].text;
        const deadline = form.elements["deadline"].value;
        const description = form.elements["description"].value;
        const priority = Number(form.elements["priority"].value);
        const urgent = form.elements["urgent"].checked;

        const task = new Task(
            Date.now(),
            name,
            project,
            "новая",
            0,
            0,
            urgent,
            []
        );

        task.deadline = deadline;
        task.description = description;
        task.priority = priority;

        tasks.push(task);
        saveTasks(tasks);

        console.log(task);
        console.log(tasks);

        form.reset();
    });
}