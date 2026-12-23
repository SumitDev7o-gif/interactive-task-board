const STORAGE_KEY = "taskflow_tasks_v1";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearDoneBtn = document.getElementById("clearDoneBtn");
const editDialog = document.getElementById("editDialog");
const editForm = document.getElementById("editForm");
const editInput = document.getElementById("editInput");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const toast = document.getElementById("toast");

let tasks = loadTasks();
let currentFilter = "all";
let editingTaskId = null;
let toastTimer;

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    console.error("Could not read saved tasks:", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
    showToast("Could not save tasks in this browser.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function createId() {
  return (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function addTask(title) {
  tasks.unshift({ id: createId(), title, completed: false, createdAt: Date.now() });
  saveTasks();
  renderTasks();
  showToast("Task added successfully.");
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
  showToast("Task deleted.");
}

function openEditDialog(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;
  editingTaskId = id;
  editInput.value = task.title;
  editDialog.showModal();
  editInput.focus();
  editInput.select();
}

function editTask(newTitle) {
  tasks = tasks.map(task =>
    task.id === editingTaskId ? { ...task, title: newTitle } : task
  );
  saveTasks();
  renderTasks();
  editingTaskId = null;
  editDialog.close();
  showToast("Task updated.");
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter(task => !task.completed);
  if (currentFilter === "done") return tasks.filter(task => task.completed);
  return tasks;
}

function renderTasks() {
  taskList.replaceChildren();
  const visibleTasks = getVisibleTasks();

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as ${task.completed ? "active" : "completed"}`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "icon-btn";
    editButton.textContent = "✎";
    editButton.title = "Edit task";
    editButton.setAttribute("aria-label", `Edit ${task.title}`);
    editButton.addEventListener("click", () => openEditDialog(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-btn delete";
    deleteButton.textContent = "×";
    deleteButton.title = "Delete task";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(editButton, deleteButton);
    item.append(checkbox, title, actions);
    taskList.append(item);
  });

  emptyState.hidden = visibleTasks.length !== 0;
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("activeCount").textContent = tasks.filter(task => !task.completed).length;
  document.getElementById("doneCount").textContent = tasks.filter(task => task.completed).length;
  document.getElementById("visibleCount").textContent =
    `${visibleTasks.length} ${visibleTasks.length === 1 ? "task" : "tasks"}`;
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    showToast("Please enter a task first.");
    taskInput.focus();
    return;
  }
  addTask(title);
  taskForm.reset();
  taskInput.focus();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(filterButton => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderTasks();
  });
});

clearDoneBtn.addEventListener("click", () => {
  const completedCount = tasks.filter(task => task.completed).length;
  if (completedCount === 0) {
    showToast("There are no completed tasks to clear.");
    return;
  }
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
  showToast("Completed tasks cleared.");
});

editForm.addEventListener("submit", event => {
  event.preventDefault();
  const newTitle = editInput.value.trim();
  if (!newTitle) {
    editInput.focus();
    return;
  }
  editTask(newTitle);
});

cancelEditBtn.addEventListener("click", () => {
  editingTaskId = null;
  editDialog.close();
});

editDialog.addEventListener("close", () => {
  editingTaskId = null;
});

document.getElementById("todayDate").textContent =
  new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short" }).format(new Date());

renderTasks();
