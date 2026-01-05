const input = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = input.value.trim();
  const date = dateInput.value;

  if (text === "") {
    alert("Digite um lembrete!");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    date,
    done: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  input.value = "";
  dateInput.value = "";
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    // Texto + data
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("task-info");

    const span = document.createElement("div");
    span.textContent = task.text;
    span.classList.add("task-text");
    if (task.done) span.classList.add("done");

    const dateSpan = document.createElement("div");
    dateSpan.classList.add("task-date");
    if (task.date) {
      dateSpan.textContent = "📅 " + formatDate(task.date);
    }

    infoDiv.appendChild(span);
    infoDiv.appendChild(dateSpan);

    // Botão excluir
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Excluir";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(infoDiv);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(date) {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}
