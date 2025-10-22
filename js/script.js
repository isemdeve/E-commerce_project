// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in header
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) cartCountElement.textContent = count;
}

// Add product to cart
function addToCart(id, name, price, imgSrc) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, name, price, quantity: 1, img: imgSrc });
  }
  saveCart();
  updateCartCount();

}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Show small added message

function showAddedMessage(productName) {
  const msg = document.createElement("div");
  msg.className = "added-message";
  msg.textContent = `${productName} added to cart!`;
  document.body.appendChild(msg);

  setTimeout(() => {
    msg.classList.add("fade-out");
    setTimeout(() => msg.remove(), 400);
  }, 1200);
}

// Display cart items (cart.html)
function displayCartItems() {
  const cartContainer = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");
  const taxEl = document.getElementById("cart-tax");
  const totalEl = document.getElementById("cart-total");

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    if (subtotalEl) subtotalEl.textContent = "$0.00";
    if (taxEl) taxEl.textContent = "$0.00";
    if (totalEl) totalEl.textContent = "$0.00";
    return;
  }

  let subtotal = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <span>${item.name}</span>
      <span>$${item.price.toFixed(2)}</span>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </div>
      <span>$${itemTotal.toFixed(2)}</span>
      <button class="remove-btn" onclick="removeFromCart(${index})">X</button>
    `;
    cartContainer.appendChild(div);
  });

  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (subtotalEl) subtotalEl.textContent = "$" + subtotal.toFixed(2);
  if (taxEl) taxEl.textContent = "$" + tax.toFixed(2);
  if (totalEl) totalEl.textContent = "$" + total.toFixed(2);
}


// Change quantity
function changeQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  saveCart();
  displayCartItems();
  updateCartCount();
}

// Remove item
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  displayCartItems();
  updateCartCount();
}

// Clear cart
function clearCart() {
  if (confirm("Are you sure you want to clear your cart?")) {
    cart = [];
    saveCart();
    displayCartItems();
    updateCartCount();
  }
}

// On page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCartItems();
});


function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Get existing orders or empty array
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  // Create new order
  const newOrder = {
    id: Date.now(), // unique order number
    date: new Date().toLocaleString(),
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  };

  // Add new order to orders array
  orders.push(newOrder);

  // Save back to localStorage
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart
  cart = [];
  saveCart();
  updateCartCount();
  displayCartItems();

  // Show thank-you message (you can redirect to thank-you page)
  alert(`Thank you for your purchase! Your order #${newOrder.id} is confirmed.`);
}


