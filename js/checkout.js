/* =========================================================
   TREEWEAR — SIMULAZIONE CHECKOUT, VALIDAZIONE & TEST MODE CARTA
   ========================================================= */
function updateCheckoutPaymentVisibility() {
  const totals = calculateCartTotals();
  const testToggle = document.getElementById("disableCardTestToggle");
  const isCardBypassed = (testToggle && testToggle.checked) || totals.total === 0;

  const cardSection = document.getElementById("creditCardSection");
  const disabledNotice = document.getElementById("cardDisabledNotice");
  const cardInputs = cardSection.querySelectorAll("input");

  cardSection.classList.toggle("hidden", isCardBypassed);
  disabledNotice.classList.toggle("hidden", !isCardBypassed);

  cardInputs.forEach(inp => {
    inp.required = !isCardBypassed;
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