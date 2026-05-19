
   //TO DO MANAGER


let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function updateStats(){

  let total = tasks.length;

  let completed =
  tasks.filter(task=>task.completed).length;

  let pending =
  total - completed;

  document.getElementById(
    "totalTasks"
  ).innerText = total;

  document.getElementById(
    "completedTasks"
  ).innerText = completed;

  document.getElementById(
    "pendingTasks"
  ).innerText = pending;

}

function displayTasks(filteredTasks = tasks){

  let taskList =
  document.getElementById("taskList");

  if(!taskList) return;

  taskList.innerHTML = "";

  filteredTasks.forEach((task,index)=>{

    let li =
    document.createElement("li");

    li.innerHTML = `

      <div>

        <h3 style="
        text-decoration:
        ${task.completed ?
        'line-through':'none'}
        ">

        ${task.text}

        </h3>

        <p>
          Priority:
          ${task.priority}
        </p>

      </div>

      <div class="task-buttons">

        <button
        class="done-btn"
        onclick="completeTask(${index})">

        Done

        </button>

        <button
        class="delete-btn"
        onclick="deleteTask(${index})">

        Delete

        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

  updateStats();

}

function addTask(){

  let input =
  document.getElementById("taskInput");

  let priority =
  document.getElementById("priority").value;

  if(input.value.trim()===""){
    alert("Enter Task");
    return;
  }

  tasks.push({

    text:input.value,

    priority:priority,

    completed:false

  });

  saveTasks();

  input.value = "";

  displayTasks();

}

function completeTask(index){

  tasks[index].completed =
  !tasks[index].completed;

  saveTasks();

  displayTasks();

}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  displayTasks();

}

function filterTasks(){

  let value =
  document.getElementById("filter").value;

  if(value==="completed"){

    let completedTasks =
    tasks.filter(task=>task.completed);

    displayTasks(completedTasks);

  }

  else if(value==="pending"){

    let pendingTasks =
    tasks.filter(task=>
    !task.completed);

    displayTasks(pendingTasks);

  }

  else{

    displayTasks(tasks);

  }

}

function clearCompleted(){

  tasks =
  tasks.filter(task=>
  !task.completed);

  saveTasks();

  displayTasks();

}


  // PRODUCTS

let products = [

{
name:"Laptop",
price:50000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},

{
name:"Phone",
price:25000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{
name:"Headphones",
price:3000,
category:"Accessories",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
name:"Keyboard",
price:2000,
category:"Gaming",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},

{
name:"Gaming Mouse",
price:1500,
category:"Gaming",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db"
},

{
name:"Smart Watch",
price:7000,
category:"Accessories",
image:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
},

{
name:"Shoes",
price:2500,
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
name:"Jacket",
price:4000,
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
},

{
name:"Monitor",
price:12000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
},

{
name:"Speaker",
price:3500,
category:"Accessories",
image:"https://images.unsplash.com/photo-1545454675-3531b543be5d"
}

];

function displayProducts(items){

  let productList =
  document.getElementById(
    "productList"
  );

  if(!productList) return;

  productList.innerHTML = "";

  document.getElementById(
    "showingProducts"
  ).innerText = items.length;

  items.forEach(product=>{

    let div =
    document.createElement("div");

    div.classList.add("product-card");

    div.innerHTML = `

      <img src="${product.image}">

      <div class="product-info">

        <h2>${product.name}</h2>

        <p>₹${product.price}</p>

        <p class="category">
          ${product.category}
        </p>

      </div>

    `;

    productList.appendChild(div);

  });

}

function filterProducts(){

  let category =
  document.getElementById(
    "categoryFilter"
  ).value;

  if(category==="all"){

    displayProducts(products);

  }

  else{

    let filtered =
    products.filter(product=>
    product.category===category
    );

    displayProducts(filtered);

  }

}

function sortProducts(){

  let value =
  document.getElementById(
    "sortPrice"
  ).value;

  if(value==="low"){

    products.sort((a,b)=>
    a.price-b.price);

  }

  else if(value==="high"){

    products.sort((a,b)=>
    b.price-a.price);

  }

  filterProducts();

}

/* Initial Load */

displayTasks();

displayProducts(products);