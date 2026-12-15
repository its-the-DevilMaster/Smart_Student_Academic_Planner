
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = getTasks();

function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks added yet.</p>";
        return;
    }

    tasks.forEach((task, index) => {
        const taskElement = document.createElement("div");

        taskElement.className = task.completed
            ? "task-item completed"
            : "task-item";

        taskElement.innerHTML = `
            <div>
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.subject)}</p>
                <p>Deadline: ${escapeHTML(task.deadline)}</p>
                <p>Priority: ${escapeHTML(task.priority)}</p>
            </div>

            <div class="task-actions">
                <button class="complete-btn"
                    data-index="${index}">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn"
                    data-index="${index}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskElement);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTask = {
        title: document.getElementById("taskTitle").value.trim(),
        subject: document.getElementById("taskSubject").value.trim(),
        deadline: document.getElementById("taskDeadline").value,
        priority: document.getElementById("taskPriority").value,
        completed: false
    };

    if (!newTask.title || !newTask.subject) return;

    tasks.push(newTask);
    saveTasks(tasks);

    taskForm.reset();
    displayTasks();
});

taskList.addEventListener("click", function(event) {
    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("complete-btn")) {
        tasks[index].completed = !tasks[index].completed;
    }

    if (event.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1);
    }

    saveTasks(tasks);
    displayTasks();
});

displayTasks();