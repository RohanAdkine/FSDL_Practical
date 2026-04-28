const days = [
'Mon','Tue','Wed','Thu','Fri','Sat','Sun'
];

/* Line Chart - Temperature */
new Chart(
document.getElementById('lineChart'),
{
type:'line',

data:{
labels:days,

datasets:[{
label:'Temperature',

data:[30,32,29,31,33,34,30],

borderWidth:2
}]
}
}
);


/* Bar Chart - Rainfall */
new Chart(
document.getElementById('barChart'),
{
type:'bar',

data:{
labels:days,

datasets:[{
label:'Rainfall',

data:[5,8,3,7,2,4,6],

borderWidth:1
}]
}
}
);


/* Doughnut Chart - Weather Types */
new Chart(
document.getElementById('pieChart'),
{
type:'doughnut',

data:{
labels:[
'Sunny',
'Rainy',
'Cloudy'
],

datasets:[{
data:[4,2,1]
}]
}
}
);