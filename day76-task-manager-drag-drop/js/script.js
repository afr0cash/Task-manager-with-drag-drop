// Task Manager with Drag & Drop

class TaskManager {
  constructor() {
    this.tasks = this.loadTasks();
    this.draggedTask = null;
    this.dragOverColumn = null;
    this.editingTaskId = null;
    this.init();
  }

  init() {
    this.renderTasks();
    this.updateStats();
    this.setupEventListeners();
    this.setupDragAndDrop();
  }

  setupEventListeners() {
    // Add task button
    document
      .getElementById("add-task-btn")
      .addEventListener("click", () => this.openModal());

    // Close modal
    document
      .getElementById("close-modal")
      .addEventListener("click", () => this.closeModal());
    document
      .getElementById("cancel-btn")
      .addEventListener("click", () => this.closeModal());

    // Form submission
    document
      .getElementById("task-form")
      .addEventListener("submit", (e) => this.handleSubmit(e));

    // Close modal on outside click
    document.getElementById("task-modal").addEventListener("click", (e) => {
      if (e.target.id === "task-modal") {
        this.closeModal();
      }
    });
  }

  setupDragAndDrop() {
    const columns = document.querySelectorAll(".column-content");

    columns.forEach((column) => {
      // Allow drop
      column.addEventListener("dragover", (e) => {
        e.preventDefault();
        column.classList.add("drag-over");
      });

      column.addEventListener("dragleave", () => {
        column.classList.remove("drag-over");
      });

      column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.classList.remove("drag-over");

        if (this.draggedTask) {
          const newStatus = column.closest(".column").getAttribute("data-status");
          this.moveTask(this.draggedTask.id, newStatus);
          this.draggedTask = null;
        }
      });
    });
  }

  loadTasks() {
    try {
      const stored = localStorage.getItem("tasks");
      if (stored) {
        const tasks = JSON.parse(stored);
        // If stored tasks exist and array is not empty, return them
        if (tasks && Array.isArray(tasks) && tasks.length > 0) {
          return tasks;
        }
      }
    } catch (e) {
      console.error("Error loading tasks from localStorage:", e);
    }
    // Return demo tasks if no stored tasks exist or array is empty
    const demoTasks = this.getDemoTasks();
    // Save demo tasks immediately
    localStorage.setItem("tasks", JSON.stringify(demoTasks));
    return demoTasks;
  }

  getDemoTasks() {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const nextMonth = new Date(today);
    nextMonth.setMonth(today.getMonth() + 1);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    return [
      {
        id: "demo-1",
        title: "Complete project proposal",
        description: "Write and submit the project proposal for the new client by end of week.",
        priority: "high",
        status: "todo",
        dueDate: nextWeek.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-2",
        title: "Review code changes",
        description: "Review pull requests from the development team and provide feedback.",
        priority: "high",
        status: "in-progress",
        dueDate: today.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-3",
        title: "Update documentation",
        description: "Update API documentation with the latest endpoint changes and examples.",
        priority: "medium",
        status: "in-progress",
        dueDate: nextWeek.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-4",
        title: "Team meeting preparation",
        description: "Prepare agenda and materials for the weekly team standup meeting.",
        priority: "medium",
        status: "todo",
        dueDate: today.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-5",
        title: "Fix bug in login system",
        description: "Investigate and fix the authentication bug reported by users.",
        priority: "high",
        status: "done",
        dueDate: yesterday.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-6",
        title: "Design new landing page",
        description: "Create mockups and design assets for the new product landing page.",
        priority: "medium",
        status: "todo",
        dueDate: nextMonth.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-7",
        title: "Write unit tests",
        description: "Add comprehensive unit tests for the new feature modules.",
        priority: "medium",
        status: "in-progress",
        dueDate: nextWeek.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-8",
        title: "Deploy to production",
        description: "Deploy the latest version to production environment and monitor for issues.",
        priority: "high",
        status: "done",
        dueDate: yesterday.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-9",
        title: "Research new framework",
        description: "Research and evaluate the new JavaScript framework for potential adoption.",
        priority: "low",
        status: "todo",
        dueDate: nextMonth.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-10",
        title: "Update dependencies",
        description: "Update all project dependencies to their latest stable versions.",
        priority: "low",
        status: "done",
        dueDate: yesterday.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-11",
        title: "Optimize database queries",
        description: "Review and optimize slow database queries to improve application performance.",
        priority: "medium",
        status: "todo",
        dueDate: nextWeek.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "demo-12",
        title: "Create user onboarding flow",
        description: "Design and implement a smooth onboarding experience for new users.",
        priority: "high",
        status: "in-progress",
        dueDate: nextWeek.toISOString().split("T")[0],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ];
  }

  saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  openModal(taskId = null) {
    const modal = document.getElementById("task-modal");
    const form = document.getElementById("task-form");
    const title = document.getElementById("modal-title");

    this.editingTaskId = taskId;

    if (taskId) {
      const task = this.tasks.find((t) => t.id === taskId);
      if (task) {
        title.textContent = "Edit Task";
        document.getElementById("task-id").value = task.id;
        document.getElementById("task-title").value = task.title;
        document.getElementById("task-description").value = task.description || "";
        document.getElementById("task-priority").value = task.priority;
        document.getElementById("task-status").value = task.status;
        document.getElementById("task-due-date").value = task.dueDate || "";
      }
    } else {
      title.textContent = "Add New Task";
      form.reset();
      document.getElementById("task-id").value = "";
      document.getElementById("task-status").value = "todo";
    }

    modal.classList.add("active");
    document.getElementById("task-title").focus();
  }

  closeModal() {
    document.getElementById("task-modal").classList.remove("active");
    document.getElementById("task-form").reset();
    this.editingTaskId = null;
  }

  handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const taskData = {
      id: formData.get("id") || Date.now().toString(),
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      priority: formData.get("priority"),
      status: formData.get("status"),
      dueDate: formData.get("dueDate") || null,
      createdAt: formData.get("id")
        ? this.tasks.find((t) => t.id === formData.get("id"))?.createdAt ||
          new Date().toISOString()
        : new Date().toISOString(),
    };

    if (!taskData.title) {
      alert("Please enter a task title");
      return;
    }

    if (this.editingTaskId) {
      const index = this.tasks.findIndex((t) => t.id === this.editingTaskId);
      if (index !== -1) {
        this.tasks[index] = taskData;
      }
    } else {
      this.tasks.push(taskData);
    }

    this.saveTasks();
    this.renderTasks();
    this.updateStats();
    this.closeModal();
  }

  deleteTask(taskId) {
    if (confirm("Are you sure you want to delete this task?")) {
      this.tasks = this.tasks.filter((t) => t.id !== taskId);
      this.saveTasks();
      this.renderTasks();
      this.updateStats();
    }
  }

  moveTask(taskId, newStatus) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task && task.status !== newStatus) {
      task.status = newStatus;
      this.saveTasks();
      this.renderTasks();
      this.updateStats();
    }
  }

  renderTasks() {
    const columns = {
      todo: document.getElementById("todo-column"),
      "in-progress": document.getElementById("in-progress-column"),
      done: document.getElementById("done-column"),
    };

    // Check if all columns exist
    if (!columns.todo || !columns["in-progress"] || !columns.done) {
      console.error("Column elements not found!");
      return;
    }

    // Clear all columns
    Object.values(columns).forEach((column) => {
      if (column) {
        column.innerHTML = "";
        column.classList.remove("empty");
      }
    });

    // Group tasks by status
    const tasksByStatus = {
      todo: [],
      "in-progress": [],
      done: [],
    };

    if (!this.tasks || !Array.isArray(this.tasks)) {
      console.error("Tasks is not an array:", this.tasks);
      this.tasks = [];
      return;
    }

    this.tasks.forEach((task) => {
      if (task && task.status && tasksByStatus[task.status]) {
        tasksByStatus[task.status].push(task);
      }
    });

    // Render tasks in each column
    Object.keys(columns).forEach((status) => {
      const column = columns[status];
      const tasks = tasksByStatus[status] || [];

      if (!column) return;

      if (tasks.length === 0) {
        column.classList.add("empty");
      } else {
        tasks.forEach((task) => {
          const card = this.createTaskCard(task);
          column.appendChild(card);
        });
      }
    });

    this.updateTaskCounts();
  }

  createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-card";
    card.setAttribute("data-priority", task.priority);
    card.setAttribute("draggable", "true");
    card.setAttribute("data-task-id", task.id);

    const isOverdue =
      task.dueDate &&
      new Date(task.dueDate) < new Date() &&
      task.status !== "done";

    const dueDateDisplay = task.dueDate
      ? new Date(task.dueDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : null;

    card.innerHTML = `
      <div class="task-header">
        <h3 class="task-title">${this.escapeHtml(task.title)}</h3>
        <div class="task-actions">
          <button class="task-action-btn" onclick="taskManager.openModal('${task.id}')" title="Edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button class="task-action-btn" onclick="taskManager.deleteTask('${task.id}')" title="Delete">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
      ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ""}
      <div class="task-footer">
        <span class="task-priority">${task.priority}</span>
        ${dueDateDisplay ? `<span class="task-due-date ${isOverdue ? "overdue" : ""}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          ${dueDateDisplay}
        </span>` : ""}
      </div>
    `;

    // Drag events
    card.addEventListener("dragstart", (e) => {
      this.draggedTask = task;
      card.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/html", card.innerHTML);
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
      this.draggedTask = null;
      // Remove drag-over class from all columns
      document.querySelectorAll(".column-content").forEach((col) => {
        col.classList.remove("drag-over");
      });
    });

    return card;
  }

  updateTaskCounts() {
    const counts = {
      todo: this.tasks.filter((t) => t.status === "todo").length,
      "in-progress": this.tasks.filter((t) => t.status === "in-progress").length,
      done: this.tasks.filter((t) => t.status === "done").length,
    };

    document.getElementById("todo-count").textContent = counts.todo;
    document.getElementById("progress-count").textContent = counts["in-progress"];
    document.getElementById("done-count").textContent = counts.done;
  }

  updateStats() {
    const total = this.tasks.length;
    const todo = this.tasks.filter((t) => t.status === "todo").length;
    const inProgress = this.tasks.filter((t) => t.status === "in-progress").length;
    const done = this.tasks.filter((t) => t.status === "done").length;

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("todo-tasks").textContent = todo;
    document.getElementById("progress-tasks").textContent = inProgress;
    document.getElementById("done-tasks").textContent = done;
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize the task manager when DOM is ready
let taskManager;
document.addEventListener("DOMContentLoaded", () => {
  taskManager = new TaskManager();
  console.log("TaskManager initialized with", taskManager.tasks.length, "tasks");
});

