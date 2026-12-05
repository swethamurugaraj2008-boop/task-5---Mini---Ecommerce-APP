
const products = [
    { id: 1, name: "Headphones", price: 999, emoji: "🎧" },
    { id: 2, name: "Smart Watch", price: 1499, emoji: "⌚" },
    { id: 3, name: "Laptop Bag", price: 799, emoji: "🎒" },
    { id: 4, name: "Camera", price: 2499, emoji: "📷" },
    { id: 5, name: "Keyboard", price: 699, emoji: "⌨️" },
    { id: 6, name: "Mobile Phone", price: 12999, emoji: "📱" }
];

let cart = [];

const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");
const orderSummary = document.getElementById("orderSummary");
const orderTotal = document.getElementById("orderTotal");
const confirmBtn = document.getElementById("confirmBtn");

// Display products
function displayProducts() {
    productContainer.innerHTML = "";

    products.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <div class="emoji">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);

    cart.push(product);

    updateCart();
}

// Update cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.textContent = cart.length;
    totalPrice.textContent = total;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }
}

// Remove product
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Open checkout modal
checkoutBtn.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Please add products to your cart!");
        return;
    }

    orderSummary.innerHTML = "";

    cart.forEach(item => {
        orderSummary.innerHTML += `
            <p>${item.name} - ₹${item.price}</p>
        `;
    });

    orderTotal.textContent = "Total: ₹" + totalPrice.textContent;

    checkoutModal.style.display = "flex";
});

// Close modal
closeModal.addEventListener("click", function() {
    checkoutModal.style.display = "none";
});

// Confirm order
confirmBtn.addEventListener("click", function() {
    alert("Your order has been placed successfully!");

    cart = [];
    updateCart();

    checkoutModal.style.display = "none";
});

// Close modal by clicking outside
checkoutModal.addEventListener("click", function(event) {
    if (event.target === checkoutModal) {
        checkoutModal.style.display = "none";
    }
});

// Initial display
displayProducts();
updateCart();
