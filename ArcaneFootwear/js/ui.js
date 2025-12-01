import { seedProducts } from "./data.js";
import { getCurrentUser, logoutUser } from "./storage.js";

function renderLayout() {
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  const user = getCurrentUser();

  if (header) {
    header.innerHTML = `
      <div class="nav">
        <a href="index.html" class="brand">
          <div class="logo">AF</div>
          <div class="brand-text">Arcane Footwear</div>
        </a>
        <div class="nav-right">
          <a href="products.html">Catalog</a>
          <a href="cart.html">Cart</a>
          <a href="orders.html">Orders</a>
          ${
            user
              ? `<span class="user-tag">Hi, ${user.username}</span>
                 <button class="logout-btn" id="logoutBtn">Logout</button>`
              : `<a href="login.html">Login</a>
                 <a href="register.html" class="signup-btn">Sign up</a>`
          }
        </div>
      </div>
    `;

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        logoutUser();
        window.location.href = "index.html";
      });
    }
  }

  if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} Arcane Footwear. All rights reserved.`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  seedProducts();
  renderLayout();
});
