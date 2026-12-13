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