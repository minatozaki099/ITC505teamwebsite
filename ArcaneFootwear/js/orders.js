import { getOrders, getProducts } from "./storage.js";

function renderOrders() {
  const container = document.querySelector("#order-list");
  if (!container) return;

  const orders = getOrders();
  const products = getProducts();

  if (!orders.length) {
    container.innerHTML = "<p>No orders yet.</p>";
    return;
  }

  container.innerHTML = "";

  orders
    .slice()
    .reverse()
    .forEach((order) => {
      const itemsText = order.items
        .map((item) => {
          const p = products.find((prod) => prod.id === item.productId);
          return p ? `${p.name} (x${item.qty})` : "";
        })
        .join(", ");

      container.innerHTML += `
        <div class="order-card">
          <h3>Order #${order.id}</h3>
          <p><strong>Placed:</strong> ${order.timestamp}</p>
          <p><strong>Items:</strong> ${itemsText}</p>
          <p><strong>Total:</strong> $${order.total}</p>
        </div>
      `;
    });
}

document.addEventListener("DOMContentLoaded", renderOrders);
