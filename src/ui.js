function renderTask(task) {
    const card = document.createElement("article");
    card.className = "task-card";
    card.dataset.id = task.id;

    const project = document.createElement("p");
    project.className = "task-card__project";
    project.textContent = task.project;

    const title = document.createElement("h2");
    title.setAttribute("class", "task-card__title");
    title.textContent = task.name;

    const status = document.createElement("span");
    status.className = "task-card__status";
    status.textContent = task.status;

    if (task.status === "завершена") {
        status.classList.add("task-card__status--completed");
    } else if (task.status === "в работе") {
        status.classList.add("task-card__status--progress");
    }

    const hours = document.createElement("p");
    hours.className = "task-card__hours";
    hours.textContent = `${task.hours_spent} ч × ${task.hourly_rate} руб./ч`;

    const price = document.createElement("p");
    price.className = "task-card__price";
    price.textContent = `${task.hours_spent * task.hourly_rate} руб.`;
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

    if (task.status === "новая") {
        actions.append(startButton);
    }

    if (task.status === "в работе") {
        actions.append(finishButton);
    }

    actions.append(deleteButton);

    card.append(project, title, status, hours, price);

    if (task.deadline) {
        const deadline = document.createElement("p");
        deadline.textContent = `Срок: ${task.deadline.split("-").reverse().join(".")}`;
        card.append(deadline);
    }

    if (task.description) {
        const description = document.createElement("p");
        description.textContent = task.description;
        card.append(description);
    }

    card.append(actions);

    return card;
}

export function renderTasks(container, tasks) {
    container.replaceChildren(...tasks.map(renderTask));
}
