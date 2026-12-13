/* =========================================================
   TREEWEAR — CARRELLO INTERATTIVO, PERSISTENTE (localStorage) & CODICI SCONTO
   Codici supportati:
   - BENVENUTO10 : 10% di sconto sul primo acquisto
   ========================================================= */
const CART_STORAGE_KEY = "treewear_cart_v1";
const PROMO_STORAGE_KEY = "treewear_promo_v1";
const FREE_SHIPPING_THRESHOLD = 50;
const BUNDLE_RATE = 0.15; // sconto "Completa il look"
const VIP_CODES = ["U0FOVElOSQ==", "Qk9MT0dOQU5J"];
const isVipCode = c => !!c && VIP_CODES.includes(btoa(c));
const BASE_SHIPPING_COST = 4.90;

let cartItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
let activePromoCode = localStorage.getItem(PROMO_STORAGE_KEY) || "";

function formatEuro(amount) {
  return "€" + amount.toFixed(2).replace(".", ",");
}

function saveCartState() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  localStorage.setItem(PROMO_STORAGE_KEY, activePromoCode);
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}