import { getProducts, getCart, saveCart } from "./storage.js";

// simple cart add helper (used from this page)
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find((item) => item.productId === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId: id, qty: 1 });
  }
  saveCart(cart);
}

// CATALOG RENDER
function renderCatalog() {
  const grid = document.querySelector(".catalog-grid");
  if (!grid) return;

  const products = getProducts();
  grid.innerHTML = "";

  products.forEach((p) => {
    grid.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}" class="shoe-img" />
        <h3>${p.name}</h3>
        <p class="price">$${p.price}</p>
        <p class="stock">In stock: ${p.stock}</p>
        <div class="actions">
          <a class="btn-outline" href="product-details.html?id=${p.id}">
            View details
          </a>
          <button class="btn-primary" data-add="${p.id}">
            Add to bag
          </button>
        </div>
      </div>
    `;
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = Number(btn.dataset.add);
    addToCart(id);
    alert("Added to bag!");
  });
}

// PRODUCT DETAIL PAGE
function renderProductDetail() {
  const detailSection = document.querySelector("#productDetail");
  if (!detailSection) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const products = getProducts();
  const product = products.find((p) => p.id === id);
  if (!product) {
    detailSection.innerHTML = "<p>Product not found.</p>";
    return;
  }

  detailSection.innerHTML = `
    <div class="section" id="detailWrapper">
      <div class="page-detail" id="detailGrid">
        <img src="${product.image}" alt="${product.name}" class="detail-img" />
        <div class="detail-info">
          <h2>${product.name}</h2>
          <p class="price-lg">$${product.price}</p>
          <p>${product.description}</p>
          <p class="stock">Stock: ${product.stock}</p>
          <button class="btn-primary" id="detailAddBtn">
            Add to bag
          </button>
        </div>
      </div>
    </div>
  `;

  const addBtn = document.getElementById("detailAddBtn");
  addBtn.addEventListener("click", () => {
    addToCart(product.id);
    alert("Added to bag!");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderProductDetail();
});
