function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===================== To-Do List =====================
let todos = JSON.parse(localStorage.getItem('todos')) || [];
const todoList = document.getElementById('todoList');
const todoInput = document.getElementById('todoInput');

function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.onclick = () => toggleComplete(index);

    const span = document.createElement('span');
    span.textContent = todo.text;
    span.className = 'todo-text';

    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.title = 'Edit';
    editBtn.onclick = () => editTodo(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.title = 'Delete';
    deleteBtn.onclick = () => removeTodo(index);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
  });
}

function addTodo() {
  const value = todoInput.value.trim();
  if (value) {
    todos.push({ text: value, completed: false });
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
    todoInput.value = '';
  } else {
    alert("Please enter a valid task or note.");
  }
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}

function editTodo(index) {
  const newText = prompt("Edit your task:", todos[index].text);
  if (newText !== null && newText.trim() !== "") {
    todos[index].text = newText.trim();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
  }
}

function removeTodo(index) {
  if (confirm("Are you sure you want to delete this task?")) {
    todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
  }
}

function clearAll() {
  if (confirm("Clear all tasks?")) {
    todos = [];
    localStorage.removeItem('todos');
    renderTodos();
  }
}

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

renderTodos();

// ===================== Products =====================
const products = [
  { name: 'Laptop', category: 'electronics', price: 1000, rating: 4.5, image: 'https://cdn.thewirecutter.com/wp-content/media/2024/11/cheapgaminglaptops-2048px-7981.jpg' },
  { name: 'Smartphone', category: 'electronics', price: 600, rating: 4.2, image: 'https://www.stuff.tv/wp-content/uploads/sites/2/2025/04/Best-smartphones-on-sale-2025.jpg' },
  { name: 'Headphones', category: 'electronics', price: 150, rating: 4.1, image: 'https://sony.scene7.com/is/image/sonyglobalsolutions/Headphones-primary%20tout-mobile-1534x1083?$toutMobile$&fmt=png-alpha' },
  { name: 'Smartwatch', category: 'electronics', price: 200, rating: 4.3, image: 'https://istarmax.com/wp-content/uploads/2024/04/Starmax-Product-Range-Summer-2024-2.png' },
  { name: 'Tablet', category: 'electronics', price: 300, rating: 4.0, image: 'https://media.wired.com/photos/649b2dbfc859c4a1cdecc412/4:3/w_960,c_limit/Amazon-Fire-Max-11-Review--Stand-Gear.jpg' },
  { name: 'Bluetooth Speaker', category: 'electronics', price: 120, rating: 4.6, image: 'https://cdn.thewirecutter.com/wp-content/media/2024/11/portablebluetoothspeakers-2048px-9491-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp' },
  { name: 'Book: JavaScript Guide', category: 'books', price: 25, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG62Ze7HLttQehmf9GxoR4aBCd3oV90iaBAQ&s' },
  { name: 'Book: Learn CSS', category: 'books', price: 18, rating: 4.5, image: 'https://m.media-amazon.com/images/I/81O-rVaLbTL._UF1000,1000_QL80_.jpg' },
  { name: 'Book: HTML Basics', category: 'books', price: 10, rating: 4.0, image: 'https://m.media-amazon.com/images/I/61hsdeNmOrL._UF1000,1000_QL80_.jpg' },
  { name: 'Book: React Advanced', category: 'books', price: 30, rating: 4.7, image: 'https://m.media-amazon.com/images/I/71Lwj2LNJtL._UF1000,1000_QL80_.jpg' }
];

function filterProducts() {
  const category = document.getElementById('categoryFilter').value;
  const sort = document.getElementById('sortOption').value;
  let filtered = category === 'all' ? [...products] : products.filter(p => p.category === category);

  if (sort === 'price') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  const productList = document.getElementById('productList');
  productList.innerHTML = '';

  if (filtered.length === 0) {
    productList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-style: italic; color: #777;">No products found.</p>`;
    return;
  }

  filtered.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <strong>${p.name}</strong>
      <p><strong>Category:</strong> ${p.category}</p>
      <p><strong>Price:</strong> $${p.price}</p>
      <p><strong>Rating:</strong> ${p.rating} ⭐</p>
      <button class="buy-btn" onclick="buyProduct('${p.name}')">Buy Now</button>
    `;
    productList.appendChild(div);
  });
}

function buyProduct(productName) {
  alert(`🛒 Thanks for buying ${productName}!`);
}

filterProducts();
