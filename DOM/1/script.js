let a = document.getElementById("searchBar");

a.addEventListener("keyup",function(){
    let rows = document.querySelectorAll("#tagTable tbody tr");
    
    rows.forEach(function(row) {
        let tag = row.cells[0].textContent;
        if(tag.includes(a.value)){
            row.style.display="";
        }
        else{
            row.style.display="none";
        }
    });
});

