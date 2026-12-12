
// ==================================
// TASKFLOW - TASK MANAGEMENT
// ==================================

// Store all tasks in this array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Select HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskCategory = document.getElementById("task-category");
const taskDate = document.getElementById("task-date");

const taskList = document.getElementById("task-list");

// Edit Task Form Elements
const editTaskContainer = document.getElementById("edit-task-container");
const editTaskForm = document.getElementById("edit-task-form");

const editTaskInput = document.getElementById("edit-task-input");
const editTaskCategory = document.getElementById("edit-task-category");
const editTaskDate = document.getElementById("edit-task-date");

const cancelEditBtn = document.getElementById("cancel-edit-btn");

// Store the ID of the task being edited
let editingTaskId = null;

// Summary elements
const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const pendingTasks = document.getElementById("pending-tasks");

// Function to update task summary
function updateTaskSummary() {

    // Calculate total tasks
    const total = tasks.length;

    // Calculate completed tasks
    const completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    // Calculate pending tasks
    const pending = total - completed;

    // Display updated numbers
    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}

console.log("TaskFlow JavaScript is ready!");


// Temporary sample task
let sampleTask = {
    id: Date.now(),
    title: "Complete TaskFlow",
    category: "Study",
    dueDate: "2026-12-10",
    completed: false
};

console.log(sampleTask);


// Function to add a new task
function addTask(title, category, dueDate) {

    const newTask = {
        id: Date.now(),
        title: title,
        category: category,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(newTask);

    // Save tasks in Local Storage
    saveTasks();

    console.log("New task added:", newTask);
    console.log("All tasks:", tasks);
}


// Listen for task form submission
taskForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user input
    const title = taskInput.value.trim();
    const category = taskCategory.value;
    const dueDate = taskDate.value;

    // Check if task name is empty
    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    // Add task
addTask(title, category, dueDate);

// Display updated task list
renderTasks();

// Clear the form
taskForm.reset();

});




// Function to display tasks on the webpage
let currentFilter = "all";

function renderTasks() {

    taskList.innerHTML = "";

    // Update summary
    updateTaskSummary();

    // Filter tasks
    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    // Display message if no matching tasks
    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found!</p>";
        return;
    }

    filteredTasks.forEach(function(task) {

        const taskCard = document.createElement("div");
        taskCard.classList.add("task-card");

        if (task.completed) {
            taskCard.classList.add("completed");
        }

        taskCard.innerHTML = `
            <div class="task-card-content">

                <input
                    type="checkbox"
                    class="complete-checkbox"
                    data-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                >

                <div>
                    <h3>${task.title}</h3>
                    <p>Category: ${task.category}</p>
                    <p>Due Date: ${task.dueDate || "No due date"}</p>
                </div>

                <div class="task-buttons">
                    <button class="edit-btn" data-id="${task.id}">
                        Edit
                    </button>

                    <button class="delete-btn" data-id="${task.id}">
                        Delete
                    </button>
                </div>

            </div>
        `;

        taskList.appendChild(taskCard);

    });
}



// Listen for checkbox clicks
taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("complete-checkbox")) {

        const taskId = Number(event.target.dataset.id);

        // Find the selected task
        const selectedTask = tasks.find(function(task) {
            return task.id === taskId;
        });

        // Change its completion status
        if (selectedTask) {
            selectedTask.completed = event.target.checked;
            saveTasks();
        }

        // Update the task cards
        renderTasks();
    }

});



    // Listen for Delete button clicks
taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const taskId = Number(event.target.dataset.id);

        // Remove the selected task
        tasks = tasks.filter(function(task) {
            return task.id !== taskId;
        });

        // Save updated tasks in Local Storage
        saveTasks();

        // Display the updated task list
        renderTasks();
    }

});


// Listen for Edit button clicks
taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("edit-btn")) {

        const taskId = Number(event.target.dataset.id);

        // Find the selected task
        const selectedTask = tasks.find(function(task) {
            return task.id === taskId;
        });

        if (selectedTask) {

            // Store the selected task ID
            editingTaskId = taskId;

            // Fill the form with existing task details
            editTaskInput.value = selectedTask.title;
            editTaskCategory.value = selectedTask.category;
            editTaskDate.value = selectedTask.dueDate;

            // Show the Edit form
            editTaskContainer.style.display = "block";

        }
    }

});

// Cancel editing
cancelEditBtn.addEventListener("click", function() {

    editTaskContainer.style.display = "none";

    editingTaskId = null;

    editTaskForm.reset();

});


// Save edited task details
editTaskForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Find the task being edited
    const selectedTask = tasks.find(function(task) {
        return task.id === editingTaskId;
    });

    if (selectedTask) {

        // Get updated values from the form
        const updatedTitle = editTaskInput.value.trim();
        const updatedCategory = editTaskCategory.value;
        const updatedDate = editTaskDate.value;

        // Check task name
        if (updatedTitle === "") {
            alert("Task name cannot be empty!");
            return;
        }

        // Update task details
        selectedTask.title = updatedTitle;
        selectedTask.category = updatedCategory;
        selectedTask.dueDate = updatedDate;

        saveTasks();

        // Close the editing form
        editTaskContainer.style.display = "none";

        // Reset the form
        editTaskForm.reset();

        // Clear editing task ID
        editingTaskId = null;

        // Display updated tasks
        renderTasks();

        alert("Task updated successfully!");
    }

});


// Task filter functionality
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});


// Display saved tasks when the page loads
renderTasks();