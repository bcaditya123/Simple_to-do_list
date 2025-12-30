let total = 0, completed = 0;

// Correct element references
const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("category");
const dueDateInput = document.getElementById("dueDate");
const prioritySelect = document.getElementById("priority");
const taskList = document.getElementById("taskList");

const totalSpan = document.getElementById("total");
const completedSpan = document.getElementById("completed");
const pendingSpan = document.getElementById("pending");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function addTask() {
    const taskText = taskInput.value.trim();
    const category = categorySelect.value;
    const due = dueDateInput.value;
    const priority = prioritySelect.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add(priority.toLowerCase());

    // Overdue check
    const today = new Date().toISOString().split("T")[0];
    if (due && due < today) {
        li.classList.add("overdue");
    }

    const info = document.createElement("span");
    info.innerHTML = `<b>${taskText}</b><br>
        ${category} | Due: ${due || "N/A"} | ${priority}`;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✓";
    doneBtn.onclick = () => {
        if (!li.classList.contains("completed")) {
            li.classList.add("completed");
            completed++;
            updateStats();
        }
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = () => {
        li.remove();
        total--;
        if (li.classList.contains("completed")) completed--;
        updateStats();
    };

    li.append(info, doneBtn, delBtn);
    taskList.appendChild(li);

    total++;
    updateStats();
    taskInput.value = "";
}

function updateStats() {
    totalSpan.textContent = total;
    completedSpan.textContent = completed;
    pendingSpan.textContent = total - completed;

    let percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    progressBar.style.width = percent + "%";
    progressText.textContent = percent + "% Completed";
}