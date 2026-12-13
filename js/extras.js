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

// ---------- scheda prodotto: preferito, Completa il look, recensioni ----------
const PC = { Giacche: "Pantaloni", Felpe: "Pantaloni", Camicie: "Pantaloni", Magliette: "Giacche", Pantaloni: "Giacche", Accessori: "Felpe" };
const okSize = p => p.sizes.find(s => !p.outOfStockSizes.includes(s));
let bdShift = 0;
function bundle(id) {
  const p = PRODUCTS.find(x => x.id === id), box = $("#pdpBundle"), c = PRODUCTS.filter(q => q.category === PC[p.category] && q.id !== id && okSize(q) && isPhoto(q));
  if (!c.length || !okSize(p)) { box.innerHTML = ""; return; }
  const q = c[(id + bdShift) % c.length], sum = p.price + q.price, disc = sum * BUNDLE_RATE;
  const sel = (x, k) => `<select id="${k}" aria-label="Taglia ${esc(x.name)}">${x.sizes.map(s => `<option ${x.outOfStockSizes.includes(s) ? "disabled" : s === okSize(x) ? "selected" : ""}>${s}</option>`).join("")}</select>`;
  box.innerHTML = `<h4>🎁 Completa il look <span class="bd-badge">−15%</span></h4><div class="bd-row"><div class="bd-item"><img src="${p.images[0]}" alt=""><b>${esc(p.name)}</b>${sel(p, "bdA")}</div><span class="bd-plus">+</span><div class="bd-item"><img src="${q.images[0]}" alt=""><b>${esc(q.name)}</b>${sel(q, "bdB")}</div></div>
   <div class="bd-foot"><span><s>${formatEuro(sum)}</s> <strong>${formatEuro(sum - disc)}</strong><small>risparmi ${formatEuro(disc)}</small></span><span><button type="button" class="tw-btn alt" id="bdSwap">↻ Cambia capo</button> <button type="button" class="tw-btn" id="bdAdd">Aggiungi il look</button></span></div>`;
  $("#bdSwap").onclick = () => { bdShift++; bundle(id); };
  $("#bdAdd").onclick = () => { const tag = `L${id}-${q.id}`; addToCart(p.id, $("#bdA").value, 1, tag); addToCart(q.id, $("#bdB").value, 1, tag); closeProductModal(); showToast("🎁 Look aggiunto: −15% sul completo"); openCartDrawer(); };
}
const baseOpen = openProductModal;
openProductModal = id => { baseOpen(id); bdShift = 0; let box = $("#pdpReviews");
  if (!box) { const b = document.createElement("div"); b.id = "pdpBundle"; $("#pdpBuyNowBtn").parentElement.after(b);
    box = document.createElement("div"); box.id = "pdpReviews"; $("#pdpSpecsList").after(box);
    const f = document.createElement("button"); f.id = "pdpFav"; f.className = "tw-btn"; f.style.marginTop = "12px"; $("#pdpSpecsList").before(f); }
  $("#pdpFav").dataset.id = id; $("#pdpFav").onclick = () => toggleFav(id); favUI(); bundle(id); drawReviews(id);
  document.querySelectorAll("#pdpScrollTrack img").forEach(i => { i.decoding = "async"; i.decode && i.decode().catch(() => {}); }); };
function drawReviews(id) {
  const box = $("#pdpReviews"), list = LS(RK, {})[id] || [], me = uname(); let v = 0;
  box.innerHTML = `<h4>Recensioni della community (${list.length})</h4>` + (list.map(r => `<div class="rv"><b>${esc(r.u)}</b> <span style="color:#e0a526">${"★".repeat(r.s)}${"☆".repeat(5 - r.s)}</span><br>${esc(r.t)}</div>`).join("") || "<p>Ancora nessuna recensione: scrivi la prima!</p>")
    + (me ? `<div class="rv-stars">${[1,2,3,4,5].map(n => `<button type="button" data-v="${n}">★</button>`).join("")}</div><textarea id="rvText" placeholder="Com'è il capo? Vestibilità, tessuto…"></textarea><button type="button" class="tw-btn" id="rvSend">Pubblica recensione</button>` : `<p><button type="button" class="tw-btn" id="rvLogin">Accedi per recensire</button></p>`);
  const st = box.querySelectorAll(".rv-stars button");
  st.forEach(b => b.onclick = () => { v = +b.dataset.v; st.forEach(x => x.classList.toggle("on", +x.dataset.v <= v)); });
  if ($("#rvLogin")) $("#rvLogin").onclick = () => $("#openAuthBtn").click();
  if ($("#rvSend")) $("#rvSend").onclick = () => { const t = $("#rvText").value.trim(); if (!v || t.length < 3) return showToast("Scegli le stelle e scrivi un commento");
    const all = LS(RK, {}); (all[id] = all[id] || []).unshift({ u: me, s: v, t }); localStorage.setItem(RK, JSON.stringify(all)); showToast("Grazie per la recensione ★"); drawReviews(id); };
}

// ---------- "Trova la tua taglia" ----------
function sizeFinder() { const m = $("#sizeGuideBackdrop .small-modal"); if (!m) return;
  m.insertAdjacentHTML("beforeend", `<div class="size-finder"><strong>🔎 Trova la tua taglia</strong><br><input id="sfH" type="number" placeholder="Altezza cm"><input id="sfW" type="number" placeholder="Peso kg"><button type="button" class="tw-btn" id="sfGo">Calcola</button><p id="sfOut"></p></div>`);
  $("#sfGo").onclick = () => { const h = +$("#sfH").value, w = +$("#sfW").value; if (h < 140 || h > 210 || w < 40 || w > 160) return $("#sfOut").textContent = "Inserisci altezza (140–210 cm) e peso (40–160 kg).";
    let i = w < 60 ? 0 : w < 72 ? 1 : w < 85 ? 2 : w < 98 ? 3 : 4; if (h > 188) i = Math.min(4, i + 1); if (h < 165) i = Math.max(0, i - 1);
    const S = ["XS", "S", "M", "L", "XL"]; $("#sfOut").innerHTML = `Ti consigliamo la taglia <b>${S[i]}</b> <small>(indicativo; tra due taglie scegli la più grande)</small>`;
    m.querySelectorAll("tbody tr").forEach((r, k) => r.style.background = k === i ? "var(--sage-200)" : ""); }; }
