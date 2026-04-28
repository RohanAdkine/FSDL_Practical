function createSkillBar(skillName, percentage){
let skillBox=document.createElement("div");
skillBox.className="skill-box";
skillBox.innerHTML=`
<div class="skill-name">${skillName}</div>
<div class="progress-bar">
<div class="progress-fill" style="width:${percentage}%">
${percentage}%
</div>
</div>
`;
document.getElementById("skills-container").appendChild(skillBox);
}


function addSkill(){
let skill=document.getElementById("skillName").value;
let percent=document.getElementById("skillPercent").value;
if(skill=="" || percent==""){
alert("Enter valid inputs");
return;
}
createSkillBar(skill,percent);
document.getElementById("skillName").value="";
document.getElementById("skillPercent").value="";
}