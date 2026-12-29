const inputBox = document.querySelector(".js-input-box");
const dueDateInput = document.querySelector(".js-due-date-input");
const listContainer = document.querySelector(".js-list-container");

function addTask() {
  if(inputBox.value.trim() === '') {
    alert("You must add a task before clicking add!");
  }
  else {
    const li = document.createElement("li");
    li.textContent = inputBox.value.trim();
    if(dueDateInput.value != "") {
      const small = document.createElement("small");
      small.textContent = "Due: " + dueDateInput.value;
      small.className = "task-date";
      li.appendChild(small);
    }
    const span = document.createElement("span");
    span.className = "delete-button";
    span.textContent = "X";
    li.appendChild(span);
    listContainer.appendChild(li);
    inputBox.value = "";
    dueDateInput.value = "";
    saveData();
  }
}

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTasks() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
}

listContainer.addEventListener("click", function(e) {
  const deleteButton = e.target.closest(".delete-button");
  if(deleteButton && listContainer.contains(deleteButton)) {
    deleteButton.parentElement.remove();
    saveData();
  }
  else {
    const li = e.target.closest("li");
    if(li && listContainer.contains(li)) {
      li.classList.toggle("checked");
      saveData();
    }
  }
});

showTasks();

