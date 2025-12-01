import { getUsers, saveUsers, setCurrentUser } from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = registerForm.username.value.trim();
      const password = registerForm.password.value.trim();

      const users = getUsers();
      if (users.some((u) => u.username === username)) {
        alert("User already exists.");
        return;
      }
      const newUser = { id: Date.now(), username, password };
      users.push(newUser);
      saveUsers(users);
      setCurrentUser(newUser);
      window.location.href = "index.html";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = loginForm.username.value.trim();
      const password = loginForm.password.value.trim();

      const users = getUsers();
      const found = users.find(
        (u) => u.username === username && u.password === password
      );
      if (!found) {
        alert("Invalid username or password.");
        return;
      }
      setCurrentUser(found);
      window.location.href = "index.html";
    });
  }
});
