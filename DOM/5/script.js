let savedTheme = localStorage.getItem("theme");

if(savedTheme == "dark"){
    document.body.classList.add("dark");
}

function changeTheme(theme){
    if(theme == "dark"){
        document.body.classList.add("dark");
    }
    else{
        document.body.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
}