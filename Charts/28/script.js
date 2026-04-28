/* Marks Bar Chart */
new Chart(
document.getElementById('marksChart'),
{
type:'bar',

data:{
labels:[
'Math',
'Java',
'DBMS',
'OS',
'CN'
],

datasets:[{
label:'Marks',

data:[85,78,90,82,88],

borderWidth:1
}]
}
}
);


/* Attendance Line Chart */
new Chart(
document.getElementById('attendanceChart'),
{
type:'line',

data:{
labels:[
'Week1',
'Week2',
'Week3',
'Week4'
],

datasets:[{
label:'Attendance %',

data:[90,92,88,95],

borderWidth:2
}]
}
}
);


/* Progress Doughnut Chart */
new Chart(
document.getElementById('progressChart'),
{
type:'doughnut',

data:{
labels:[
'Completed',
'Pending',
'Revision'
],

datasets:[{
data:[70,20,10]
}]
}
}
);