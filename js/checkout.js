// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to display cart items on checkout page
function displayCheckoutItems() {
  const container = document.getElementById("checkout-items");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <span>${item.name}</span>
      <span>$${item.price.toFixed(2)} × ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    `;
    container.appendChild(div);
  });
}

// Function to calculate and display totals
function calculateCheckout() {
  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
  });

  const tax = subtotal * 0.10;
  const total = subtotal + tax;

  subtotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  totalEl.textContent = total.toFixed(2);
}

// Place order
function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const now = new Date();
  const orderId = orders.length + 1;

  let subtotal = 0;
  cart.forEach(item => { subtotal += item.price * item.quantity; });
  const tax = subtotal * 0.10;
  const total = subtotal + tax;

  const newOrder = {
    id: orderId,
    date: now.toLocaleString(),
    items: cart,
    subtotal: subtotal,
    tax: tax,
    total: total
  };

  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart after order
  localStorage.setItem("cart", JSON.stringify([]));
  window.location.href = "orders.html";
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  console.log("Loaded cart:", cart);
  displayCheckoutItems();
  calculateCheckout();
});
