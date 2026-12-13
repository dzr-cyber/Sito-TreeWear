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

// ---------- Tutorial guidato: spotlight e card che scivolano (FLIP, solo transform/opacity) ----------
const hiddenEl = el => !el || !el.getBoundingClientRect().width;
const closeIf = id => { const b = document.getElementById(id); if (b && !b.closest(".hidden")) b.click(); };
const closeAll = () => { closeProductModal(); closeCartDrawer(); ["closeSizeGuideBtn", "closeCheckoutModalBtn", "closeAuthModalBtn"].forEach(closeIf); };
const needModal = async () => { if ($("#productModalBackdrop").classList.contains("hidden")) { openProductModal(1); await raf2(); await wait(250); } };
const pick = (sel, re) => { const o = [...sel.options].find(o => re.test(o.textContent + o.value)); if (o) sel.value = o.value; };
let theme0 = "light";
const T = [
 { t: "Benvenuto in TreeWear 🌱", x: "Un tour completo del sito: proveremo insieme ogni funzione, dal catalogo al checkout. Usa i pulsanti oppure le frecce ← → della tastiera. Sito realizzato da Samuele Santini, Emiliano Bolognani e Mattia Maldotti.", a: () => { closeAll(); resetAllFilters(); window.scrollTo(0, 0); } },
 { s: "#siteHeader", t: "Header", x: "Il logo (si cambia in img/logo.png), il menu delle sezioni, il contatore degli alberi piantati, l'account e il carrello." },
 { s: "#themeBtn", t: "Tema chiaro e scuro", x: "Un tocco e il sito passa alla modalità scura: la scelta viene ricordata alla prossima visita.", a: () => setTheme("dark") },
 { s: ".category-tabs", t: "Sezioni", x: "Magliette, Camicie, Felpe, Giacche, Pantaloni, Accessori. Proviamo le Giacche.", a: () => { setTheme(theme0); setCategoryFilter("Giacche"); } },
 { s: "#searchInput", t: "Ricerca in tempo reale", x: "Scriviamo «canapa»: la griglia si aggiorna mentre digiti.", a: async () => { setCategoryFilter("Tutte"); const i = $("#searchInput"); i.value = ""; for (const c of "canapa") { i.value += c; await wait(70); } fire(i); } },
 { s: ".filters-bar", t: "Genere, taglia e ordinamento", x: "Filtra per Uomo, Donna o Unisex, scegli la tua taglia e ordina per prezzo o novità. Qui selezioniamo Unisex, taglia M e prezzo crescente.", a: async () => { const s = $("#searchInput"); s.value = ""; fire(s); const g = $("#genderFilter"), z = $("#sizeFilter"), o = $("#sortSelect"); pick(g, /unisex/i); fire(g, "change"); await wait(350); pick(z, /^\s*M\s*$/); fire(z, "change"); await wait(350); pick(o, /crescente|prezzo/i); fire(o, "change"); } },
 { s: ".rng-box", t: "Budget a due maniglie", x: "Trascina le due maniglie per impostare prezzo minimo e massimo: la griglia si aggiorna in tempo reale.", a: async () => { resetAllFilters(); for (let k = 0; k <= 12; k++) { $("#priceMin").value = 20 + k * 2; $("#priceMax").value = 150 - k * 3; rangeUI(); await wait(35); } setRange(44, 114); } },
 { s: "#priceChips", t: "Scorciatoie di budget", x: "Con un tocco scegli «Fino a 50 €», «50 – 100 €» oppure «Oltre 100 €».", a: () => $('#priceChips [data-r="20-50"]').click() },
 { s: ".sw", t: "Solo disponibili", x: "L'interruttore nasconde i capi senza taglie disponibili.", a: () => { resetAllFilters(); const c = $("#stockOnly"); c.checked = true; fire(c, "change"); } },
 { s: "#productsGrid .product-card", t: "Card prodotto e preferiti ♥", x: "Ogni card mostra badge eco, valutazione e taglie. Il cuoricino salva il capo nei preferiti (serve l'account).", a: () => resetAllFilters() },
 { s: "#pdpScrollTrack", t: "Scheda prodotto", x: "Cliccando un capo si apre la scheda come su Amazon: galleria scrollabile, descrizione, prezzo e disponibilità.", a: async () => { await needModal(); goToGallerySlide(1); } },
 { s: "#pdpThumbs", t: "Foto e miniature", x: "Scorri con le frecce, il trackpad, il dito oppure cliccando le miniature.", a: async () => { await needModal(); goToGallerySlide(2); } },
 { s: "#pdpSizeGrid", t: "Scelta della taglia", x: "Le taglie esaurite sono barrate. Scegliamo la prima disponibile.", a: async () => { await needModal(); goToGallerySlide(0); const b = $("#pdpSizeGrid button:not([disabled])"); b && b.click(); } },
 { s: ".size-finder", t: "Trova la tua taglia", x: "Nella guida taglie inserisci altezza e peso: il sito consiglia da solo XS, S, M, L o XL.", a: async () => { await needModal(); if ($("#sizeGuideBackdrop").classList.contains("hidden")) { $("#openSizeGuideBtn").click(); await raf2(); await wait(250); } const h = $("#sfH"), w = $("#sfW"); h.value = w.value = ""; for (const c of "178") { h.value += c; await wait(80); } for (const c of "72") { w.value += c; await wait(80); } $("#sfGo").click(); } },
 { s: "#pdpEcoPassport", t: "Passaporto di sostenibilità", x: "Materiali, acqua risparmiata e CO₂ evitata per ogni capo.", a: async () => { closeIf("closeSizeGuideBtn"); await needModal(); await wait(250); } },
 { s: "#pdpBundle", t: "Completa il look 🎁", x: "Abbina un secondo capo con −15% sulla coppia: scegli le taglie, cambia l'abbinamento con «Cambia capo» e aggiungi tutto con un clic.", a: async () => { closeIf("closeSizeGuideBtn"); await needModal(); } },
 { s: "#pdpReviews", t: "Recensioni", x: "Chi ha un account lascia da 1 a 5 stelle e un commento: restano salvati nel browser.", a: async () => { closeIf("closeSizeGuideBtn"); await needModal(); } },
 { s: "#cartDrawer", t: "Carrello persistente", x: "Aggiungiamo un look completo: il carrello si apre con il pannello laterale e resta salvato anche ricaricando la pagina.", a: () => { closeAll(); cartItems = []; activePromoCode = ""; addToCart(1, "M", 1, "LT"); addToCart(30, "M", 1, "LT"); openCartDrawer(); } },
 { s: "#shippingMeterText", t: "Spedizione gratuita", x: "La barra mostra quanto manca ai 50 € per spedire gratis.", a: () => openCartDrawer() },
 { s: ".cart-item", t: "Quantità e look", x: "Aumenta, diminuisci o rimuovi gli articoli. I capi del look mostrano l'etichetta dello sconto.", a: () => { openCartDrawer(); if (cartItems[0] && cartItems[0].quantity < 2) updateCartQuantity(0, 1); } },
 { s: "#fbt", t: "Spesso acquistati insieme", x: "In base ai capi scelti il carrello suggerisce abbinamenti da aggiungere con un tocco.", a: () => openCartDrawer() },
 { s: "#promoCodeInput", t: "Codice sconto", x: "Al primo acquisto il sito suggerisce BENVENUTO10 (−10%): qui lo applichiamo.", a: () => { openCartDrawer(); applyPromoCode("BENVENUTO10"); } },
 { s: "#cartFooter", t: "Riepilogo ordine", x: "Subtotale, sconto look, sconto codice, spedizione, alberi piantati e totale finale, calcolati in automatico.", a: () => openCartDrawer() },
 { s: "#checkoutForm", t: "Checkout", x: "Form con validazione dei campi: email, indirizzo, CAP e metodo di pagamento. A fine ordine compare la conferma e il carrello si svuota.", a: async () => { closeCartDrawer(); $("#proceedCheckoutBtn").click(); await raf2(); await wait(250); } },
 { s: ".test-mode-box", t: "Carta di credito", x: "La carta è obbligatoria; durante i test si può disattivare con questo interruttore.", a: async () => { if ($("#checkoutModalBackdrop").classList.contains("hidden")) { $("#proceedCheckoutBtn").click(); await raf2(); await wait(250); } } },
 { s: "#openAuthBtn", t: "Account", x: "Login e registrazione con nome utente e password. Da loggato salvi i preferiti, scrivi recensioni e il sito riconosce il primo acquisto.", a: () => closeAll() },
 { t: "Buono shopping! 🌳", x: "Ogni capo pianta un albero. Sito creato da Samuele Santini, Emiliano Bolognani e Mattia Maldotti." }
];
async function tour() {
  if ($("#tw-tip")) return;
  const root = document.documentElement, snap = { cart: JSON.stringify(cartItems), promo: activePromoCode, theme: root.dataset.theme }; theme0 = snap.theme;
  const shield = Object.assign(document.createElement("div"), { id: "tw-shield" }), spot = Object.assign(document.createElement("div"), { id: "tw-spot" }), tip = Object.assign(document.createElement("div"), { id: "tw-tip" });
  tip.innerHTML = '<div id="tw-in" class="out"></div>'; tip.style.visibility = "hidden"; document.body.append(shield, spot, tip); root.classList.add("tw-touring");
  const inn = $("#tw-in"), EASE = "cubic-bezier(.22,1,.36,1)"; let i = 0, closed = false, busy = false, last = null, first = true;
  const settle = async el => { let prev = "", n = 0; const t0 = performance.now(); while (performance.now() - t0 < 1100) { await raf(); const r = el.getBoundingClientRect(), k = [r.left, r.top, r.width, r.height].map(Math.round).join(); if (k === prev) { if (++n >= 3) break; } else { n = 0; prev = k; } } };
  const end = () => { if (closed) return; closed = true; removeEventListener("keydown", kd, true); spot.remove(); tip.remove(); shield.remove(); closeAll(); setTheme(snap.theme);
    cartItems = JSON.parse(snap.cart); activePromoCode = snap.promo; saveCartState(); renderCart(); resetAllFilters(); root.classList.remove("tw-touring"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const show = async n => { if (busy || closed) return; busy = true; i = n; const st = T[i]; inn.classList.add("out");
    try { if (st.a) await st.a(); } catch (e) { console.warn("tutorial:", e); }
    await raf2(); if (closed) return;
    let el = st.s && $(st.s); if (hiddenEl(el)) el = null;
    if (el) { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .1 || r.bottom > innerHeight * .9) el.scrollIntoView({ block: "center", behavior: "smooth" }); await settle(el); }
    if (closed) return;
    const o = tip.getBoundingClientRect(), oh = tip.offsetHeight;
    inn.innerHTML = `<div id="tw-bar"><i style="width:${(i + 1) / T.length * 100}%"></i></div><div id="tw-step">Passo ${i + 1} di ${T.length}</div><h4>${st.t}</h4><p>${st.x}</p><div class="row"><button class="tw-btn ghost" id="twSkip">Salta</button><span>${i ? '<button class="tw-btn ghost" id="twPrev">‹ Indietro</button> ' : ""}<button class="tw-btn" id="twNext">${i === T.length - 1 ? "Fine" : "Avanti ›"}</button></span></div>`;
    const W = innerWidth, H = innerHeight, tw = Math.min(390, W - 24); tip.style.width = tw + "px"; const th = tip.offsetHeight, r = el ? el.getBoundingClientRect() : null; let L, Tp;
    if (r) { Tp = r.bottom + 20 + th < H ? r.bottom + 20 : r.top - th - 20 > 0 ? r.top - th - 20 : H - th - 16; L = Math.max(12, Math.min(r.left, W - tw - 12));
      if (Tp < r.bottom && Tp + th > r.top) { const side = r.right + 20 + tw < W ? r.right + 20 : r.left - 20 - tw > 0 ? r.left - 20 - tw : null; if (side !== null) { L = side; Tp = Math.max(12, Math.min(r.top, H - th - 12)); } } } else { Tp = Math.max(12, H / 2 - th / 2); L = (W - tw) / 2; }
    tip.style.left = L + "px"; tip.style.top = Tp + "px";
    if (first) { tip.style.visibility = ""; tip.animate([{ opacity: 0, transform: "translateY(14px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: EASE }); first = false; }
    else tip.animate([{ transform: `translate(${o.left - L}px,${o.top - Tp}px)`, height: oh + "px" }, { transform: "none", height: th + "px" }], { duration: 620, easing: EASE });
    if (r) { const nw = { l: r.left - 8, t: r.top - 8, w: r.width + 16, h: r.height + 16 }; Object.assign(spot.style, { left: nw.l + "px", top: nw.t + "px", width: nw.w + "px", height: nw.h + "px", opacity: 1 });
      if (last) spot.animate([{ transform: `translate(${last.l - nw.l}px,${last.t - nw.t}px) scale(${last.w / nw.w},${last.h / nw.h})` }, { transform: "none" }], { duration: 620, easing: EASE }); last = nw; }
    else { spot.style.opacity = 0; last = null; }
    inn.classList.remove("out"); busy = false;
    $("#twNext").onclick = () => i === T.length - 1 ? end() : show(i + 1); $("#twSkip").onclick = end; if ($("#twPrev")) $("#twPrev").onclick = () => show(i - 1); };
  const kd = e => { if (e.key === "Escape") end(); else if (e.key === "ArrowRight") { e.preventDefault(); i < T.length - 1 ? show(i + 1) : end(); } else if (e.key === "ArrowLeft" && i) { e.preventDefault(); show(i - 1); } };
  addEventListener("keydown", kd, true); show(0);
}

document.addEventListener("DOMContentLoaded", () => {
  $(".filters-bar").insertAdjacentHTML("afterend", `<div class="extra-filters"><div class="rng-box"><div class="rng-head"><span>Budget</span><b id="pv">Tutti i prezzi</b></div><div class="rng"><div class="rng-track"></div><div class="rng-fill" id="rFill"></div><input type="range" id="priceMin" min="20" max="150" step="1" value="20" aria-label="Prezzo minimo"><input type="range" id="priceMax" min="20" max="150" step="1" value="150" aria-label="Prezzo massimo"></div></div>
   <div class="chips" id="priceChips"><button type="button" data-r="20-50">Fino a 50 €</button><button type="button" data-r="50-100">50 – 100 €</button><button type="button" data-r="100-150">Oltre 100 €</button></div>
   <label class="sw"><input type="checkbox" id="stockOnly"><span></span>Solo disponibili</label><button type="button" class="fav-chip" id="favChip"></button></div>`);
  $("#priceMin").oninput = e => { if (+e.target.value > +$("#priceMax").value) e.target.value = $("#priceMax").value; rangeUI(); sched(); };
  $("#priceMax").oninput = e => { if (+e.target.value < +$("#priceMin").value) e.target.value = $("#priceMin").value; rangeUI(); sched(); };
  document.querySelectorAll("#priceChips button").forEach(c => c.onclick = () => { const [x, y] = c.dataset.r.split("-").map(Number); c.classList.contains("on") ? setRange(20, 150) : setRange(x, y); });
  $("#stockOnly").onchange = e => { X.stock = e.target.checked; sched(); };
  $("#favChip").onclick = e => { if (!uname()) { showToast("Accedi per vedere i preferiti"); return $("#openAuthBtn").click(); } X.fav = !X.fav; e.target.classList.toggle("on", X.fav); sched(); };
  const b = Object.assign(document.createElement("button"), { className: "tw-btn", id: "tutorialBtn", textContent: "▶ Tutorial" }); b.onclick = tour;
  const tb = Object.assign(document.createElement("button"), { id: "themeBtn", title: "Tema chiaro/scuro" }); tb.setAttribute("aria-label", "Cambia tema"); tb.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $(".header-actions").prepend(b, tb); setTheme(document.documentElement.dataset.theme); sizeFinder(); favUI(); renderCatalog(); renderCart();
  document.addEventListener("click", () => setTimeout(favUI, 300));
  document.addEventListener("keydown", e => { if (!$("#tw-tip") && !$("#productModalBackdrop").classList.contains("hidden") && /^Arrow(Left|Right)$/.test(e.key) && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) goToGallerySlide(currentSlideIndex + (e.key === "ArrowRight" ? 1 : -1)); });
});
})();