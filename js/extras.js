/* TreeWear — tema scuro, preferiti, recensioni, filtri budget/disponibilità, Completa il look, galleria fluida, taglie e tutorial guidato.
   Autori: Samuele Santini, Emiliano Bolognani, Mattia Maldotti */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const WK = "treewear_wishlist_v1", RK = "treewear_reviews_v1";
const uname = () => (getCurrentUser() || {}).username;
const wl = () => (LS(WK, {})[uname()] || []);
const esc = t => { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };
const isPhoto = p => /prodotti\//.test(p.images[0]);
const X = { min: 20, max: 150, stock: false, fav: false };
const wait = ms => new Promise(r => setTimeout(r, ms));
const raf = () => new Promise(r => requestAnimationFrame(r));
const raf2 = async () => { await raf(); await raf(); };
const fire = (el, ev = "input") => el.dispatchEvent(new Event(ev, { bubbles: true }));

// ---------- tema chiaro/scuro ----------
const setTheme = t => { document.documentElement.dataset.theme = t; localStorage.setItem("treewear_theme", t); const b = $("#themeBtn"); if (b) b.textContent = t === "dark" ? "☀️" : "🌙"; };
document.documentElement.dataset.theme = localStorage.getItem("treewear_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

// ---------- carrello: spesso acquistati insieme + sconto look ----------
const PAIR = { Giacche: ["Magliette", "Pantaloni"], Felpe: ["Pantaloni", "Accessori"], Camicie: ["Pantaloni", "Giacche"], Magliette: ["Giacche", "Accessori"], Pantaloni: ["Magliette", "Felpe"], Accessori: ["Magliette", "Felpe"] };
function fbt() {
  let box = $("#fbt"); if (!box) { box = document.createElement("div"); box.id = "fbt"; $("#cartFooter").before(box); }
  const inCart = cartItems.map(i => i.productId), want = cartItems.flatMap(i => PAIR[(PRODUCTS.find(p => p.id === i.productId) || {}).category] || []);
  const sug = PRODUCTS.filter(p => !inCart.includes(p.id) && want.includes(p.category)).sort((a, b) => (isPhoto(b) - isPhoto(a)) || want.indexOf(a.category) - want.indexOf(b.category)).slice(0, 2);
  box.hidden = !sug.length;
  box.innerHTML = sug.length ? `<h5>Spesso acquistati insieme</h5><div class="fbt-row">${sug.map(p => { const s = p.sizes.find(x => !p.outOfStockSizes.includes(x)) || p.sizes[0];
    return `<div class="fbt-card"><img src="${p.images[0]}" alt="${esc(p.name)}"><b>${esc(p.name)}</b><span>${formatEuro(p.price)}</span><button type="button" class="tw-btn" data-add="${p.id}" data-s="${s}">+ Aggiungi (${s})</button></div>`; }).join("")}</div>` : "";
  box.querySelectorAll("[data-add]").forEach(b => b.onclick = () => addToCart(+b.dataset.add, b.dataset.s, 1));
}
function bundleCart() {
  const t = calculateCartTotals(), row = $("#cartBundleRow"), act = {};
  if (row) { row.classList.toggle("hidden", !(t.bundleDiscount > 0)); $("#cartBundleAmount").textContent = "-" + formatEuro(t.bundleDiscount); }
  cartItems.forEach(i => { if (i.bundle) (act[i.bundle] = act[i.bundle] || new Set()).add(i.productId); });
  document.querySelectorAll(".cart-item").forEach((el, k) => { const it = cartItems[k];
    if (it && it.bundle && act[it.bundle].size > 1 && !$(".bd-tag", el)) $(".cart-item-size", el).insertAdjacentHTML("afterend", `<div class="bd-tag">🎁 Look completo −15%</div>`); });
}
const baseCart = renderCart;
renderCart = () => { baseCart(); fbt(); bundleCart(); };