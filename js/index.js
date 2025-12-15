const tasks = [
  { taskName: "Gym", taskStatus: true },
  { taskName: "study", taskStatus: true },
  { taskName: "pray", taskStatus: false },
  { taskName: "clean home", taskStatus: true },
];

let tasksContainer = document.querySelector(".taskContent");
let displayTasks = () => {
  tasksContainer.innerHTML = " ";
  tasks.forEach((task, index) => {
    tasksContainer.innerHTML += `
            <div class="mini-task col-12 d-flex align-items-center justify-content-between m-1">
             <h2>${task.taskName}</h2>
             <div class="d-flex">
                  <button type="button" class="btn btn-dark m-2"  onclick="deleteTask()">Delete task</button>
                  <button type="button" class="btn btn-success m-2">Update task</button>
             </div>
        </div> `;
  });
};
displayTasks();

///////////////////////addtask/////////////////////////////////////////////
let createTask = document.querySelector(".taskInput");
let addTask = () => {
  let newTask = {
    taskName: createTask.value,
    taskStatus: false,
  };
  tasks.push(newTask);
  displayTasks();
  createTask.value = " ";
};
////////////////////////////////////////////////////////////////////////////

////////////////////////////delete task////////////////////////////
let deleteTask = (deletedIndex) => {
  tasks.splice(deletedIndex, 1);
  displayTasks();
};
////////////////////////////////////////////////////////////////

///////////////////////remove tasks////////////////////////////
let removeTasks = () => {
  tasks.splice(0, tasks.length);
  displayTasks();
};
