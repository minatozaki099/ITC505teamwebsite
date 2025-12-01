import { getCart, saveCart, getProducts } from "./storage.js";

function renderCart() {
  const container = document.querySelector("#cart-items");
  const totalEl = document.querySelector("#cart-total");
  if (!container || !totalEl) return;

  const cart = getCart();
  const products = getProducts();

  if (!cart.length) {
    container.innerHTML = "<p>Your bag is empty.</p>";
    totalEl.innerHTML = "";
    return;
  }

  let total = 0;
  container.innerHTML = "";

  cart.forEach((item, index) => {
    const p = products.find((prod) => prod.id === item.productId);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    total += lineTotal;

    container.innerHTML += `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div>${p.name}</div>
          <div class="cart-qty">Qty: ${item.qty}</div>
        </div>
        <div>$${lineTotal}</div>
        <button class="cart-remove" data-index="${index}">Remove</button>
      </div>
    `;
  });

  totalEl.innerHTML = `
    <div id="cart-total-inner">
      <h3>Total: $${total}</h3>
      <a href="checkout.html" class="btn-primary">Proceed to checkout</a>
    </div>
  `;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-index]");
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const current = getCart();
    current.splice(idx, 1);
    saveCart(current);
    renderCart();
  });
}

document.addEventListener("DOMContentLoaded", renderCart);
