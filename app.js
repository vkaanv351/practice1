const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskCount = document.getElementById("taskCount");

const taskList = document.getElementById("taskList");

const alertMsg = document.getElementById("alertMsg");

const clearAllBtn = document.getElementById("clearAllBtn");


let sayac = 0;

taskInput.focus();


addTaskBtn.addEventListener("click", function () {

  const taskText = taskInput.value.trim();

  if (taskText === "") {

    alertMsg.textContent = "Please Enter A Task!";

    taskInput.focus();

    return;

  }



  alertMsg.textContent = "";

  const li = document.createElement("li");

  li.textContent = taskText;

  taskList.appendChild(li);

  taskInput.value = "";

  sayac++;

  taskCount.textContent = sayac;

  taskInput.focus();

});



  clearAllBtn.addEventListener("click" , function () {

   taskList.innerHTML = "";

   sayac = 0;

   taskCount.textContent = sayac;

   alertMsg.textContent = "";

   taskInput.focus();

  })


  taskInput.addEventListener("keydown" , function (event) {

    if (event.key === "Enter") {

      addTaskBtn.click()

    }

  })