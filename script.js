// Get elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

// Storage keys
const TODOS_KEY = 'todos';
const THEME_KEY = 'theme';

// Animation duration (must match CSS animation duration)
const DELETE_ANIMATION_DURATION = 400;

// Todo array
let todos = [];

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = prefersDark ? 'dark' : 'light';
        applyTheme(theme);
    }
}

// Apply theme
function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-theme');
        themeIcon.textContent = '🌙';
    }
    localStorage.setItem(THEME_KEY, theme);
}

// Toggle theme
function toggleTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    applyTheme(isDark ? 'light' : 'dark');
}

// Load todos from localStorage
function loadTodos() {
    const savedTodos = localStorage.getItem(TODOS_KEY);
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        renderTodos();
    }
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

// Render todos
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        createTodoElement(todo, index);
    });
}

// Create todo element
function createTodoElement(todo, index) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) {
        li.classList.add('completed');
    }
    
    const span = document.createElement('span');
    span.className = 'todo-text';
    if (todo.completed) {
        span.classList.add('completed');
    }
    span.textContent = todo.text;
    span.onclick = function() {
        toggleTodoComplete(index);
    };
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = function() {
        deleteTodo(index, li);
    };
    
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

// Add todo function
function addTodo() {
    const todoText = todoInput.value.trim();
    
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }
    
    const newTodo = {
        id: Date.now(),
        text: todoText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    saveTodos();
    renderTodos();
    
    todoInput.value = '';
    todoInput.focus();
}

// Toggle todo complete
function toggleTodoComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

// Delete todo
function deleteTodo(index, element) {
    // Add delete animation
    element.classList.add('deleting');
    
    // Wait for animation to complete before removing
    setTimeout(() => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }, DELETE_ANIMATION_DURATION);
}

// Event listeners
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTodo();
    }
});

themeToggle.addEventListener('click', toggleTheme);

// Initialize app
initTheme();
loadTodos();
