const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskCount = document.getElementById("taskCount");

const taskList = document.getElementById("taskList");



let sayac = 0;

addTaskBtn.addEventListener("click", function () {

  const taskText = taskInput.value.trim();

  if (taskText === "") {

    return;

  }

  const li = document.createElement("li");

  li.textContent = taskText;

  taskList.appendChild(li);

  taskInput.value = "";

  sayac++;

  taskCount.textContent = sayac;

});