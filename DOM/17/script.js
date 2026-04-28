function filterProducts(){

let category =
document.getElementById("category").value;

let items =
document.querySelectorAll(".item");

items.forEach(function(item){

if(category=="all"){
item.style.display="block";
}

else if(item.classList.contains(category)){
item.style.display="block";
}

else{
item.style.display="none";
}

});

}