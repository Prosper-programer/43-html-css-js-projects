/**
 * Project: Premium Productivity Hub Logic
 * Description: An advanced task management ecosystem featuring state-driven 
 * filtering, persistence, and real-time dashboard analytics.
 */

window.addEventListener('DOMContentLoaded', () => {
    // --- Constants & Selectors ---
    const STORAGE_KEY = "productivity_hub_v2";
    
    const ui = {
        dateDisplay: document.getElementById("time"),
        taskInput: document.getElementById("task_name"),
        todoForm: document.getElementById("todo-form"),
        taskContainer: document.getElementById("task_container"),
        pendingCount: document.getElementById("task_num"),
        clearBtn: document.getElementById("clear"),
        emptyState: document.getElementById("empty-hub"),
        filterButtons: document.querySelectorAll('.nav-toggle')
    };

    // --- State Management ---
    let currentFilter = 'all';

    /**
     * fetchTasks
     * Retrieves the serialized task collection from browser storage.
     */
    const fetchTasks = () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    };

    /**
     * commitTasks
     * Persists the current task collection back to browser storage.
     */
    const commitTasks = (tasks) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    };

    // --- Core Engine Logic ---

    /**
     * refreshDashboard
     * Updates counters, visibility states, and filters the active view.
     */
    const refreshDashboard = () => {
        const tasks = fetchTasks();
        const pending = tasks.filter(t => !t.completed).length;
        const hasCompleted = tasks.some(t => t.completed);

        // 1. Update Metrics
        ui.pendingCount.textContent = pending;
        ui.clearBtn.style.opacity = hasCompleted ? "1" : "0.4";
        ui.clearBtn.style.pointerEvents = hasCompleted ? "auto" : "none";

        // 2. Render Collection
        renderCollection();
    };

    /**
     * renderCollection
     * Generates the task grid based on the current active filter.
     */
    const renderCollection = () => {
        const tasks = fetchTasks();
        ui.taskContainer.innerHTML = '';

        const filteredTasks = tasks.filter(t => {
            if (currentFilter === 'active') return !t.completed;
            if (currentFilter === 'completed') return t.completed;
            return true;
        });

        // Toggle Empty Hub Illustration
        ui.emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";

        filteredTasks.forEach((task) => {
            const li = document.createElement("li");
            li.className = "todo";
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
                <span class="task-text ${task.completed ? "completed" : ""}">${task.text}</span>
                <button id="delete_btn" title="Remove Objective">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;

            // Logic: Completion Toggle
            const checkbox = li.querySelector('.task-checkbox');
            checkbox.addEventListener('change', () => {
                const allTasks = fetchTasks();
                const target = allTasks.find(t => t.id === task.id);
                if (target) target.completed = checkbox.checked;
                commitTasks(allTasks);
                refreshDashboard();
            });

            // Logic: Deletion
            const delBtn = li.querySelector('#delete_btn');
            delBtn.addEventListener('click', () => {
                const allTasks = fetchTasks();
                const remaining = allTasks.filter(t => t.id !== task.id);
                commitTasks(remaining);
                refreshDashboard();
            });

            ui.taskContainer.appendChild(li);
        });
    };

    /**
     * addNewObjective
     * Validates and registers a new task into the ecosystem.
     */
    const addNewObjective = (e) => {
        e.preventDefault();
        const text = ui.taskInput.value.trim();
        
        if (!text) return;

        const tasks = fetchTasks();
        tasks.push({
            id: Date.now(),
            text: text,
            completed: false
        });

        commitTasks(tasks);
        ui.taskInput.value = "";
        refreshDashboard();
    };

    /**
     * purgeCompleted
     * Removes all secured (completed) objectives from the collection.
     */
    const purgeCompleted = () => {
        const tasks = fetchTasks();
        const activeOnly = tasks.filter(t => !t.completed);
        commitTasks(activeOnly);
        refreshDashboard();
    };

    // --- Initialization & Listeners ---

    // 1. Set Calendar Context
    const options = { weekday: "long", month: "short", day: "numeric" };
    ui.dateDisplay.textContent = new Date().toLocaleDateString("en-US", options);

    // 2. Setup Filter Navigation
    ui.filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            ui.filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderCollection();
        });
    });

    // 3. General Events
    ui.todoForm.addEventListener("submit", addNewObjective);
    ui.clearBtn.addEventListener("click", purgeCompleted);

    // Initial Run
    refreshDashboard();
});
