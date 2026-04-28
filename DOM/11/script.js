let qty1 = 1;
let qty2 = 1;
let price1 = 500;
let price2 = 300;

function updateTotal(){
    document.getElementById("total").innerText = (qty1 * price1) + (qty2 * price2);
}

function changeQty1(value){
    qty1 = qty1 + value;
    if(qty1 < 1){
        qty1 = 1;
    }
    document.getElementById("qty1").innerText = qty1;
    updateTotal();
}

function changeQty2(value){
    qty2 = qty2 + value;
    if(qty2 < 1){
        qty2 = 1;
    }
    document.getElementById("qty2").innerText = qty2;
    updateTotal();
}