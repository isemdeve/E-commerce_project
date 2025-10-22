// ===== Orders.js =====

// Load cart count for header
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) cartCountElement.textContent = count;
}

// Display orders from localStorage
function displayOrders() {
  const container = document.getElementById("order-history");
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    container.innerHTML = "<p>No past orders found.</p>";
    return;
  }

  container.innerHTML = "";

  // Show latest orders first
  orders.reverse().forEach(order => {
    const div = document.createElement("div");
    div.classList.add("order-card");
    div.innerHTML = `
      <div><strong>Order #${order.id}</strong> — ${order.date}</div>
      <div class="order-items">
        ${order.items.map(item => `${item.name} × ${item.quantity} ($${(item.price * item.quantity).toFixed(2)})`).join("<br>")}
      </div>
      <div><strong>Total: $${order.total.toFixed(2)}</strong></div>
    `;
    container.appendChild(div);
  });
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayOrders();
});
