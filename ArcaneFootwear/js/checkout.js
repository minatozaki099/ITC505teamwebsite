import { getCart, saveCart, getProducts, getOrders, saveOrders } from "./storage.js";

function renderCheckout() {
  const summary = document.querySelector("#checkout-summary");
  const totalEl = document.querySelector("#checkout-summary-total");
  const placeBtn = document.querySelector("#place-order");

  if (!summary || !totalEl || !placeBtn) return;

  const cart = getCart();
  const products = getProducts();

  if (!cart.length) {
    summary.innerHTML = "<p>Your bag is empty.</p>";
    totalEl.innerHTML = "";
    placeBtn.disabled = true;
    return;
  }

  let total = 0;
  summary.innerHTML = "";

  cart.forEach((item) => {
    const p = products.find((prod) => prod.id === item.productId);
    if (!p) return;
    const line = p.price * item.qty;
    total += line;

    summary.innerHTML += `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}" />
        <div>${p.name}</div>
        <div>Qty: ${item.qty}</div>
        <div>$${line}</div>
      </div>
    `;
  });

  totalEl.innerHTML = `<h3>Total: $${total}</h3>`;

  placeBtn.addEventListener("click", () => {
    const orders = getOrders();
    orders.push({
      id: Date.now(),
      items: cart,
      total,
      timestamp: new Date().toLocaleString()
    });
    saveOrders(orders);
    saveCart([]);
    window.location.href = "orders.html";
  });
}

document.addEventListener("DOMContentLoaded", renderCheckout);
