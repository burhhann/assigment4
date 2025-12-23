(function () {
  const loadTasksBtn = document.getElementById("loadTasksBtn");
  const statusMessage = document.getElementById("statusMessage");
  const taskList = document.getElementById("taskList");

  const taskManager = new window.TaskManager();

  function clearTaskList() {
    while (taskList.firstChild) {
      taskList.removeChild(taskList.firstChild);
    }
  }

  function renderTasks() {
    clearTaskList();

    taskManager.tasks.forEach((task) => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task";
      if (task.completed) {
        taskDiv.classList.add("completed");
      }

      const mainSection = document.createElement("div");
      mainSection.className = "taskMain";

      const titleSpan = document.createElement("span");
      titleSpan.className = "taskTitle";
      titleSpan.textContent = task.title;

      const statusBadge = document.createElement("span");
      statusBadge.className = "taskStatus";
      statusBadge.textContent = task.completed ? "Done" : "Pending";

      mainSection.appendChild(titleSpan);
      mainSection.appendChild(statusBadge);

      const actions = document.createElement("div");
      actions.className = "taskActions";

      const toggleBtn = document.createElement("button");
      toggleBtn.className = "taskButton toggle";
      toggleBtn.textContent = "Toggle";
      toggleBtn.addEventListener("click", function () {
        taskManager.toggleTask(task.id);
        renderTasks();
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "taskButton delete";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", function () {
        taskManager.removeTask(task.id);
        renderTasks();
      });

      actions.appendChild(toggleBtn);
      actions.appendChild(deleteBtn);

      taskDiv.appendChild(mainSection);
      taskDiv.appendChild(actions);

      taskList.appendChild(taskDiv);
    });
  }

  async function handleLoadClick() {
    statusMessage.textContent = "Loading tasks...";
    loadTasksBtn.disabled = true;

    try {
      const rawData = await window.fetchTasks();

      // JSON stringify + parse requirement
      const json = JSON.stringify(rawData);
      const parsed = JSON.parse(json);

      const tasks = parsed.map(
        (t) => new window.Task(t.id, t.title, t.completed)
      );

      taskManager.setTasks(tasks);
      renderTasks();
      statusMessage.textContent = "";
    } catch (error) {
      console.error("Error while loading tasks", error);
      statusMessage.textContent = "Failed to load tasks. Please try again.";
    } finally {
      loadTasksBtn.disabled = false;
    }
  }

  if (loadTasksBtn) {
    loadTasksBtn.addEventListener("click", function () {
      handleLoadClick();
    });
  }
})();


