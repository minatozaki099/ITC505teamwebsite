// data.js – Apple-style catalog with working Unsplash images

export const defaultProducts = [
  {
    id: 1,
    name: "Aegis Hex Runner",
    price: 129,
    stock: 12,
    image:
      "images/shoe1.jpg",
    description:
      "High-performance running shoes designed with precision engineering and futuristic aesthetics."
  },
  {
    id: 2,
    name: "Nebula Stompers",
    price: 189,
    stock: 6,
    image:
      "images/shoe2.jpg",
    description:
      "Premium comfort sneakers inspired by cosmic design elements for all-day wear."
  },
  {
    id: 3,
    name: "Specter Lo-Top",
    price: 99,
    stock: 25,
    image:
      "images/shoe3.jpg",
    description:
      "Lightweight low-top lifestyle shoes with a stylish modern silhouette."
  },
  {
    id: 4,
    name: "Photon Glide Pro",
    price: 149,
    stock: 9,
    image:
      "images/shoe4.jpg",
    description:
      "Futuristic training shoes engineered for balance, grip, and stability in motion."
  },
  {
    id: 5,
    name: "Voidstep XR",
    price: 175,
    stock: 7,
    image:
      "images/shoe5.jpg",
    description:
      "Sleek athleisure footwear enhanced with comfort foam and dynamic cushioning."
  },
  {
    id: 6,
    name: "Quantum Pulse Max",
    price: 210,
    stock: 5,
    image:
      "images/shoe6.jpg",
    description:
      "High-end performance footwear engineered for athletes seeking superior motion control."
  }
];

const PRODUCTS_KEY = "af_products";

export function seedProducts() {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
  }
}
