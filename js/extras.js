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

// ---------- filtri extra: budget (2 maniglie), disponibilità, preferiti ----------
const baseFilter = getFilteredProducts;
getFilteredProducts = () => baseFilter().filter(p => p.price >= X.min && p.price <= X.max
  && (!X.stock || p.sizes.some(s => !p.outOfStockSizes.includes(s))) && (!X.fav || wl().includes(p.id)));
const baseRender = renderCatalog;
renderCatalog = () => { baseRender(); document.querySelectorAll(".card-media").forEach(m => {
  const id = +/\((\d+)\)/.exec(m.getAttribute("onclick"))[1], b = document.createElement("button");
  b.className = "heart" + (wl().includes(id) ? " on" : ""); b.textContent = "♥"; b.setAttribute("aria-label", "Aggiungi ai preferiti");
  b.onclick = e => { e.stopPropagation(); toggleFav(id); }; m.appendChild(b); }); };
let pending = false, rt;
const sched = () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; const g = $("#productsGrid"); g.classList.add("instant"); renderCatalog(); clearTimeout(rt); rt = setTimeout(() => g.classList.remove("instant"), 250); }); };
const rangeUI = () => { const a = $("#priceMin"), b = $("#priceMax"); X.min = +a.value; X.max = +b.value;
  $("#rFill").style.left = (X.min - 20) / 1.3 + "%"; $("#rFill").style.width = (X.max - X.min) / 1.3 + "%"; a.style.zIndex = X.min > 85 ? 4 : 2;
  $("#pv").textContent = X.min === 20 && X.max === 150 ? "Tutti i prezzi" : `${X.min} € – ${X.max} €`;
  document.querySelectorAll("#priceChips button").forEach(c => { const [x, y] = c.dataset.r.split("-").map(Number); c.classList.toggle("on", x === X.min && y === X.max); }); };
const setRange = (lo, hi) => { $("#priceMin").value = lo; $("#priceMax").value = hi; rangeUI(); sched(); };
const baseReset = resetAllFilters;
resetAllFilters = () => { X.stock = X.fav = false; $("#priceMin").value = 20; $("#priceMax").value = 150; rangeUI(); $("#stockOnly").checked = false; $("#favChip").classList.remove("on"); baseReset(); };

function toggleFav(id) {
  if (!uname()) { showToast("Accedi per salvare i preferiti ♥"); $("#openAuthBtn").click(); return; }
  const all = LS(WK, {}), l = wl(), i = l.indexOf(id);
  i < 0 ? l.push(id) : l.splice(i, 1); all[uname()] = l; localStorage.setItem(WK, JSON.stringify(all));
  showToast(i < 0 ? "Aggiunto ai preferiti ♥" : "Rimosso dai preferiti"); renderCatalog(); favUI();
}
function favUI() { const c = $("#favChip"); if (c) c.textContent = `♥ I miei preferiti (${uname() ? wl().length : 0})`; const m = $("#pdpFav"); if (m && m.dataset.id) m.textContent = wl().includes(+m.dataset.id) ? "♥ Nei preferiti" : "♡ Aggiungi ai preferiti"; }

// ---------- galleria: scorrimento fluido (easing a 60fps, niente scatti con lo scroll-snap) ----------
let gAnim = 0;
goToGallerySlide = index => {
  if (!currentModalProduct) return; const tr = $("#pdpScrollTrack"), n = currentModalProduct.images.length;
  currentSlideIndex = (index + n) % n; syncGalleryIndicators(currentSlideIndex);
  const from = tr.scrollLeft, to = tr.clientWidth * currentSlideIndex, d = Math.min(650, 280 + Math.abs(to - from) / 4), t0 = performance.now(), id = ++gAnim;
  tr.style.scrollSnapType = "none";
  const step = now => { if (id !== gAnim) return; const k = Math.min(1, (now - t0) / d); tr.scrollLeft = from + (to - from) * (1 - Math.pow(1 - k, 4)); k < 1 ? requestAnimationFrame(step) : (tr.style.scrollSnapType = ""); };
  requestAnimationFrame(step);
};