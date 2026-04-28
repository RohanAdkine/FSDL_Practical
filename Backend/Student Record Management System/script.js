async function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;

    await fetch("http://localhost:5000/addStudent", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            roll: roll,
            branch: branch
        })
    });

    alert("Student Saved");
}

async function getStudents() {
    let response =
        await fetch("http://localhost:5000/students");

    let data = await response.json();

    let list =
        document.getElementById("studentList");

    list.innerHTML = "";

    data.forEach(student => {
        let li =
            document.createElement("li");

        li.innerText =
            student.name +
            " | " +
            student.roll +
            " | " +
            student.branch;

        list.appendChild(li);
    });
}