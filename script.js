// 🔹 Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🔹 Save tasks
const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

// 🔹 Add task
const addTask = () => {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({ text: text, completed: false });

        taskInput.value = "";

        updateTasksList();
        updateStats();
        saveTasks();
    }
};

// 🔹 Toggle complete
const toggleTaskcomplete = (index) => {
    tasks[index].completed = !tasks[index].completed;

    updateTasksList();
    updateStats();
    saveTasks();
};

// 🔹 Delete
const deleteTask = (index) => {
    tasks.splice(index, 1);

    updateTasksList();
    updateStats();
    saveTasks();
};

// 🔹 Edit
const editTask = (index) => {
    const taskInput = document.getElementById("taskInput");

    taskInput.value = tasks[index].text;

    tasks.splice(index, 1);

    saveTasks();
    updateTasksList();
    updateStats();
};

// 🔹 Update stats
const updateStats = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    const progress = total ? (completed / total) * 100 : 0;

    // ⚠️ FIX: correct id
    const progressBar = document.getElementById("progress");
    progressBar.style.width = `${progress}%`;

    document.getElementById("numbers").innerText =
        `${completed} / ${total}`;
};

// 🔹 Render tasks
const updateTasksList = () => {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? "completed" : ""}">
                <input type="checkbox" class="checkbox"
                ${task.completed ? "checked" : ""} />
                <p>${task.text}</p>
            </div>

            <div class="icon">
                <span onclick="editTask(${index})">✏️</span>
                <span onclick="deleteTask(${index})">🗑️</span>
            </div>
        </div>
        `;

        li.querySelector(".checkbox")
            .addEventListener("change", () => toggleTaskcomplete(index));

        taskList.appendChild(li);
    });
};

// 🔹 Button click
document.getElementById("newTask").addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
});

// 🔹 Enter key
document.getElementById("taskInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

// 🔹 Load on start
updateTasksList();
updateStats();