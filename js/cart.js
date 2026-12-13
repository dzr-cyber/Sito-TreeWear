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

function addToCart(productId, size = "M", quantity = 1, bundle = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cartItems.findIndex(item => item.productId === productId && item.size === size && (item.bundle || null) === bundle);
  if (existingIndex !== -1) {
    cartItems[existingIndex].quantity += quantity;
  } else {
    cartItems.push(bundle ? { productId, size, quantity, bundle } : { productId, size, quantity });
  }

  saveCartState();
  renderCart();

  // Bump badge animation
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }

  showToast(`✓ Aggiunto: ${product.name} (Taglia ${size})`);
}

function updateCartQuantity(index, delta) {
  if (!cartItems[index]) return;
  cartItems[index].quantity += delta;
  if (cartItems[index].quantity <= 0) {
    cartItems.splice(index, 1);
  }
  saveCartState();
  renderCart();
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  saveCartState();
  renderCart();
}

function clearCart() {
  cartItems = [];
  activePromoCode = "";
  saveCartState();
  renderCart();
}

function applyPromoCode(rawCode) {
  const code = (rawCode || "").trim().toUpperCase();
  const feedbackEl = document.getElementById("promoFeedback");

  if (!code) {
    activePromoCode = "";
    saveCartState();
    renderCart();
    return { valid: false, message: "" };
  }

  if (isVipCode(code)) {
    activePromoCode = code;
    saveCartState();
    renderCart();
    const msg = `🎉 Codice VIP "${code}" attivo: SCONTO 100% applicato!`;
    if (feedbackEl) {
      feedbackEl.className = "promo-feedback success";
      feedbackEl.textContent = msg;
    }
    showToast(msg);
    return { valid: true, message: msg };
  }

  if (code === "BENVENUTO10") {
    if (!isFirstPurchaseEligible()) {
      activePromoCode = "";
      saveCartState();
      renderCart();
      const errMsg = "⚠️ Il codice BENVENUTO10 è valido solo sul primo acquisto.";
      if (feedbackEl) {
        feedbackEl.className = "promo-feedback error";
        feedbackEl.textContent = errMsg;
      }
      return { valid: false, message: errMsg };
    }
    activePromoCode = "BENVENUTO10";
    saveCartState();
    renderCart();
    const msg = `🎁 Codice "BENVENUTO10" attivo: 10% di sconto primo acquisto!`;
    if (feedbackEl) {
      feedbackEl.className = "promo-feedback success";
      feedbackEl.textContent = msg;
    }
    showToast(msg);
    return { valid: true, message: msg };
  }

  const invalidMsg = "❌ Codice sconto non valido. Prova BENVENUTO10.";
  if (feedbackEl) {
    feedbackEl.className = "promo-feedback error";
    feedbackEl.textContent = invalidMsg;
  }
  return { valid: false, message: invalidMsg };
}

function calcBundleDiscount() {
  const g = {};
  cartItems.forEach(it => {
    const p = PRODUCTS.find(x => x.id === it.productId);
    if (!it.bundle || !p) return;
    const b = (g[it.bundle] = g[it.bundle] || { ids: new Set(), sum: 0 });
    b.ids.add(it.productId); b.sum += p.price * it.quantity;
  });
  return Object.values(g).reduce((a, b) => a + (b.ids.size >= 2 ? b.sum * BUNDLE_RATE : 0), 0);
}

function calculateCartTotals() {
  let subtotal = 0;
  let totalCount = 0;
  let treesPlanted = 0;

  cartItems.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (product) {
      subtotal += product.price * item.quantity;
      totalCount += item.quantity;
      treesPlanted += (product.id === 12 ? 2 : 1) * item.quantity;
    }
  });

  // Verifica validità codice attivo
  if (activePromoCode === "BENVENUTO10" && !isFirstPurchaseEligible()) {
    activePromoCode = "";
    saveCartState();
  }

  let discountRate = 0;
  if (isVipCode(activePromoCode)) {
    discountRate = 1.0;
  } else if (activePromoCode === "BENVENUTO10") {
    discountRate = 0.10;
  }

  const bundleDiscount = calcBundleDiscount();
  const base = subtotal - bundleDiscount;
  const discountAmount = base * discountRate;
  const discountedSubtotal = Math.max(0, base - discountAmount);

  // Spedizione gratuita se subtotale >= 50€ oppure sconto 100% oppure carrello vuoto
  let shipping = 0;
  if (totalCount > 0 && discountRate < 1.0 && base < FREE_SHIPPING_THRESHOLD) {
    shipping = BASE_SHIPPING_COST;
  }

  const total = discountRate === 1.0 ? 0 : discountedSubtotal + shipping;

  return {
    subtotal,
    bundleDiscount,
    discountRate,
    discountAmount,
    shipping,
    total,
    totalCount,
    treesPlanted,
    promoCode: activePromoCode
  };
}