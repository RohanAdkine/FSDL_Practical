const ctx = document.getElementById('myChart');

new Chart(ctx, {
    type: 'bar',

    data: {
        labels: [
            'Computer',
            'IT',
            'Mechanical',
            'Civil',
            'Electronics'
        ],

        datasets: [
            {
                label: 'Number of Students',
                data: [120, 90, 70, 60, 80],
                borderWidth: 1
            }
        ]
    },

    options: {
        responsive: true,

        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});