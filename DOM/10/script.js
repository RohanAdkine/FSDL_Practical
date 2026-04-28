let questions=document.querySelectorAll(".question");

questions.forEach(function(btn){

btn.addEventListener("click",function(){

let answer=this.nextElementSibling;

if(answer.style.display==="block"){
answer.style.display="none";
}
else{
answer.style.display="block";
}

});

});