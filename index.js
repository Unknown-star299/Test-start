let cart = [];
let total = 0;

function addToCart(name, price) {
    // Add item to our data array
    cart.push({name, price});
    total += price;

    // Update the visual list
    const cartList = document.getElementById('cart-items');
    const itemEntry = document.createElement('li');
    itemEntry.textContent = `${name} - $${price}`;
    cartList.appendChild(itemEntry);

    // Update the total price display
    document.getElementById('total-price').innerText = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert(`Order placed! Total: $${total}. Thank you!`);
        // Reset the cart
        cart = [];
        total = 0;
        document.getElementById('cart-items').innerHTML = '';
        document.getElementById('total-price').innerText = '0';
    }
}