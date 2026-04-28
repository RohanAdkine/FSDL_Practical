function changePrice(type){
    if(type=="yearly"){
        document.getElementById("basic").innerText=1000;
        document.getElementById("pro").innerText=2000;
        document.getElementById("premium").innerText=3000;
    }
    else{
        document.getElementById("basic").innerText=100;
        document.getElementById("pro").innerText=200;
        document.getElementById("premium").innerText=300;
    }
}
