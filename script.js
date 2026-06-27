const taskInput = document.getElementById('task-input');
const errorMessage = document.getElementById('error-message');
const tasksList = document.getElementById('tasks-list');

let tasks = JSON.parse(localStorage.getItem('todo_tasks')) || [];

render();

function render() {
    tasksList.innerHTML = tasks.map((task, index) => `
        <li class="task-item ${task.completed ? 'checked' : ''}">
        <div class="task-content" onclick="toggleTask(${index})">
        <span class="task-text">${task.text}</span>
        <span class="task-date">${task.date}</span>
        </div>
        <button class="delete-btn" onclick="deleteTask(${index})">&times;</button>
        </li>
    `).join('');
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    document.getElementById('total-count').textContent = total;
    document.getElementById('completed-count').textContent = completed;
    document.getElementById('remaining-count').textContent = total - completed;

    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
}

document.getElementById('add-btn').addEventListener('click', () => {
    const text = taskInput.value.trim();
    
    if (!text) {
        errorMessage.classList.remove('error-hidden');
        return;
    }
    errorMessage.classList.add('error-hidden');

    const d = new Date();
    const dateStr = `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;

    tasks.push({ text, completed: false, date: dateStr });
    taskInput.value = "";
    render();
});

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    render();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    render();
}

taskInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('add-btn').click(); });