 // Function to transform the hero section to show introduction
 function transformHeroSection() {
    const heroSection = document.getElementById('hero-section');
    heroSection.innerHTML = `
      <h2>Welcome to Our Website!</h2>
      <p>Discover the finest gear tailored to enhance your performance in every way. <br> 
      Whether you're a professional or a hobbyist, we have everything you need to take your game to the next level.</p>
      <button id="back-btn" class="btn btn-secondary">Go Back</button>
    `;

    // Add event listener for the "Go Back" button
    document.getElementById('back-btn').addEventListener('click', resetHeroSection);
  }

  // Function to reset the hero section to its original state
  function resetHeroSection() {
    const heroSection = document.getElementById('hero-section');
    heroSection.innerHTML = `
      <h1>Play Hard, Gear Harder.</h1>
      <p class="lead">Top-Tier Gear for Peak Performance.</p>
      <button id="learn-more-btn" class="btn btn-primary">Learn More</button>
    `;

    // Add event listener for the "Learn More" button
    document.getElementById('learn-more-btn').addEventListener('click', transformHeroSection);
  }

  // Add event listener to the initial "Learn More" button
  document.getElementById('learn-more-btn').addEventListener('click', transformHeroSection);









  
document.addEventListener('DOMContentLoaded', () => {
  // Slot Machine Logic
  const slotDiv = document.querySelector('#slot-div');
  const slotTitle = document.createElement('h1');
  slotTitle.textContent = 'Slot Machine 🎰';
  slotDiv.appendChild(slotTitle);

  const slotMachine = document.createElement('div');
  slotMachine.className = 'slot-machine';

  for (let i = 1; i <= 3; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.id = `slot${i}`;
    slot.textContent = '🍇'; // Initial symbol
    slotMachine.appendChild(slot);
  }

  slotDiv.appendChild(slotMachine);

  const controls = document.createElement('div');
  controls.className = 'controls';

  const spinButton = document.createElement('button');
  spinButton.id = 'spinButton';
  spinButton.textContent = 'Spin';
  controls.appendChild(spinButton);
  slotDiv.appendChild(controls);

  const message = document.createElement('div');
  message.className = 'message';
  message.id = 'message';
  message.textContent = 'Press Spin to play!';
  slotDiv.appendChild(message);

  const cardContainer = document.createElement('div');
  cardContainer.className = 'card-container';
  cardContainer.id = 'cardContainer';
  slotDiv.appendChild(cardContainer);
  
  for (let i = 1; i <= 3; i++) {
    const card = document.createElement('div');
    card.className = 'Spingcard'; // Updated class name
    card.id = `card${i}`;
    card.textContent = '?';
    cardContainer.appendChild(card);
  }
  
  const counter = document.createElement('div');
  counter.className = 'counter';
  counter.id = 'counter';
  counter.textContent = 'Spins Left: 0';
  slotDiv.appendChild(counter);
  
  const symbols = ['🍒 ', '🍋', '🍉', '🍎', '🍇'];
  let spinsLeft = 0;
  const spinValues = [5, 3, 2].sort(() => Math.random() - 0.5);
  
  function revealSpins(cardId) {
    const cardIndex = parseInt(cardId.replace('card', ''), 10) - 1;
    const earnedSpins = spinValues[cardIndex];
  
    spinsLeft += earnedSpins;
    counter.textContent = `Spins Left: ${spinsLeft}`;
    message.textContent = `You earned ${earnedSpins} spins! Start playing!`;
    cardContainer.style.display = 'none';
    spinButton.disabled = false;
  }
  
  for (let i = 1; i <= 3; i++) {
    const card = document.getElementById(`card${i}`);
    card.addEventListener('click', () => revealSpins(card.id));
  }
  

  function spin() {
    if (spinsLeft <= 0) {
      message.textContent = '❌ No spins left! Refresh the page to play again.';
      return;
    }
  
    const results = [];
    for (let i = 1; i <= 3; i++) {
      const slotElement = document.getElementById(`slot${i}`);
      const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
      slotElement.textContent = randomSymbol;
      results.push(randomSymbol);
    }
  
    const [result1, result2, result3] = results;
  
    if (result1 === result2 && result2 === result3) {
      message.textContent = '🎉 Jackpot! You won!';
      spinsLeft += 5; // Add 5 spins when user wins the jackpot
      counter.textContent = `Spins Left: ${spinsLeft}`;
      message.textContent += ' +5 spins awarded!';
    } else if (result1 === result2 || result2 === result3 || result1 === result3) {
      message.textContent = '✨ Almost there! Try again!';
    } else {
      message.textContent = '🙁 Better luck next time!';
    }
  
    spinsLeft--;
    counter.textContent = `Spins Left: ${spinsLeft}`;
    if (spinsLeft <= 0) {
      spinButton.disabled = true;
      spinButton.textContent = 'No Spins Left';
      spinButton.style.background = 'gray';
    }
  }
  

  spinButton.disabled = true;
  spinButton.addEventListener('click', spin);

  // To-Do List Logic
  const todoContainer = document.querySelector('.todo-container');
  const todoTitle = document.createElement('h1');
  todoTitle.textContent = 'To-Do List';
  todoContainer.appendChild(todoTitle);

  const inputContainer = document.createElement('div');
  inputContainer.classList.add('input-container');
  todoContainer.appendChild(inputContainer);

  const todoInput = document.createElement('input');
  todoInput.type = 'text';
  todoInput.id = 'todo-input';
  todoInput.placeholder = 'Add a new to-do';
  inputContainer.appendChild(todoInput);

  const addTodoBtn = document.createElement('button');
  addTodoBtn.id = 'add-todo';
  addTodoBtn.textContent = 'Add';
  inputContainer.appendChild(addTodoBtn);

  const todoList = document.createElement('ul');
  todoList.id = 'todo-list';
  todoList.classList.add('todo-list');
  todoContainer.appendChild(todoList);

  const totalTodosP = document.createElement('p');
  totalTodosP.innerHTML = 'Total Todos: <span id="total-todos">0</span>';
  todoContainer.appendChild(totalTodosP);

  const deleteAllBtn = document.createElement('button');
  deleteAllBtn.id = 'delete-all';
  deleteAllBtn.classList.add('delete-all');
  deleteAllBtn.textContent = 'Delete All';
  todoContainer.appendChild(deleteAllBtn);

  const totalTodosEl = document.getElementById('total-todos');
  const TODO_STORAGE_KEY = 'todoList';

  function updateTotalTodos() {
    totalTodosEl.textContent = todoList.children.length;
  }

  function saveToLocalStorage() {
    const todos = [];
    todoList.querySelectorAll('li').forEach((li) => {
      const text = li.querySelector('.task-text').textContent;
      const completed = li.classList.contains('completed');
      todos.push({ text, completed });
    });
    localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
  }

  function loadFromLocalStorage() {
    const todos = JSON.parse(localStorage.getItem(TODO_STORAGE_KEY)) || [];
    todos.forEach(({ text, completed }) => {
      addTodoToList(text, completed);
    });
  }

  function addTodoToList(text, completed = false) {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed;
    checkbox.addEventListener('change', () => {
      li.classList.toggle('completed', checkbox.checked);
      saveToLocalStorage();
    });

    const span = document.createElement('span');
    span.textContent = text;
    span.classList.add('task-text');

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-task');
    deleteBtn.addEventListener('click', () => {
      todoList.removeChild(li);
      saveToLocalStorage();
      updateTotalTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    if (completed) {
      li.classList.add('completed');
    }

    todoList.appendChild(li);
    updateTotalTodos();
  }

  addTodoBtn.addEventListener('click', () => {
    if (todoInput.value.trim() !== '') {
      addTodoToList(todoInput.value.trim());
      todoInput.value = '';
      saveToLocalStorage();
    }
  });

  deleteAllBtn.addEventListener('click', () => {
    todoList.innerHTML = '';
    saveToLocalStorage();
    updateTotalTodos();
  });

  loadFromLocalStorage();
  updateTotalTodos();
});












const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2
  },
  {
    question: "Which continent is the Sahara Desert located in?",
    options: ["Asia", "Africa", "Australia", "South America"],
    correct: 1
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correct: 3
  },
  {
    question: "Which country has the most population?",
    options: ["India", "USA", "China", "Russia"],
    correct: 2
  },
  {
    question: "Which river is the longest in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;
const scoreHistoryKey = "quizScores";

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const feedbackElement = document.getElementById("feedback");
const resultElement = document.getElementById("result");
const scoreList = document.getElementById("scoreList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

function loadScores() {
  const scores = JSON.parse(localStorage.getItem(scoreHistoryKey)) || [];
  scoreList.innerHTML = "";
  scores.forEach((s, i) => {
    const li = document.createElement("li");
    li.textContent = `Attempt ${i + 1}: ${s} / ${questions.length}`;
    scoreList.appendChild(li);
  });
}

function saveScore(newScore) {
  const scores = JSON.parse(localStorage.getItem(scoreHistoryKey)) || [];
  scores.push(newScore);
  localStorage.setItem(scoreHistoryKey, JSON.stringify(scores));
  loadScores();
}

function clearScores() {
  localStorage.removeItem(scoreHistoryKey);
  loadScores();
}

function loadQuestion() {
  const current = questions[currentQuestion];
  questionElement.textContent = current.question;
  optionsElement.innerHTML = "";
  feedbackElement.textContent = "";
  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.onclick = () => checkAnswer(index);
    const li = document.createElement("li");
    li.appendChild(button);
    optionsElement.appendChild(li);
  });
  nextBtn.style.display = "none";
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].correct) {
    score++;
    feedbackElement.textContent = "Correct!";
    feedbackElement.style.color = "lightgreen";
  } else {
    feedbackElement.textContent = "Wrong!";
    feedbackElement.style.color = "red";
  }
  if (currentQuestion < questions.length - 1) {
    nextBtn.style.display = "block";
  } else {
    showResult();
  }
}

function showResult() {
  questionElement.style.display = "none";
  optionsElement.style.display = "none";
  nextBtn.style.display = "none";
  feedbackElement.style.display = "none";
  resultElement.textContent = `You scored ${score} out of ${questions.length}!`;
  saveScore(score);
}

nextBtn.onclick = () => {
  currentQuestion++;
  loadQuestion();
};

clearHistoryBtn.onclick = clearScores;

loadQuestion();
loadScores();










const sportsData = [
  {
    sport: "Badminton",
    equipment: ["Shuttlecock", "Badminton Racket", "Badminton Net"],
    pricelist: ["₱230", "₱1,800 per pair", "₱3,800"]
  },
  {
    sport: "Volleyball",
    equipment: ["Volleyball", "Volleyball Net", "Volleyball Ankle Brace"],
    pricelist: ["₱1,700 each", "₱4,800", "₱500 per pair"]
  },
  {
    sport: "Basketball",
    equipment: ["Basketball", "Basketball Net", "Basketball Shoes"],
    pricelist: ["₱1,200 each", "₱800", "₱4,500 per pair"]
  }
];

// Function to populate the table
function populateTable() {
  const tableBody = document.getElementById('table-body');

  // Iterate through sportsData and build table rows
  sportsData.forEach(row => {
    const tableRow = document.createElement('tr');

    // Create and append sport cell
    const sportCell = document.createElement('td');
    sportCell.textContent = row.sport;
    tableRow.appendChild(sportCell);

    // Create and append equipment cell
    const equipmentCell = document.createElement('td');
    const equipmentList = document.createElement('ul');
    row.equipment.forEach(item => {
      const listItem = document.createElement('li');
      listItem.textContent = item;
      equipmentList.appendChild(listItem);
    });
    equipmentCell.appendChild(equipmentList);
    tableRow.appendChild(equipmentCell);

    // Create and append pricelist cell
    const pricelistCell = document.createElement('td');
    const pricelist = document.createElement('ul');
    row.pricelist.forEach(price => {
      const listItem = document.createElement('li');
      listItem.textContent = price;
      pricelist.appendChild(listItem);
    });
    pricelistCell.appendChild(pricelist);
    tableRow.appendChild(pricelistCell);

    // Append the row to the table body
    tableBody.appendChild(tableRow);
  });
}

// Call the function to populate the table
populateTable();

























