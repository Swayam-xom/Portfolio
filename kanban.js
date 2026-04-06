let tasksData = {};
const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const columns = [todo, progress, done];
let dragElement = null;

// Load tasks from localStorage
if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));
    for (const col in data) {
        const column = document.querySelector(`#${col}`);
        data[col].forEach(task => {
            const taskDiv = document.createElement("div");
            taskDiv.classList.add("task");
            taskDiv.setAttribute("draggable", "true");
            taskDiv.innerHTML = `<h2>${task.title}</h2><p>${task.desc}</p><button>Delete</button>`;
            column.appendChild(taskDiv);

            // Add fade-in animation
            setTimeout(() => taskDiv.classList.add("show"), 50);

            taskDiv.addEventListener("dragstart", () => {
                dragElement = taskDiv;
                taskDiv.classList.add("dragging");
            });
            taskDiv.addEventListener("dragend", () => taskDiv.classList.remove("dragging"));

            // Delete button
            taskDiv.querySelector("button").addEventListener("click", () => {
                taskDiv.remove();
                updateCounts();
            });
        });
        updateCounts();
    }
}

// Add drag & drop events to columns
columns.forEach(col => addDragEventsOnColumn(col));

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", e => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", e => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", e => e.preventDefault());

    column.addEventListener("drop", e => {
        e.preventDefault();
        if (!dragElement) return;

        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        dragElement.classList.remove("dragging");
        updateCounts();
    });
}

// Modal logic
const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".bg");
const addTaskButton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => modal.classList.toggle("active"));
modalBg.addEventListener("click", () => modal.classList.remove("active"));

// Add new task
addTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value.trim();
    const taskDesc = document.querySelector("#task-desc-input").value.trim();
    if (!taskTitle) return alert("Task title required");

    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML = `<h2>${taskTitle}</h2><p>${taskDesc}</p><button>Delete</button>`;
    todo.appendChild(div);

    // Fade-in animation
    setTimeout(() => div.classList.add("show"), 50);

    // Drag events
    div.addEventListener("dragstart", () => {
        dragElement = div;
        div.classList.add("dragging");
    });
    div.addEventListener("dragend", () => div.classList.remove("dragging"));

    // Delete button
    div.querySelector("button").addEventListener("click", () => {
        div.remove();
        updateCounts();
    });

    updateCounts();
    modal.classList.remove("active");
    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";
});

// Update counts and save to localStorage
function updateCounts() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        col.querySelector(".right").innerText = tasks.length;

        tasksData[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector("h2").innerText,
            desc: t.querySelector("p").innerText
        }));
    });
    localStorage.setItem("tasks", JSON.stringify(tasksData));
}
