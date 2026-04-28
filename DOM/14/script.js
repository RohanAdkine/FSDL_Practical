function reverseText(){
    let text = document.getElementById("textInput").value;
    let reversed = text.split("").reverse().join("");
    document.getElementById("output").innerText = reversed;
}

function toUpper(){
    let text = document.getElementById("textInput").value;
    document.getElementById("output").innerText = text.toUpperCase();
}

function toLower(){
    let text = document.getElementById("textInput").value;
    document.getElementById("output").innerText = text.toLowerCase();
}

function findLength(){
    let text = document.getElementById("textInput").value;
    document.getElementById("output").innerText = text.length;
}