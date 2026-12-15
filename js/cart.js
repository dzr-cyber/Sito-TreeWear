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
// Un carrello vuoto non porta con sé codici sconto salvati (altrimenti spedizione/sconto resterebbero "appesi")
if (!cartItems.length) activePromoCode = "";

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
  if (!cartItems.length) activePromoCode = "";
  saveCartState();
  renderCart();
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  if (!cartItems.length) activePromoCode = "";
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
      treesPlanted += item.quantity;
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

function paintTotals(totals) {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("cartSubtotal", formatEuro(totals.subtotal));
  set("cartShipping", totals.totalCount === 0 || totals.shipping === 0 ? (totals.totalCount === 0 ? "—" : "Gratuita") : formatEuro(totals.shipping));
  set("cartTreesReward", `+${totals.treesPlanted} ${totals.treesPlanted === 1 ? "albero piantato" : "alberi piantati"}`);
  set("cartTotal", formatEuro(totals.total));
  const discountRow = document.getElementById("cartDiscountRow");
  if (!discountRow) return;
  if (totals.discountAmount > 0) {
    discountRow.classList.remove("hidden");
    set("cartDiscountLabel", `Sconto (${totals.promoCode} -${Math.round(totals.discountRate * 100)}%)`);
    set("cartDiscountAmount", `-${formatEuro(totals.discountAmount)}`);
  } else {
    discountRow.classList.add("hidden");
  }
}

function renderCart() {
  const totals = calculateCartTotals();

  // Aggiorna badge header
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = totals.totalCount;

  const countLabel = document.getElementById("cartItemsCountLabel");
  if (countLabel) {
    countLabel.textContent = totals.totalCount === 1 ? "1 articolo" : `${totals.totalCount} articoli`;
  }

  // Barra spedizione gratuita
  const meterText = document.getElementById("shippingMeterText");
  const meterFill = document.getElementById("shippingMeterFill");
  if (meterText && meterFill) {
    if ((totals.subtotal - totals.bundleDiscount) >= FREE_SHIPPING_THRESHOLD || totals.discountRate === 1.0) {
      meterText.innerHTML = `🚚 Hai sbloccato la <strong>spedizione gratuita</strong>!`;
      meterFill.style.width = "100%";
    } else {
      const missing = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.bundleDiscount));
      const pct = Math.min(100, ((totals.subtotal - totals.bundleDiscount) / FREE_SHIPPING_THRESHOLD) * 100);
      meterText.innerHTML = `Aggiungi <strong>${formatEuro(missing)}</strong> per la spedizione gratuita!`;
      meterFill.style.width = `${pct}%`;
    }
  }

  // Lista articoli
  const listEl = document.getElementById("cartItemsList");
  const footerEl = document.getElementById("cartFooter");

  if (!listEl) return;

  if (cartItems.length === 0) {
    listEl.innerHTML = `
      <div class="cart-empty-state">
        <div style="font-size:2.4rem;margin-bottom:8px;">🛍️</div>
        <h4>Il tuo carrello è vuoto</h4>
        <p style="font-size:0.86rem;margin-top:4px;">Esplora la collezione TreeWear e scegli capi sostenibili certificati.</p>
      </div>
    `;
    if (footerEl) footerEl.classList.add("hidden");
    paintTotals(totals);
    return;
  }

  if (footerEl) footerEl.classList.remove("hidden");

  listEl.innerHTML = cartItems.map((item, idx) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.images[0]}" alt="${product.name}" class="cart-item-img" />
        <div class="cart-item-details">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-size">Taglia: <strong>${item.size}</strong> &bull; ${product.category}</div>
            </div>
            <button type="button" class="cart-remove-btn" onclick="removeFromCart(${idx})" aria-label="Rimuovi">&times;</button>
          </div>
          <div class="cart-item-bottom">
            <div class="cart-qty-pill">
              <button type="button" onclick="updateCartQuantity(${idx}, -1)">&minus;</button>
              <span>${item.quantity}</span>
              <button type="button" onclick="updateCartQuantity(${idx}, 1)">+</button>
            </div>
            <span class="cart-item-price">${formatEuro(product.price * item.quantity)}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Suggerimento BENVENUTO10 al primo acquisto
  const suggestionBox = document.getElementById("cartPromoSuggestion");
  if (suggestionBox) {
    const showSuggestion = isFirstPurchaseEligible() && activePromoCode !== "BENVENUTO10" && totals.discountRate < 1.0;
    suggestionBox.classList.toggle("hidden", !showSuggestion);
  }

  const promoInput = document.getElementById("promoCodeInput");
  if (promoInput && activePromoCode) {
    promoInput.value = activePromoCode;
  }

  // Totali
  paintTotals(totals);
}

function openCartDrawer() {
  document.getElementById("cartBackdrop").classList.remove("hidden");
  document.getElementById("cartDrawer").classList.add("open");
  renderCart();
}

function closeCartDrawer() {
  document.getElementById("cartBackdrop").classList.add("hidden");
  document.getElementById("cartDrawer").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const val = document.getElementById("promoCodeInput").value;
    applyPromoCode(val);
  });

  document.getElementById("applySuggestedPromoBtn").addEventListener("click", () => {
    document.getElementById("promoCodeInput").value = "BENVENUTO10";
    applyPromoCode("BENVENUTO10");
  });

  // Banner & Hero promo buttons
  const copyBtns = [document.getElementById("copyWelcomeCodeBtn"), document.getElementById("heroPromoBtn")];
  copyBtns.forEach(btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText("BENVENUTO10").catch(() => {});
      }
      applyPromoCode("BENVENUTO10");
      openCartDrawer();
    });
  });
});
