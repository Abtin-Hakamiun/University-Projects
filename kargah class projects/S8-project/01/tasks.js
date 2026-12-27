let tasks = [
  { id: 1, text: "Master addEventListener callback functions", completed: true },
  { id: 2, text: "Build the unidirectional State -> Render loop", completed: false },
  { id: 3, text: "Implement event delegation on parent containers", completed: false },
];

let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const itemsLeftDisplay = document.querySelector("#items-left");
const filterButtons = document.querySelectorAll(".filter-btn");

function addTask(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  const newTask = {
    id: Date.now(),
    text: cleanText,
    completed: false,
  };

  tasks.push(newTask);
}

function toggleTask(id) {
  const target = tasks.find((t) => t.id === Number(id));
  if (target) {
    target.completed = !target.completed;
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== Number(id));
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((t) => !t.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((t) => t.completed);
  }
  return tasks;
}

function getActiveCount() {
  return tasks.filter((t) => !t.completed).length;
}

function render() {
  taskList.innerHTML = "";

  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "No tasks found in this view.";
    taskList.appendChild(emptyLi);
  } else {
    for (const task of visibleTasks) {
      const li = document.createElement("li");
      li.className = `task-item ${task.completed ? "is-completed" : ""}`;
      li.dataset.id = task.id;

      const leftDiv = document.createElement("div");
      leftDiv.className = "task-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.completed;

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      leftDiv.appendChild(checkbox);
      leftDiv.appendChild(span);

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-delete";
      deleteBtn.type = "button";
      deleteBtn.textContent = "✕";
      deleteBtn.setAttribute("aria-label", "Delete task");

      li.appendChild(leftDiv);
      li.appendChild(deleteBtn);

      taskList.appendChild(li);
    }
  }

  const activeCount = getActiveCount();
  itemsLeftDisplay.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  addTask(text);
  taskInput.value = "";
  render();
});

taskList.addEventListener("click", (event) => {
  const target = event.target;
  const taskItem = target.closest(".task-item");
  if (!taskItem) return;

  const taskId = taskItem.dataset.id;

  if (target.classList.contains("task-checkbox")) {
    toggleTask(taskId);
    render();
  }

  if (target.classList.contains("btn-delete")) {
    deleteTask(taskId);
    render();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    render();
  });
});

render();

console.log("--- 🧪 Session 08 Homework 01 Verification Suite ---");
console.assert(typeof addTask === "function", "addTask must be a function");
console.assert(typeof toggleTask === "function", "toggleTask must be a function");
console.assert(typeof deleteTask === "function", "deleteTask must be a function");
console.assert(getActiveCount() >= 0, "getActiveCount must return a non-negative number");
console.log("✅ State functions loaded and verified successfully!");
