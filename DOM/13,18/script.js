function addTask(){

let task = document.getElementById("taskInput").value;

if(task==""){
    alert("Enter a task");
    return;
}

let li = document.createElement("li");

li.innerHTML = task +
' <button class="deleteBtn" onclick="deleteTask(this)">Delete</button>';

document.getElementById("taskList").appendChild(li);

document.getElementById("taskInput").value = "";

}

function deleteTask(button){

button.parentElement.remove();

}