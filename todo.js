// Dynamically create all elements and append them
const todoContainer = document.querySelector(".todo-container");

// Create title
const title = document.createElement("h1");
title.textContent = "To-Do List";
todoContainer.appendChild(title);

// Create input container
const inputContainer = document.createElement("div");
inputContainer.classList.add("input-container");
todoContainer.appendChild(inputContainer);

const todoInput = document.createElement("input");
todoInput.type = "text";
todoInput.id = "todo-input";
todoInput.placeholder = "Add a new to-do";
inputContainer.appendChild(todoInput);

const addTodoBtn = document.createElement("button");
addTodoBtn.id = "add-todo";
addTodoBtn.textContent = "Add";
inputContainer.appendChild(addTodoBtn);

// Create list container
const todoList = document.createElement("ul");
todoList.id = "todo-list";
todoList.classList.add("todo-list");
todoContainer.appendChild(todoList);

// Create total tasks indicator
const totalTodosP = document.createElement("p");
totalTodosP.innerHTML = 'Total Todos: <span id="total-todos">0</span>';
todoContainer.appendChild(totalTodosP);

// Create delete all button
const deleteAllBtn = document.createElement("button");
deleteAllBtn.id = "delete-all";
deleteAllBtn.classList.add("delete-all");
deleteAllBtn.textContent = "Delete All";
todoContainer.appendChild(deleteAllBtn);

// JavaScript for functionality
const totalTodosEl = document.getElementById("total-todos");

const TODO_STORAGE_KEY = "todoList";

const updateTotalTodos = () => {
  totalTodosEl.textContent = todoList.children.length;
};

const saveToLocalStorage = () => {
  const todos = [];
  todoList.querySelectorAll("li").forEach((li) => {
    const text = li.querySelector(".task-text").textContent;
    const completed = li.classList.contains("completed");
    todos.push({ text, completed });
  });
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
};

const loadFromLocalStorage = () => {
  const todos = JSON.parse(localStorage.getItem(TODO_STORAGE_KEY)) || [];
  todos.forEach(({ text, completed }) => {
    addTodoToList(text, completed);
  });
};

const addTodoToList = (text, completed = false) => {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    saveToLocalStorage();
  });

  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add("task-text");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-task");
  deleteBtn.addEventListener("click", () => {
    todoList.removeChild(li);
    saveToLocalStorage();
    updateTotalTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  if (completed) {
    li.classList.add("completed");
  }

  todoList.appendChild(li);
  updateTotalTodos();
};

addTodoBtn.addEventListener("click", () => {
  if (todoInput.value.trim() !== "") {
    addTodoToList(todoInput.value.trim());
    todoInput.value = "";
    saveToLocalStorage();
  }
});

deleteAllBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
  saveToLocalStorage();
  updateTotalTodos();
});

window.addEventListener("load", () => {
  loadFromLocalStorage();
  updateTotalTodos();
});



