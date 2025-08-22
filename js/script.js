console.log("Hello World");

document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("date-input");
  const taskList = document.getElementById("task-list");
  const deleteAllBtn = document.getElementById("delete-all-btn");
  const emptyMessage = document.querySelector(".empty-message");
  const filterBtn = document.getElementById("filter-btn");
  const filterControls = document.getElementById("filter-controls");
  const searchInput = document.getElementById("search-input");
  const statusFilter = document.getElementById("status-filter");

  let tasks = [];

  const updateEmptyMessageVisibility = (filteredTasks) => {
    emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";
  };

  const renderTasks = () => {
    taskList.innerHTML = "";

    const searchTerm = searchInput.value.toLowerCase().trim();
    const statusTerm = statusFilter.value;

    const filteredTasks = tasks.filter((task) => {
      const matchesSearch =
        searchTerm === "" || task.name.toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusTerm === "all" ||
        (statusTerm === "incomplete" && !task.complete) ||
        (statusTerm === "complete" && task.complete);

      return matchesSearch && matchesStatus;
    });

    if (filteredTasks.length === 0) {
      updateEmptyMessageVisibility(filteredTasks);
    } else {
      filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `task-item`;

        const statusText = task.complete ? "Completed" : "In Progress";
        const completeBtnText = task.complete ? "↺" : "✓";

        li.innerHTML = `
                    <div class="task-name">${task.name}</div>
                    <div class="task-date">${task.date}</div>
                    <div class="task-status">${statusText}</div>
                    <div class="task-actions">
                        <button class="complete-btn" data-index="${index}">${completeBtnText}</button>
                        <button class="delete-btn" data-index="${index}">✖</button>
                    </div>
                `;
        taskList.appendChild(li);
      });
      updateEmptyMessageVisibility(filteredTasks);
    }
  };

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskName = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskName === "" || taskDate === "") {
      alert("You must enter the task and date to add the list.");
      return;
    }

    const newTask = {
      name: taskName,
      date: taskDate,
      complete: false,
    };

    tasks.push(newTask);
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
  });

  taskList.addEventListener("click", (e) => {
    const index = parseInt(e.target.dataset.index);

    if (e.target.classList.contains("delete-btn")) {
      tasks.splice(index, 1);
      renderTasks();
    } else if (e.target.classList.contains("complete-btn")) {
      tasks[index].complete = !tasks[index].complete;
      renderTasks();
    }
  });

  deleteAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all tasks?")) {
      tasks = [];
      renderTasks();
    }
  });

  filterBtn.addEventListener("click", () => {
    filterControls.classList.toggle("hidden");
  });

  searchInput.addEventListener("input", renderTasks);
  statusFilter.addEventListener("change", renderTasks);

  renderTasks();
});
