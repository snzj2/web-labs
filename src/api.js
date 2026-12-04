const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:3000";

async function request(path, options) {
    const response = await fetch(`${apiUrl}${path}`, options);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    if (response.status !== 204) {
        return response.json();
    }
}

export function getTasks() {
    return request("/tasks");
}

function jsonOptions(method, data) {
    return {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    };
}

export function createTask(task) {
    return request("/tasks", jsonOptions("POST", task));
}

export function updateTaskStatus(id, status) {
    return request(`/tasks/${encodeURIComponent(id)}`, jsonOptions("PATCH", { status }));
}

export function deleteTask(id) {
    return request(`/tasks/${encodeURIComponent(id)}`, { method: "DELETE" });
}
