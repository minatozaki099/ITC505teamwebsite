// storage.js – all LocalStorage helpers

const PRODUCTS_KEY = "af_products";
const USERS_KEY = "af_users";
const CURRENT_USER_KEY = "af_currentUser";
const CART_KEY = "af_cart";
const ORDERS_KEY = "af_orders";

export function getProducts() {
  return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || "[]");
}

export function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

// USERS -----------------------------------------------

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
}

export function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// CART -----------------------------------------------

export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ORDERS ---------------------------------------------

export function getOrders() {
  return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
}

export function saveOrders(list) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}
