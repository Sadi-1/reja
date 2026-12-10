
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAll = document.getElementById("deleteAll");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = task.completed
            ? "task-text completed"
            : "task-text";

        span.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        
        const editBtn = document.createElement("button");
        editBtn.textContent = "O’zgartirish";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", () => editTask(index));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "O'chirish";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
            }
        });
       
    
        const btnBox = document.createElement("div");
        btnBox.append(editBtn, deleteBtn);   // O’zgartirish oldin, O’chirish keyin
        li.append(span, btnBox);
        taskList.appendChild(li);

    });
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Iltimos, reja kiriting!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

deleteAll.addEventListener("click", () => {
    if (tasks.length === 0) return;

    if (confirm("Barcha rejalarni o'chirmoqchimisiz?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});


  function editTask(index) {
    const yangi = prompt("Rejani o’zgartiring:", tasks[index].text);
  
    if (yangi === null) return;

    if (!/[\p{L}\p{N}]/u.test(yangi))
        {alert("Bo'sh string yozish mumkin emas!");
     return;
    }

    tasks[index].text = yangi.trim();
    saveTasks();
    renderTasks();
  }

renderTasks();

