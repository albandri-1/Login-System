"use strict";

const USER_KEY = "demoUser";
const SESSION_KEY = "demoLoggedIn";
const HASH_ITERATIONS = 120000;

// Remove credentials stored by the previous insecure demo version.
try {
  localStorage.removeItem("user");
  localStorage.removeItem("loggedIn");
} catch { /* Storage may be unavailable. */ }

function showMessage(element, message, success = false) {
  if (!element) return;
  element.textContent = message;
  element.style.color = success ? "#15803d" : "#dc2626";
}

function togglePassword(id) {
  const field = document.getElementById(id);
  if (!field) return;
  field.type = field.type === "password" ? "text" : "password";
}

function toBase64(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

function fromBase64(value) {
  return Uint8Array.from(atob(value), char => char.charCodeAt(0));
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("SECURE_CONTEXT_REQUIRED");
  }
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: HASH_ITERATIONS, hash: "SHA-256" },
    key,
    256
  );
  return toBase64(bits);
}

function readUser() {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    return user && typeof user.email === "string" && typeof user.passwordHash === "string"
      ? user : null;
  } catch {
    return null;
  }
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    if (name.length < 2) return showMessage(message, "Please enter your full name.");
    if (password.length < 8) return showMessage(message, "Use at least 8 characters for your password.");
    if (password !== confirmPassword) return showMessage(message, "Passwords do not match.");

    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const passwordHash = await hashPassword(password, salt);
      localStorage.setItem(USER_KEY, JSON.stringify({
        name, email, salt: toBase64(salt), passwordHash, iterations: HASH_ITERATIONS
      }));
      showMessage(message, "Account created. You can now log in.", true);
      registerForm.reset();
      window.setTimeout(() => { window.location.href = "index.html"; }, 900);
    } catch (error) {
      showMessage(message, error.message === "SECURE_CONTEXT_REQUIRED"
        ? "Open this demo on HTTPS or localhost to use secure password hashing."
        : "Could not create the account. Please try again.");
    }
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");
    const user = readUser();

    if (!user) return showMessage(message, "No demo account found. Please register first.");
    if (email !== user.email) return showMessage(message, "Incorrect email or password.");

    try {
      const actualHash = await hashPassword(password, fromBase64(user.salt));
      if (actualHash !== user.passwordHash) {
        return showMessage(message, "Incorrect email or password.");
      }
      sessionStorage.setItem(SESSION_KEY, "true");
      sessionStorage.setItem("demoUserName", user.name);
      window.location.href = "home.html";
    } catch {
      showMessage(message, "Login needs HTTPS or localhost with Web Crypto support.");
    }
  });
}

const welcomeMessage = document.getElementById("welcomeMessage");
if (welcomeMessage) {
  if (sessionStorage.getItem(SESSION_KEY) !== "true") {
    window.location.replace("index.html");
  } else {
    welcomeMessage.textContent = `Welcome, ${sessionStorage.getItem("demoUserName") || "there"}!`;
  }
}

function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem("demoUserName");
  window.location.replace("index.html");
}

window.togglePassword = togglePassword;
window.logout = logout;