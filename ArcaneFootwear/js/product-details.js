// product-details.js -----------------------------------

import { getProducts } from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const product = getProducts().find(p => p.id === id);
    if (!product) return;

    document.querySelector(".product-img").src = product.image;
    document.querySelector(".p-name").textContent = product.name;
    document.querySelector(".p-price").textContent = "$" + product.price;
    document.querySelector(".p-desc").textContent = product.description;
});
