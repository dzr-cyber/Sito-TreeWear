/* =========================================================
   TREEWEAR — SISTEMA AUTENTICAZIONE & STORICO ORDINI (localStorage)
   ========================================================= */
const AUTH_USERS_KEY = "treewear_users_v1";
const AUTH_SESSION_KEY = "treewear_session_v1";

// Pre-popola un account demo se non presente
function initAuthStorage() {
  let users = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "null");
  if (!users) {
    users = [
      {
        username: "cliente_eco",
        password: "TreeWear26",
        orders: []
      }
    ];
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  }
}

function getAllUsers() {
  initAuthStorage();
  return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
}

function saveAllUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const username = localStorage.getItem(AUTH_SESSION_KEY);
  if (!username) return null;
  const users = getAllUsers();
  return users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
}

function isFirstPurchaseEligible() {
  const user = getCurrentUser();
  if (!user) return true; // Utente ospite o nuovo: primo acquisto idoneo
  return !user.orders || user.orders.length === 0;
}

function recordUserOrder(orderSummary) {
  const user = getCurrentUser();
  if (!user) return;
  const users = getAllUsers();
  const idx = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
  if (idx !== -1) {
    if (!users[idx].orders) users[idx].orders = [];
    users[idx].orders.unshift(orderSummary);
    saveAllUsers(users);
  }
  updateAuthUI();
}