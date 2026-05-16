/**
 * Project: Premium Todo Dashboard Logic
 * Description: Manages task persistence, progress calculations, 
 * and dynamic UI state synchronization.
 */

window.addEventListener('DOMContentLoaded', () => {
    // --- Constants & Selectors ---
    const STORAGE_KEY = 'premium_todos_v1';
    
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');
    const todoDoneEl = document.getElementById('todo-done');
    const todoTotalEl = document.getElementById('number-todo');
    const todoInput = document.getElementById('add_todo');
    const todoForm = document.getElementById('todo-form');
    const todoContainer = document.getElementById('todo_container');
    const emptyStateEl = document.getElementById('not-found');
    const dateDisplay = document.getElementById('current-date');

    // --- State Management (LocalStorage) ---

    /**
     * fetchTodos
     * Retrieves the current task list from browser storage.
     */
    const fetchTodos = () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    };

    /**
     * commitTodos
     * Saves the current task list back to browser storage.
     */
    const commitTodos = (todos) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    };

    // --- UI Logic ---

    /**
     * updateDashboard
     * Calculates completion percentages and updates the progress visuals.
     */
    const updateDashboard = () => {
        const todos = fetchTodos();
        const total = todos.length;
        const done = todos.filter(t => t.completed).length;

        // Update Textual Stats
        if (todoTotalEl) todoTotalEl.textContent = total;
        if (todoDoneEl) todoDoneEl.textContent = done;

        // Update Progress Bar
        const percentage = total === 0 ? 0 : (done / total) * 100;
        if (progressBar) progressBar.style.width = `${percentage}%`;

        // Toggle Empty State Visibility
        const isEmpty = total === 0;
        if (emptyStateEl) emptyStateEl.style.display = isEmpty ? 'block' : 'none';
        if (progressContainer) progressContainer.style.display = isEmpty ? 'none' : 'block';
    };

    /**
     * renderTasks
     * Clears the container and builds the task cards from the current state.
     */
    const renderTasks = () => {
        const todos = fetchTodos();
        todoContainer.innerHTML = '';

        todos.forEach((todo, index) => {
            const taskCard = document.createElement('div');
            taskCard.className = 'todoEl';
            
            taskCard.innerHTML = `
                <div class="task-info">
                    <input type="checkbox" class="checkbox" ${todo.completed ? 'checked' : ''}>
                    <p class="text ${todo.completed ? 'disabled' : ''}">${todo.text}</p>
                </div>
                <div class="task-actions">
                    <button class="edit fas fa-pen ${todo.completed ? 'disabled' : ''}" title="Edit Task"></button>
                    <button class="delete fas fa-trash-can" title="Delete Task"></button>
                </div>
            `;

            // Setup Interactivity
            const checkbox = taskCard.querySelector('.checkbox');
            const deleteBtn = taskCard.querySelector('.delete');
            const editBtn = taskCard.querySelector('.edit');

            // Handle Completion
            checkbox.addEventListener('change', () => {
                todos[index].completed = checkbox.checked;
                commitTodos(todos);
                renderTasks();
            });

            // Handle Deletion
            deleteBtn.addEventListener('click', () => {
                todos.splice(index, 1);
                commitTodos(todos);
                renderTasks();
            });

            // Handle Edit
            editBtn.addEventListener('click', () => {
                todoInput.value = todos[index].text;
                todos.splice(index, 1);
                commitTodos(todos);
                renderTasks();
                todoInput.focus();
            });

            todoContainer.appendChild(taskCard);
        });

        updateDashboard();
    };

    // --- Event Handlers ---

    /**
     * addTask
     * Processes new input and adds it to the persistent state.
     */
    const addTask = (e) => {
        e.preventDefault();
        const taskText = todoInput.value.trim();
        
        if (!taskText) return;

        const todos = fetchTodos();
        todos.push({ text: taskText, completed: false });
        
        commitTodos(todos);
        todoInput.value = '';
        renderTasks();
    };

    // --- Initialization ---

    // Set Current Date
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    if (dateDisplay) dateDisplay.textContent = new Date().toLocaleDateString('en-US', options);

    // Initial Render
    renderTasks();

    // Listeners
    if (todoForm) todoForm.addEventListener('submit', addTask);
}); 