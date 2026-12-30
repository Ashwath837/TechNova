
// TECHNOVA SHOPPING SYSTEM

let cart = JSON.parse(localStorage.getItem("technova-cart")) || [];

let customer = {};

// Product information
const products = [
    { id: 1, name: "Wireless Headphones", price: 2499 },
    { id: 2, name: "Smart Watch", price: 3999 },
    { id: 3, name: "Mechanical Keyboard", price: 2199 },
    { id: 4, name: "Wireless Mouse", price: 1299 },
    { id: 5, name: "Wireless Earbuds", price: 1799 },
    { id: 6, name: "Bluetooth Speaker", price: 2899 }
];


// SAVE CART
function saveCart() {
    localStorage.setItem("technova-cart", JSON.stringify(cart));
}


// CALCULATE TOTAL
function getTotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}


// ADD TO CART
document.querySelectorAll(".cart-btn[data-id]").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const product = products.find(item => item.id === id);

        if (!product) return;

        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        button.textContent = "✓ Added to Cart";

        setTimeout(() => {
            button.textContent = "+ Add to Cart";
        }, 1000);

    });

});


// DISPLAY CART
function renderCart() {

    const cartItems = document.getElementById("cart-items");

    const total = getTotal();

    document.getElementById("cart-count").textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-total").textContent =
        total.toLocaleString("en-IN");

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        </div>

    `).join("");

}


// CHANGE QUANTITY
function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    renderCart();

}


// REMOVE PRODUCT
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();

}


// GO TO CHECKOUT
document.getElementById("checkout-btn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    location.hash = "checkout";

});


// CHECKOUT FORM
document.getElementById("checkout-form").addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        location.hash = "products";
        return;
    }

    customer = {
        name: document.getElementById("customer-name").value.trim(),
        email: document.getElementById("customer-email").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        address: document.getElementById("customer-address").value.trim()
    };

    document.getElementById("payment-total").textContent =
        getTotal().toLocaleString("en-IN");

    location.hash = "payment";

});


// PLACE ORDER
document.getElementById("place-order").addEventListener("click", () => {

    const selectedPayment =
        document.querySelector('input[name="payment"]:checked');

    if (!selectedPayment) {
        alert("Please select a payment method!");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        location.hash = "products";
        return;
    }

    const orderId = "TN" + Date.now().toString().slice(-8);

    const summary = cart.map(item =>
        `${item.name} × ${item.quantity}`
    ).join(", ");

    document.getElementById("order-id").textContent = orderId;

    document.getElementById("order-details").textContent =
        `Customer: ${customer.name} | Total: ₹${getTotal().toLocaleString("en-IN")} | Payment: ${selectedPayment.value} | Items: ${summary}`;

    // Clear shopping cart
    cart = [];

    saveCart();
    renderCart();

    location.hash = "success";

});


// INITIALIZE
renderCart();
