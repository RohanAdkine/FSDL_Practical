let cartCount = 0;

let products = [
    {name:"Laptop", price:"50000", image:"https://via.placeholder.com/200"},
    {name:"Phone", price:"25000", image:"https://via.placeholder.com/200"},
    {name:"Headphone", price:"3000", image:"https://via.placeholder.com/200"}
];

let data = "";

for(let i=0; i<products.length; i++){
    data += `
    <div class="card">
        <img src="${products[i].image}">
        <h3>${products[i].name}</h3>
        <p>Rs.${products[i].price}</p>
        <button onclick="addToCart()">Add to Cart</button>
    </div>
    `;
}

document.getElementById("productContainer").innerHTML = data;

function addToCart(){
    cartCount++;
    document.getElementById("cart").innerText = "Cart: " + cartCount;
}
