let draggedItem = null;

let items = document.querySelectorAll("li");
let list = document.getElementById("list");

items.forEach(item => {
    item.addEventListener("dragstart", function(){
        draggedItem = item;
        item.classList.add("dragging");
    });

    item.addEventListener("dragend", function(){
        item.classList.remove("dragging");
    });

    item.addEventListener("dragover", function(e){
        e.preventDefault();
    });

    item.addEventListener("drop", function(){
        list.insertBefore(draggedItem, item);
    });
});