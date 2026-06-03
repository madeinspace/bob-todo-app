// API Configuration
const API_BASE_URL = 'http://localhost:5001/api';

// State Management
let todos = [];
let currentFilter = 'all';

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoTitle = document.getElementById('todo-title');
const todoDescription = document.getElementById('todo-description');
const todoCategory = document.getElementById('todo-category');
const todoList = document.getElementById('todo-list');
const loadingEl = document.getElementById('loading');
const errorMessageEl = document.getElementById('error-message');
const emptyStateEl = document.getElementById('empty-state');
const todoCountEl = document.getElementById('todo-count');
const filterButtons = document.querySelectorAll('.filter-btn');

// Modal Elements
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const editTodoId = document.getElementById('edit-todo-id');
const editTodoTitle = document.getElementById('edit-todo-title');
const editTodoDescription = document.getElementById('edit-todo-description');
const editTodoCategory = document.getElementById('edit-todo-category');
const closeModalBtn = document.getElementById('close-modal');
const cancelEditBtn = document.getElementById('cancel-edit');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Form submission
    todoForm.addEventListener('submit', handleAddTodo);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTodos();
        });
    });
    
    // Modal controls
    closeModalBtn.addEventListener('click', closeModal);
    cancelEditBtn.addEventListener('click', closeModal);
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) closeModal();
    });
    editForm.addEventListener('submit', handleEditTodo);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !editModal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// API Functions
async function fetchTodos() {
    const response = await fetch(`${API_BASE_URL}/todos`);
    if (!response.ok) {
        throw new Error('Failed to fetch todos');
    }
    return await response.json();
}

async function createTodo(todoData) {
    const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create todo');
    }
    return await response.json();
}

async function updateTodo(id, todoData) {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update todo');
    }
    return await response.json();
}

async function deleteTodo(id) {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete todo');
    }
    return await response.json();
}

// UI Functions
function showLoading() {
    loadingEl.classList.remove('hidden');
    todoList.classList.add('hidden');
    emptyStateEl.classList.add('hidden');
    errorMessageEl.classList.add('hidden');
}

function hideLoading() {
    loadingEl.classList.add('hidden');
}

function showError(message) {
    errorMessageEl.textContent = message;
    errorMessageEl.classList.remove('hidden');
    setTimeout(() => {
        errorMessageEl.classList.add('hidden');
    }, 5000);
}

function updateTodoCount() {
    const activeTodos = todos.filter(todo => !todo.completed).length;
    const totalTodos = todos.length;
    
    if (totalTodos === 0) {
        todoCountEl.textContent = 'No todos';
    } else if (activeTodos === totalTodos) {
        todoCountEl.textContent = `${totalTodos} ${totalTodos === 1 ? 'todo' : 'todos'}`;
    } else {
        todoCountEl.textContent = `${activeTodos} active, ${totalTodos} total`;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`;
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    if (diffDays < 7) return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function getCategoryInfo(category) {
    const categories = {
        'work': { emoji: '💼', label: 'Work' },
        'personal': { emoji: '🏠', label: 'Personal' },
        'shopping': { emoji: '🛒', label: 'Shopping' },
        'health': { emoji: '💪', label: 'Health' },
        'learning': { emoji: '📚', label: 'Learning' },
        'other': { emoji: '📌', label: 'Other' }
    };
    return categories[category] || null;
}

function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(todo => !todo.completed);
        case 'completed':
            return todos.filter(todo => todo.completed);
        default:
            return todos;
    }
}

function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        todoList.classList.add('hidden');
        emptyStateEl.classList.remove('hidden');
    } else {
        todoList.classList.remove('hidden');
        emptyStateEl.classList.add('hidden');
        
        todoList.innerHTML = filteredTodos.map(todo => {
            const categoryInfo = todo.category ? getCategoryInfo(todo.category) : null;
            const categoryBadge = categoryInfo
                ? `<span class="category-badge ${todo.category}">${categoryInfo.emoji} ${categoryInfo.label}</span>`
                : '';
            
            return `
                <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                    <div class="todo-checkbox ${todo.completed ? 'checked' : ''}"
                         onclick="toggleTodo(${todo.id})">
                    </div>
                    <div class="todo-content">
                        <div class="todo-title">${escapeHtml(todo.title)}</div>
                        ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                        <div class="todo-meta">
                            ${categoryBadge}
                            <span>Created ${formatDate(todo.created_at)}</span>
                        </div>
                    </div>
                    <div class="todo-actions">
                        <button class="icon-btn edit" onclick="openEditModal(${todo.id})" title="Edit">
                            ✏️
                        </button>
                        <button class="icon-btn delete" onclick="confirmDelete(${todo.id})" title="Delete">
                            🗑️
                        </button>
                    </div>
                </li>
            `;
        }).join('');
    }
    
    updateTodoCount();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event Handlers
async function loadTodos() {
    try {
        showLoading();
        todos = await fetchTodos();
        renderTodos();
    } catch (error) {
        console.error('Error loading todos:', error);
        showError('Failed to load todos. Please check if the backend server is running.');
    } finally {
        hideLoading();
    }
}

async function handleAddTodo(e) {
    e.preventDefault();
    
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    const category = todoCategory.value;
    
    if (!title) {
        showError('Please enter a todo title');
        return;
    }
    
    try {
        const newTodo = await createTodo({
            title,
            description: description || null,
            category: category || null,
        });
        
        todos.unshift(newTodo);
        renderTodos();
        
        // Reset form
        todoForm.reset();
        todoTitle.focus();
        
        // Show success feedback
        const todoItem = document.querySelector(`[data-id="${newTodo.id}"]`);
        if (todoItem) {
            todoItem.style.animation = 'modalSlideIn 0.3s ease';
        }
    } catch (error) {
        console.error('Error creating todo:', error);
        showError(error.message || 'Failed to create todo');
    }
}

async function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    try {
        const updatedTodo = await updateTodo(id, {
            completed: !todo.completed,
        });
        
        const index = todos.findIndex(t => t.id === id);
        todos[index] = updatedTodo;
        renderTodos();
    } catch (error) {
        console.error('Error toggling todo:', error);
        showError('Failed to update todo');
    }
}

function openEditModal(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    editTodoId.value = todo.id;
    editTodoTitle.value = todo.title;
    editTodoDescription.value = todo.description || '';
    editTodoCategory.value = todo.category || '';
    
    editModal.classList.remove('hidden');
    editTodoTitle.focus();
}

function closeModal() {
    editModal.classList.add('hidden');
    editForm.reset();
}

async function handleEditTodo(e) {
    e.preventDefault();
    
    const id = parseInt(editTodoId.value);
    const title = editTodoTitle.value.trim();
    const description = editTodoDescription.value.trim();
    const category = editTodoCategory.value;
    
    if (!title) {
        showError('Please enter a todo title');
        return;
    }
    
    try {
        const updatedTodo = await updateTodo(id, {
            title,
            description: description || null,
            category: category || null,
        });
        
        const index = todos.findIndex(t => t.id === id);
        todos[index] = updatedTodo;
        renderTodos();
        closeModal();
    } catch (error) {
        console.error('Error updating todo:', error);
        showError(error.message || 'Failed to update todo');
    }
}

async function confirmDelete(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    if (!confirm(`Are you sure you want to delete "${todo.title}"?`)) {
        return;
    }
    
    try {
        await deleteTodo(id);
        todos = todos.filter(t => t.id !== id);
        renderTodos();
    } catch (error) {
        console.error('Error deleting todo:', error);
        showError('Failed to delete todo');
    }
}

// Make functions globally accessible for inline event handlers
window.toggleTodo = toggleTodo;
window.openEditModal = openEditModal;
window.confirmDelete = confirmDelete;

// Made with Bob
