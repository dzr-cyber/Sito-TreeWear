/* =========================================================
   TREEWEAR — SIMULAZIONE CHECKOUT, VALIDAZIONE & TEST MODE CARTA
   ========================================================= */
function updateCheckoutPaymentVisibility() {
  const totals = calculateCartTotals();
  const testToggle = document.getElementById("disableCardTestToggle");
  const testOn = !!(testToggle && testToggle.checked);
  const isFree = totals.total === 0;               // ordine a 0 €: nessun pagamento da inserire
  const optional = testOn && !isFree;              // modalità test: carta facoltativa, ordine registrato come pagato con carta

  const cardSection = document.getElementById("creditCardSection");
  cardSection.classList.toggle("hidden", isFree);
  cardSection.classList.toggle("card-optional", optional);
  document.getElementById("cardDisabledNotice").classList.toggle("hidden", !isFree);
  const testNote = document.getElementById("cardTestNote");
  if (testNote) testNote.classList.toggle("hidden", !optional);
  const title = document.getElementById("cardBoxTitle");
  if (title) title.textContent = optional ? "💳 Carta di Credito / Debito (Facoltativa in modalità test)" : "💳 Carta di Credito / Debito (Richiesta)";

  cardSection.querySelectorAll("input").forEach(inp => { inp.required = !(testOn || isFree); });
  cardSection.querySelectorAll("label").forEach(l => {
    l.textContent = l.textContent.replace(/ \*$| \(facoltativo\)$/, "") + (optional ? " (facoltativo)" : " *");
  });
}

function renderCheckoutSummary() {
  const totals = calculateCartTotals();
  const itemsMini = document.getElementById("checkoutItemsMini");
  const totalsBox = document.getElementById("checkoutTotalsSummary");
  const chkPromoInput = document.getElementById("chkPromoInput");

  if (chkPromoInput) chkPromoInput.value = totals.promoCode || "";

  itemsMini.innerHTML = cartItems.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return "";
    return `
      <div class="chk-mini-row">
        <span>${item.quantity}x ${product.name} (${item.size})</span>
        <strong>${formatEuro(product.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");

  totalsBox.innerHTML = `
    <div class="summary-row"><span>Subtotale</span><span>${formatEuro(totals.subtotal)}</span></div>
    ${totals.bundleDiscount > 0 ? `<div class="summary-row discount-row"><span>Sconto Look completo (-15%)</span><span>-${formatEuro(totals.bundleDiscount)}</span></div>` : ""}
    ${totals.discountAmount > 0 ? `<div class="summary-row discount-row"><span>Sconto (${totals.promoCode})</span><span>-${formatEuro(totals.discountAmount)}</span></div>` : ""}
    <div class="summary-row"><span>Spedizione</span><span>${totals.shipping === 0 ? "Gratuita" : formatEuro(totals.shipping)}</span></div>
    <div class="summary-row eco-row"><span>🌱 Riforestazione</span><span>+${totals.treesPlanted} alberi</span></div>
    <div class="summary-row total-row"><span>Totale da pagare</span><span>${formatEuro(totals.total)}</span></div>
  `;

  updateCheckoutPaymentVisibility();
}

function openCheckoutModal() {
  if (cartItems.length === 0) {
    showToast("Aggiungi almeno un capo al carrello prima del checkout!");
    return;
  }

  closeCartDrawer();

  const user = getCurrentUser();
  if (user && !document.getElementById("chkFullName").value) {
    document.getElementById("chkFullName").value = user.username;
  }

  document.getElementById("checkoutFormView").classList.remove("hidden");
  document.getElementById("orderConfirmationView").classList.add("hidden");
  document.getElementById("checkoutError").textContent = "";

  renderCheckoutSummary();
  document.getElementById("checkoutModalBackdrop").classList.remove("hidden");
}

function closeCheckoutModal() {
  document.getElementById("checkoutModalBackdrop").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const backdrop = document.getElementById("checkoutModalBackdrop");

  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
  document.getElementById("closeCheckoutModalBtn").addEventListener("click", closeCheckoutModal);
  document.getElementById("continueShoppingBtn").addEventListener("click", closeCheckoutModal);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeCheckoutModal();
  });

  // Toggle Test Mode Carta di Credito
  document.getElementById("disableCardTestToggle").addEventListener("change", updateCheckoutPaymentVisibility);

  // Applica codice sconto anche direttamente nel checkout
  document.getElementById("chkApplyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("chkPromoInput").value;
    applyPromoCode(code);
    renderCheckoutSummary();
  });

  // Formattazione automatica numero carta (XXXX XXXX XXXX XXXX)
  const cardNumInput = document.getElementById("chkCardNumber");
  cardNumInput.addEventListener("input", (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = digits.replace(/(.{4})/g, "$1 ").trim();

    const badge = document.getElementById("cardBrandBadge");
    if (digits.startsWith("4")) badge.textContent = "VISA";
    else if (digits.startsWith("5")) badge.textContent = "MASTERCARD";
    else badge.textContent = "CARTA";
  });

  // Formattazione scadenza MM/AA
  const expiryInput = document.getElementById("chkCardExpiry");
  expiryInput.addEventListener("input", (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      e.target.value = digits.slice(0, 2) + "/" + digits.slice(2);
    } else {
      e.target.value = digits;
    }
  });

  // Invio e validazione checkout
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = document.getElementById("checkoutError");
    errEl.textContent = "";

    const fullName = document.getElementById("chkFullName").value.trim();
    const email = document.getElementById("chkEmail").value.trim();
    const address = document.getElementById("chkAddress").value.trim();
    const city = document.getElementById("chkCity").value.trim();
    const cap = document.getElementById("chkCap").value.trim();

    if (!fullName || !email || !address || !city || !cap) {
      errEl.textContent = "Compila tutti i campi obbligatori di spedizione.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = "Inserisci un indirizzo email valido.";
      return;
    }

    if (!/^\d{5}$/.test(cap)) {
      errEl.textContent = "Il CAP deve essere composto da 5 cifre numeriche.";
      return;
    }

    const totals = calculateCartTotals();
    const testOn = document.getElementById("disableCardTestToggle").checked;
    const isFree = totals.total === 0;
    const cardOptional = testOn || isFree;
    const cardDigits = document.getElementById("chkCardNumber").value.replace(/\s/g, "");

    if (!cardOptional) {
      const holder = document.getElementById("chkCardHolder").value.trim();
      const expiry = document.getElementById("chkCardExpiry").value.trim();
      const cvv = document.getElementById("chkCardCvv").value.trim();

      if (!holder || cardDigits.length < 13 || !/^\d{2}\/\d{2}$/.test(expiry) || !/^\d{3,4}$/.test(cvv)) {
        errEl.textContent = "Inserisci i dati della carta (oppure attiva la Modalità Test: la carta diventa facoltativa).";
        return;
      }
    }

    // Metodo di pagamento mostrato in ricevuta: in modalità test l'ordine passa come pagato con carta
    const payment = isFree ? "Ordine gratuito (nessun pagamento)"
      : cardDigits.length >= 4 ? `Carta di credito •••• ${cardDigits.slice(-4)}${testOn ? " (modalità test)" : ""}`
      : testOn ? "Carta di credito (modalità test)" : "Carta di credito";

    // Genera ricevuta ordine
    const orderId = "TW-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toLocaleDateString("it-IT");

    recordUserOrder({
      id: orderId,
      date: orderDate,
      itemsCount: totals.totalCount,
      total: totals.total,
      promo: totals.promoCode,
      payment
    });

    // Aggiorna contatore alberi nell'header
    const treesHeader = document.getElementById("headerTreesCount");
    if (treesHeader) {
      const prev = Number(treesHeader.textContent.replace(/\./g, "")) || 1428;
      treesHeader.textContent = (prev + totals.treesPlanted).toLocaleString("it-IT");
    }

    document.getElementById("orderReceiptCard").innerHTML = `
      <div><strong>Codice Ordine:</strong> ${orderId}</div>
      <div><strong>Cliente:</strong> ${fullName} (${email})</div>
      <div><strong>Consegna:</strong> ${address}, ${cap} ${city}</div>
      <div><strong>Codice Promo Applicato:</strong> ${totals.promoCode || "Nessuno"}</div>
      <div><strong>Metodo Pagamento:</strong> ${payment}</div>
      <div><strong>Totale Pagato:</strong> ${formatEuro(totals.total)}</div>
      <div><strong>Impatto Ambientale:</strong> 🌱 +${totals.treesPlanted} alberi piantati a tuo nome</div>
    `;

    clearCart();
    document.getElementById("checkoutFormView").classList.add("hidden");
    document.getElementById("orderConfirmationView").classList.remove("hidden");
  });
});
