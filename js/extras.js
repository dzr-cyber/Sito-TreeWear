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
const PMIN = 5, PMAX = 150;
const X = { min: PMIN, max: PMAX, stock: false, fav: false };
const wait = ms => new Promise(r => setTimeout(r, ms));
const raf = () => new Promise(r => requestAnimationFrame(r));
const raf2 = async () => { await raf(); await raf(); };
const fire = (el, ev = "input") => el.dispatchEvent(new Event(ev, { bubbles: true }));

// ---------- tema chiaro/scuro ----------
const setTheme = t => { document.documentElement.dataset.theme = t; localStorage.setItem("treewear_theme", t); const b = $("#themeBtn"); if (b) b.textContent = t === "dark" ? "☀️" : "🌙"; };
document.documentElement.dataset.theme = localStorage.getItem("treewear_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

// ---------- carrello: spesso acquistati insieme + sconto look ----------
const PAIR = { Giacche: ["Magliette", "Pantaloni"], Felpe: ["Pantaloni", "Magliette"], Camicie: ["Pantaloni", "Giacche"], Magliette: ["Giacche", "Pantaloni"], Pantaloni: ["Magliette", "Felpe"] };
function fbt() {
  let box = $("#fbt"); if (!box) { box = document.createElement("div"); box.id = "fbt"; $("#cartFooter").before(box); }
  const inCart = cartItems.map(i => i.productId), want = cartItems.flatMap(i => PAIR[(PRODUCTS.find(p => p.id === i.productId) || {}).category] || []);
  const sug = PRODUCTS.filter(p => !inCart.includes(p.id) && want.includes(p.category)).sort((a, b) => (isPhoto(b) - isPhoto(a)) || want.indexOf(a.category) - want.indexOf(b.category)).slice(0, 2);
  box.hidden = !sug.length;
  box.innerHTML = sug.length ? `<h5>Spesso acquistati insieme</h5><div class="fbt-row">${sug.map(p => { const s = preferredSize(p) || p.sizes.find(x => !p.outOfStockSizes.includes(x)) || p.sizes[0];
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
  $("#rFill").style.left = (X.min - PMIN) / (PMAX - PMIN) * 100 + "%"; $("#rFill").style.width = (X.max - X.min) / (PMAX - PMIN) * 100 + "%"; a.style.zIndex = X.min > 85 ? 4 : 2;
  $("#pv").textContent = X.min === PMIN && X.max === PMAX ? "Tutti i prezzi" : `${X.min} € – ${X.max} €`;
  document.querySelectorAll("#priceChips button").forEach(c => { const [x, y] = c.dataset.r.split("-").map(Number); c.classList.toggle("on", x === X.min && y === X.max); }); };
const setRange = (lo, hi) => { $("#priceMin").value = lo; $("#priceMax").value = hi; rangeUI(); sched(); };
const baseReset = resetAllFilters;
resetAllFilters = () => { X.stock = X.fav = false; $("#priceMin").value = PMIN; $("#priceMax").value = PMAX; rangeUI(); $("#stockOnly").checked = false; $("#favChip").classList.remove("on"); baseReset(); };

function toggleFav(id) {
  if (!uname()) { showToast("Accedi per salvare i preferiti ♥"); $("#openAuthBtn").click(); return; }
  const all = LS(WK, {}), l = wl(), i = l.indexOf(id);
  i < 0 ? l.push(id) : l.splice(i, 1); all[uname()] = l; localStorage.setItem(WK, JSON.stringify(all));
  showToast(i < 0 ? "Aggiunto ai preferiti ♥" : "Rimosso dai preferiti"); renderCatalog(); favUI();
}
function favUI() { const c = $("#favChip"); if (c) c.textContent = `♥ I miei preferiti (${uname() ? wl().length : 0})`; const m = $("#pdpFav"); if (m && m.dataset.id) m.textContent = wl().includes(+m.dataset.id) ? "♥ Nei preferiti" : "♡ Aggiungi ai preferiti"; }

// ---------- zoom foto (stile Amazon): clic per ingrandire, muovi il mouse (o il dito) per spostarti ----------
let zImg = null, zRaf = 0;
const zOrigin = (cx, cy) => { if (!zImg) return; const r = zImg.parentElement.getBoundingClientRect(), zx = Math.max(0, Math.min(100, (cx - r.left) / r.width * 100)), zy = Math.max(0, Math.min(100, (cy - r.top) / r.height * 100));
  cancelAnimationFrame(zRaf); zRaf = requestAnimationFrame(() => { if (zImg) zImg.style.transformOrigin = `${zx}% ${zy}%`; }); };
const zoomOut = () => { if (!zImg) return; const i = zImg; zImg = null; i.classList.remove("zoomed"); i.parentElement.classList.remove("zm"); setTimeout(() => { if (!i.classList.contains("zoomed")) i.style.transformOrigin = ""; }, 400); };
const zoomIn = (img, cx, cy) => { zoomOut(); zImg = img; const r = img.parentElement.getBoundingClientRect();
  img.style.transformOrigin = `${(cx - r.left) / r.width * 100}% ${(cy - r.top) / r.height * 100}%`; img.parentElement.classList.add("zm"); img.classList.add("zoomed"); };

// ---------- galleria: scorrimento fluido (easing a 60fps, niente scatti con lo scroll-snap) ----------
let gAnim = 0;
goToGallerySlide = index => {
  if (!currentModalProduct) return; zoomOut(); const tr = $("#pdpScrollTrack"), n = currentModalProduct.images.length;
  currentSlideIndex = (index + n) % n; syncGalleryIndicators(currentSlideIndex);
  const from = tr.scrollLeft, to = tr.clientWidth * currentSlideIndex, d = Math.min(650, 280 + Math.abs(to - from) / 4), t0 = performance.now(), id = ++gAnim;
  tr.style.scrollSnapType = "none";
  const step = now => { if (id !== gAnim) return; const k = Math.min(1, (now - t0) / d); tr.scrollLeft = from + (to - from) * (1 - Math.pow(1 - k, 4)); k < 1 ? requestAnimationFrame(step) : (tr.style.scrollSnapType = ""); };
  requestAnimationFrame(step);
};

// ---------- scheda prodotto: preferito, Completa il look, recensioni ----------
const PC = { Giacche: "Pantaloni", Felpe: "Pantaloni", Camicie: "Pantaloni", Magliette: "Giacche", Pantaloni: "Giacche" };
const okSize = p => p.sizes.find(s => !p.outOfStockSizes.includes(s));
let bdShift = 0;
function bundle(id) {
  const p = PRODUCTS.find(x => x.id === id), box = $("#pdpBundle"), c = PRODUCTS.filter(q => q.category === PC[p.category] && q.id !== id && okSize(q) && isPhoto(q));
  if (!c.length || !okSize(p)) { box.innerHTML = ""; return; }
  const q = c[(id + bdShift) % c.length], sum = p.price + q.price, disc = sum * BUNDLE_RATE;
  const sel = (x, k) => `<select id="${k}" aria-label="Taglia ${esc(x.name)}">${x.sizes.map(s => `<option ${x.outOfStockSizes.includes(s) ? "disabled" : s === (preferredSize(x) || okSize(x)) ? "selected" : ""}>${s}</option>`).join("")}</select>`;
  box.innerHTML = `<h4>🎁 Completa il look <span class="bd-badge">−15%</span></h4><div class="bd-row"><div class="bd-item"><img src="${p.images[0]}" alt=""><b>${esc(p.name)}</b>${sel(p, "bdA")}</div><span class="bd-plus">+</span><div class="bd-item"><img src="${q.images[0]}" alt=""><b>${esc(q.name)}</b>${sel(q, "bdB")}</div></div>
   <div class="bd-foot"><span><s>${formatEuro(sum)}</s> <strong>${formatEuro(sum - disc)}</strong><small>risparmi ${formatEuro(disc)}</small></span><span><button type="button" class="tw-btn alt" id="bdSwap">↻ Cambia capo</button> <button type="button" class="tw-btn" id="bdAdd">Aggiungi il look</button></span></div>`;
  $("#bdSwap").onclick = () => { bdShift++; bundle(id); };
  $("#bdAdd").onclick = () => { const tag = `L${id}-${q.id}`; addToCart(p.id, $("#bdA").value, 1, tag); addToCart(q.id, $("#bdB").value, 1, tag); closeProductModal(); showToast("🎁 Look aggiunto: −15% sul completo"); openCartDrawer(); };
}
const baseOpen = openProductModal;
const baseClose = closeProductModal;
// Il browser ricorda lo scorrimento di un elemento nascosto: lo azzeriamo a modale visibile, sia in chiusura sia in apertura
const resetGallery = () => { const tr = $("#pdpScrollTrack"); if (!tr) return; gAnim++; tr.style.scrollSnapType = "none"; tr.scrollLeft = 0; tr.style.scrollSnapType = ""; };
closeProductModal = () => { zoomOut(); resetGallery(); baseClose(); };
openProductModal = id => { zoomOut(); baseOpen(id); resetGallery(); bdShift = 0; let box = $("#pdpReviews");
  if (!box) { const b = document.createElement("div"); b.id = "pdpBundle"; $("#pdpBuyNowBtn").parentElement.after(b);
    box = document.createElement("div"); box.id = "pdpReviews"; $("#pdpSpecsList").after(box);
    const f = document.createElement("button"); f.id = "pdpFav"; f.className = "tw-btn"; f.style.marginTop = "12px"; $("#pdpSpecsList").before(f); }
  $("#pdpFav").dataset.id = id; $("#pdpFav").onclick = () => toggleFav(id); favUI(); bundle(id); drawReviews(id); sizeHint(id);
  document.querySelectorAll("#pdpScrollTrack img").forEach(i => { i.decoding = "async"; i.decode && i.decode().catch(() => {}); }); };
const R_NAMES = ["Giulia B.", "Marco T.", "Sara L.", "Luca F.", "Elena R.", "Matteo C.", "Chiara M.", "Andrea P.", "Francesca D.", "Davide S.", "Martina G.", "Paolo V."];
const R_TEXT = ["Tessuto davvero piacevole e vestibilità precisa: è esattamente come nelle foto.", "Lo uso ogni giorno: dopo diversi lavaggi sembra ancora nuovo.", "Packaging riciclato e spedizione rapida. Qualità superiore al prezzo.", "Taglia corretta, ho preso la mia solita. Cuciture ben fatte.", "Mi piace che sia sostenibile senza rinunciare allo stile. Lo ricomprerei.", "Il colore è identico alle foto e il materiale è morbidissimo.", "Un po' più strutturato di quanto pensassi, ma proprio per questo dura. Consigliato.", "Ottimo per la mezza stagione, lo abbino a tutto.", "Il certificato dell'albero piantato è un bel gesto in più.", "Consegna in 2 giorni, tutto perfetto. Il tessuto respira bene."];
// Recensioni "di esempio" stabili per ogni prodotto: coerenti col voto medio e col numero mostrato nella card
function seedReviews(p) {
  let x = p.id * 7919 + 13; const rnd = () => (x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const stars = p.rating >= 4.8 ? [5, 5, 5, 4] : p.rating >= 4.6 ? [5, 5, 4, 5] : [5, 4, 5, 4], names = [...R_NAMES].sort(() => rnd() - .5), texts = [...R_TEXT].sort(() => rnd() - .5);
  return stars.map((s, k) => ({ u: names[k], s, t: texts[k], d: `${1 + Math.floor(rnd() * 27)} ${["nov", "ott", "set", "dic"][Math.floor(rnd() * 4)]} 2026` }));
}
function drawReviews(id) {
  const p = PRODUCTS.find(x => x.id === id), box = $("#pdpReviews"), mine = LS(RK, {})[id] || [], seeds = seedReviews(p), me = uname(); let v = 0;
  const total = p.reviews + mine.length, avg = ((p.rating * p.reviews + mine.reduce((a, r) => a + r.s, 0)) / total).toFixed(1), stars = n => "★".repeat(n) + "☆".repeat(5 - n);
  const item = (r, own) => `<div class="rv ${own ? "rv-me" : ""}"><b>${esc(r.u)}</b>${own ? " (tu)" : ""} <span class="rv-star">${stars(r.s)}</span><span class="rv-ver">${own ? "" : "✓ Acquisto verificato"}</span>${r.d ? ` <small>· ${r.d}</small>` : ""}<br>${esc(r.t)}</div>`;
  box.innerHTML = `<h4>Recensioni verificate (${total})</h4><div class="rv-sum"><b>${avg}</b><span class="rv-star">${stars(Math.round(+avg))}</span><span>su ${total} valutazioni</span></div>`
    + mine.map(r => item(r, true)).join("") + seeds.map(r => item(r, false)).join("") + `<p><small>Mostriamo ${mine.length + seeds.length} delle ${total} recensioni, le più utili.</small></p>`
    + (me ? `<div class="rv-stars">${[1,2,3,4,5].map(n => `<button type="button" data-v="${n}">★</button>`).join("")}</div><textarea id="rvText" placeholder="Com'è il capo? Vestibilità, tessuto…"></textarea><button type="button" class="tw-btn" id="rvSend">Pubblica recensione</button>` : `<p><button type="button" class="tw-btn" id="rvLogin">Accedi per recensire</button></p>`);
  const pt = $("#pdpRatingText"); if (pt) pt.textContent = `${avg} (${total} recensioni verificate)`;
  const st = box.querySelectorAll(".rv-stars button");
  st.forEach(b => b.onclick = () => { v = +b.dataset.v; st.forEach(x => x.classList.toggle("on", +x.dataset.v <= v)); });
  if ($("#rvLogin")) $("#rvLogin").onclick = () => $("#openAuthBtn").click();
  if ($("#rvSend")) $("#rvSend").onclick = () => { const t = $("#rvText").value.trim(); if (!v || t.length < 3) return showToast("Scegli le stelle e scrivi un commento");
    const all = LS(RK, {}); (all[id] = all[id] || []).unshift({ u: me, s: v, t }); localStorage.setItem(RK, JSON.stringify(all)); showToast("Grazie per la recensione ★"); drawReviews(id); };
}

// ---------- "Trova la tua taglia" ----------
function sizeFinder() { const m = $("#sizeGuideBackdrop .small-modal"); if (!m) return;
  m.insertAdjacentHTML("beforeend", `<div class="size-finder"><div class="sf-title">🔎 Trova la tua taglia</div><p class="sf-sub">Inserisci altezza e peso: ti diciamo quale taglia scegliere.</p>
    <div class="sf-row"><label>Altezza<span class="sf-in"><input id="sfH" type="number" inputmode="numeric" placeholder="178"><em>cm</em></span></label><label>Peso<span class="sf-in"><input id="sfW" type="number" inputmode="numeric" placeholder="72"><em>kg</em></span></label></div>
    <button type="button" class="tw-btn sf-go" id="sfGo">Calcola la mia taglia</button><div id="sfOut" aria-live="polite"></div></div>`);
  $("#sfGo").onclick = () => { const h = +$("#sfH").value, w = +$("#sfW").value; if (h < 140 || h > 210 || w < 40 || w > 160) return $("#sfOut").innerHTML = `<p class="sf-err">Inserisci un'altezza tra 140 e 210 cm e un peso tra 40 e 160 kg.</p>`;
    const sz = recommendSize(h, w), S = ["XS", "S", "M", "L", "XL"];
    $("#sfOut").innerHTML = `<div class="sf-result"><div class="sf-badge">${sz}</div><div class="sf-text"><strong>Ti consigliamo la taglia ${sz}</strong><span>È un consiglio indicativo: se sei tra due taglie, scegli la più grande.</span></div></div><button type="button" class="tw-btn alt sf-save" id="sfSave">Usa come mia taglia</button>`;
    $("#sfSave").onclick = () => { updateProfile({ size: sz }); renderPrefChips(getCurrentUser()); showToast(`Taglia ${sz} salvata: sarà preselezionata sui capi ✓`); profileChanged(false); };
    m.querySelectorAll("tbody tr").forEach((r, k) => r.style.background = k === S.indexOf(sz) ? "var(--sage-200)" : ""); }; }
function sizeHint(id) {
  const p = PRODUCTS.find(x => x.id === id), g = $("#pdpSizeGrid"); let h = $("#pdpSizeHint"); if (!h) { h = document.createElement("div"); h.id = "pdpSizeHint"; h.className = "size-hint"; g.after(h); }
  const m = getMySize(); h.textContent = !m ? "" : preferredSize(p) ? `★ Abbiamo selezionato la tua taglia salvata (${m})` : p.sizes.includes(m) ? `La tua taglia ${m} è esaurita per questo capo` : `La tua taglia ${m} non è prevista per questo capo`;
}

// ---------- Tutorial guidato: cursore virtuale, clic e digitazione lettera per lettera (solo transform/opacity: niente lag) ----------
const ABORT = Symbol("abort");
const hiddenEl = el => !el || !el.getBoundingClientRect().width;
const closeIf = id => { const b = document.getElementById(id); if (b && !b.closest(".hidden")) b.click(); };
const closeAll = () => { zoomOut(); closeProductModal(); closeCartDrawer(); ["closeSizeGuideBtn", "closeCheckoutModalBtn", "closeAuthModalBtn"].forEach(closeIf); };
const pick = (sel, re) => { const o = [...sel.options].find(o => re.test(o.value.trim()) || re.test(o.textContent.trim())); if (o) sel.value = o.value; };
const needModal = async () => { zoomOut(); if ($("#productModalBackdrop").classList.contains("hidden")) { openProductModal(1); await raf2(); await wait(320); } };
const needSizeGuide = async () => { await needModal(); if ($("#sizeGuideBackdrop").classList.contains("hidden")) { $("#openSizeGuideBtn").click(); await raf2(); await wait(320); } };
const needLook = async () => { if (!cartItems.some(i => i.bundle)) { cartItems = []; activePromoCode = ""; addToCart(1, "M", 1, "LT"); addToCart(30, "M", 1, "LT"); } closeProductModal(); closeIf("closeCheckoutModalBtn"); openCartDrawer(); await raf2(); await wait(380); };
const needCheckout = async () => { await needLook(); if ($("#checkoutModalBackdrop").classList.contains("hidden")) { closeCartDrawer(); $("#proceedCheckoutBtn").click(); await raf2(); await wait(380); } };
const addLook = () => { addToCart(1, "M", 1, "LT"); addToCart(30, "M", 1, "LT"); };
const scene = async () => { closeAll(); };   // "home": chiude schede, carrello e finestre aperte
const clearFilters = () => { const s = $("#searchInput"); s.value = ""; fire(s); resetAllFilters(); };
const common = (a, b) => { let e = $(a); while (e && !e.contains($(b))) e = e.parentElement; return e; };
const needAuth = async () => { closeIf("closeCheckoutModalBtn"); closeCartDrawer(); if ($("#authModalBackdrop").classList.contains("hidden")) { $("#openAuthBtn").click(); await raf2(); await wait(320); } };
const resetForms = () => { const lt = $('.auth-tab[data-auth-tab="login"]'); lt && lt.click(); document.querySelectorAll("#registerForm .size-choice .on").forEach(b => b.classList.remove("on")); const rf = $("#registerForm"); rf && rf.reset(); ["checkoutForm", "loginForm"].forEach(id => { const f = document.getElementById(id); f && f.reset(); }); const t = $("#disableCardTestToggle"); if (t && t.checked) { t.checked = false; fire(t, "change"); } const h = $("#sfH"), w = $("#sfW"); if (h) h.value = ""; if (w) w.value = ""; };
let theme0 = "light";
const T = [
 { t: "Benvenuto in TreeWear 🌱", x: "TreeWear è un negozio online di abbigliamento sostenibile e streetwear etico: oltre 50 capi per uomo e donna in cotone biologico, canapa e lana riciclata. Ogni capo pianta un albero e ha il suo passaporto di sostenibilità. Ti mostro come si usa il sito, passo dopo passo (usa i pulsanti o le frecce ← → della tastiera, Esc per uscire).", pre: async () => { await scene("home"); resetAllFilters(); window.scrollTo(0, 0); } },
 { s: "#siteHeader", t: "Header", x: "In alto trovi il menu delle sezioni, il contatore degli alberi piantati, l'accesso al tuo account e il carrello." },
 { s: "#themeBtn", t: "Tema chiaro e scuro", x: "Un clic e il sito passa alla modalità scura; un secondo clic lo riporta chiaro. La scelta viene ricordata.", pre: () => setTheme(theme0), act: async H => { await H.click($("#themeBtn")); await H.w(1500); await H.click($("#themeBtn")); } },
 { s: ".category-tabs", t: "Sezioni", x: "Magliette, Camicie, Felpe, Giacche e Pantaloni. Clicchiamo «Giacche» e poi torniamo a tutte.", pre: () => { setTheme(theme0); setCategoryFilter("Tutte"); }, act: async H => { await H.click($('.category-tabs [data-category="Giacche"]')); await H.w(1300); await H.click($('.category-tabs [data-category="Tutte"]')); } },
 { s: "#searchInput", t: "Ricerca in tempo reale", x: "Scriviamo «canapa» lettera per lettera: la griglia si aggiorna mentre digiti.", pre: () => { setCategoryFilter("Tutte"); clearFilters(); }, act: async H => { await H.type($("#searchInput"), "canapa"); await H.w(1200); } },
 { s: ".filters-bar", t: "Genere, taglia e ordinamento", x: "Filtra per Uomo, Donna o Unisex, scegli la tua taglia e ordina per prezzo. Qui: Unisex, taglia M, prezzo crescente.", pre: clearFilters, act: async H => { await H.choose($("#genderFilter"), /^unisex$/i); await H.choose($("#sizeFilter"), /^\s*M\s*$/); await H.choose($("#sortSelect"), /crescente|prezzo/i); await H.w(800); } },
 { s: ".rng-box", t: "Budget a due maniglie", x: "Trascina le due maniglie per impostare prezzo minimo e massimo: la griglia si aggiorna in tempo reale.", pre: clearFilters, act: async H => { await H.drag($("#priceMin"), 44); await H.drag($("#priceMax"), 114); await H.w(900); } },
 { s: "#priceChips", t: "Scorciatoie di budget", x: "Con un tocco scegli «Fino a 50 €», «50 – 100 €» oppure «Oltre 100 €»; un secondo tocco rimuove il filtro.", pre: clearFilters, act: async H => { await H.click($('#priceChips [data-r="5-50"]')); await H.w(1200); await H.click($('#priceChips [data-r="5-50"]')); } },
 { s: ".sw", t: "Solo disponibili", x: "L'interruttore nasconde i capi senza taglie disponibili.", pre: clearFilters, act: async H => { await H.click($(".sw")); await H.w(1200); await H.click($(".sw")); } },
 { s: "#productsGrid .product-card", t: "Card e preferiti ♥", x: "Ogni card mostra badge eco, valutazione e taglie. Il cuoricino salva il capo nei preferiti (serve l'account).", pre: clearFilters, act: async H => { await H.move($("#productsGrid .product-card .heart")); await H.pulse($("#productsGrid .product-card .heart")); await H.w(900); } },
 { s: "#productsGrid .product-card", to: "#pdpScrollTrack", t: "Scheda prodotto", x: "Cliccando un capo si apre la sua scheda: foto, descrizione, prezzo, taglie e disponibilità.", pre: () => { closeAll(); clearFilters(); }, act: async H => { await H.w(500); await H.click($("#productsGrid .card-media")); await H.w(500); } },
 { s: "#pdpScrollTrack", t: "Galleria fotografica", x: "Scorri le foto con le frecce, la tastiera, il trackpad o il dito.", pre: needModal, act: async H => { await H.click($("#galleryNextBtn")); await H.w(900); await H.click($("#galleryNextBtn")); await H.w(900); } },
 { s: "#pdpScrollTrack", t: "Zoom sulla foto 🔍", x: "Clicca la foto per ingrandirla e muovi il mouse (o il dito) per esplorare tessuto e dettagli. Un secondo clic torna alla vista normale.", pre: async () => { await needModal(); goToGallerySlide(0); await wait(700); }, act: async H => { const img = () => document.querySelectorAll(".pdp-slide img")[0]; await H.click(img()); await H.w(500); await H.pan([[.3, .3], [.72, .38], [.58, .78]]); await H.w(500); await H.click(img()); await H.w(500); } },
 { s: "#pdpThumbs", t: "Miniature", x: "Le miniature saltano direttamente alla vista scelta.", pre: needModal, act: async H => { await H.click($("#pdpThumbs .pdp-thumb-btn:nth-child(3)")); await H.w(800); await H.click($("#pdpThumbs .pdp-thumb-btn:nth-child(1)")); } },
 { s: "#pdpSizeGrid", t: "Scelta della taglia", x: "Le taglie esaurite sono barrate. Se hai salvato la tua taglia nel profilo (o con «Trova la tua taglia») è già selezionata.", pre: needModal, act: async H => { await H.click($("#pdpSizeGrid button:not([disabled])")); await H.w(600); } },
 { s: "#openSizeGuideBtn", t: "Guida alle taglie", x: "Il pulsante apre la tabella taglie con misure in centimetri.", pre: async () => { closeIf("closeSizeGuideBtn"); await needModal(); }, act: async H => { await H.click($("#openSizeGuideBtn")); await H.w(700); } },
 { s: ".size-finder", t: "Trova la tua taglia", x: "Inserisci altezza e peso: il sito consiglia da solo XS, S, M, L o XL e evidenzia la riga giusta.", pre: needSizeGuide, act: async H => { const h = $("#sfH"), w = $("#sfW"); h.value = w.value = ""; $("#sfOut").innerHTML = ""; await H.type(h, "178"); await H.type(w, "72"); await H.click($("#sfGo")); await H.w(1200); } },
 { s: "#pdpEcoPassport", t: "Passaporto di sostenibilità", x: "Materiali, acqua risparmiata e CO₂ evitata per ogni capo.", pre: async () => { closeIf("closeSizeGuideBtn"); await needModal(); } },
 { s: "#pdpReviews", t: "Recensioni", x: "Sotto ogni capo trovi le recensioni di chi lo ha acquistato. Con un account puoi lasciare la tua, da 1 a 5 stelle e con un commento.", pre: async () => { closeIf("closeSizeGuideBtn"); await needModal(); } },
 { s: "#pdpBundle", t: "Completa il look 🎁", x: "Abbina un secondo capo con −15% sulla coppia: scegli le taglie e usa «Cambia capo» per variare l'abbinamento.", pre: async () => { closeIf("closeSizeGuideBtn"); await needModal(); }, act: async H => { await H.click($("#bdSwap")); await H.w(900); } },
 { s: "#bdAdd", to: "#cartDrawer", t: "Aggiungi il look", x: "Un clic e i due capi finiscono nel carrello con lo sconto già applicato.", pre: needModal, act: async H => { await H.w(600); await H.click($("#bdAdd")); await H.w(500); } },
 { s: "#cartDrawer", t: "Il tuo carrello", x: "Il carrello si apre in un pannello laterale: qui trovi i capi scelti e li ritrovi anche se chiudi o ricarichi la pagina.", pre: needLook },
 { s: "#shippingMeterText", t: "Spedizione gratuita", x: "La barra mostra quanto manca ai 50 € per spedire gratis.", pre: needLook },
 { s: ".cart-item", t: "Quantità e look", x: "Aumenta, diminuisci o rimuovi gli articoli. I capi del look mostrano l'etichetta dello sconto.", pre: needLook, act: async H => { await H.click($(".cart-qty-pill button:last-child")); await H.w(800); } },
 { s: "#fbt", t: "Spesso acquistati insieme", x: "In base ai capi scelti il carrello suggerisce abbinamenti da aggiungere con un tocco.", pre: needLook, act: async H => { const b = $("#fbt [data-add]"); if (b) { await H.move(b); await H.pulse(b); } await H.w(700); } },
 { s: "#promoCodeInput", t: "Codice sconto", x: "Al primo acquisto il sito suggerisce BENVENUTO10 (−10%): lo scriviamo e lo applichiamo.", pre: async () => { await needLook(); activePromoCode = ""; saveCartState(); renderCart(); $("#promoCodeInput").value = ""; $("#promoFeedback").textContent = ""; }, act: async H => { await H.type($("#promoCodeInput"), "BENVENUTO10"); await H.click($("#applyPromoBtn")); await H.w(1000); } },
 { s: "#cartFooter", t: "Riepilogo ordine", x: "Subtotale, sconto look, sconto codice, spedizione, alberi piantati e totale finale, calcolati in automatico.", pre: needLook },
 { s: "#openCartBtn", t: "Il carrello non si perde", x: "Se chiudi o ricarichi la pagina il carrello resta com'era. Lo proviamo: lo svuotiamo e lo ripristiniamo.", pre: async () => { if (!cartItems.length) addLook(); closeAll(); },
   act: async H => { await H.w(700); cartItems = []; renderCart(); await H.w(1100); cartItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"); renderCart(); showToast("💾 Carrello ripristinato: i tuoi capi sono ancora lì"); await H.w(1300); } },
 { s: "#proceedCheckoutBtn", to: "#checkoutForm", t: "Vai al checkout", x: "Dal carrello si passa al pagamento con un clic.", pre: needLook, act: async H => { await H.w(600); await H.click($("#proceedCheckoutBtn")); await H.w(500); } },
 { s: () => common("#chkFullName", "#chkCap"), t: "Checkout: dati di spedizione", x: "Nome, email, indirizzo, città e CAP: il sito controlla che i dati siano corretti prima di inviare l'ordine. Qui il tutorial li compila al posto tuo.", pre: async () => { await needCheckout(); $("#checkoutForm").reset(); }, act: async H => { for (const [id, v] of [["chkFullName", "Giulio Briani"], ["chkEmail", "giulio.briani@esempio.it"], ["chkAddress", "Via dei Rettiliani 14"], ["chkCity", "Trento"], ["chkCap", "38122"]]) await H.type($("#" + id), v, .7); await H.w(600); } },
 { s: () => common("#chkCardHolder", "#chkCardCvv"), t: "Checkout: carta di credito", x: "Intestatario, numero, scadenza e CVV: la carta serve per completare l'ordine. L'acquisto è una simulazione e non viene addebitato nulla.", pre: async () => { await needCheckout(); const t = $("#disableCardTestToggle"); if (t && t.checked) { t.checked = false; fire(t, "change"); } }, act: async H => { for (const [id, v] of [["chkCardHolder", "GIULIO BRIANI"], ["chkCardNumber", "6769 6769 6769 6769"], ["chkCardExpiry", "12/28"], ["chkCardCvv", "123"]]) await H.type($("#" + id), v, .7); await H.w(700); } },
 { s: ".test-mode-box", t: "Modalità test", x: "Vuoi solo provare il sito? Con la modalità test la carta diventa facoltativa: puoi completare l'ordine anche senza compilarla.", pre: needCheckout, act: async H => { const t = $(".test-mode-box .toggle-switch"); await H.click(t); await H.w(1300); await H.click(t); await H.w(400); } },
 { s: "#openAuthBtn", t: "Account", x: "Login e registrazione con nome utente e password. Da loggato salvi i preferiti, scrivi recensioni e il sito riconosce il primo acquisto.", pre: closeAll, act: async H => { await H.click($("#openAuthBtn")); await H.w(800); } },
 { s: "#loginForm", t: "Accedi o registrati", x: "Inserisci nome utente e password per entrare: qui il tutorial scrive al posto tuo e la password resta nascosta.", pre: async () => { await needAuth(); $('.auth-tab[data-auth-tab="login"]').click(); $("#loginForm").reset(); }, act: async H => { await H.type($("#loginUsername"), "mario_rossi"); await H.type($("#loginPassword"), "tutorial"); await H.w(800); } },
 { s: "#registerForm", t: "Registrazione con la tua taglia", x: "Registrandoti scegli la taglia abituale e la sezione che ti interessa: da quel momento la tua taglia è preselezionata su ogni capo, nelle card e nel carrello.", pre: async () => { await needAuth(); $('.auth-tab[data-auth-tab="register"]').click(); $("#registerForm").reset(); document.querySelectorAll("#registerForm .size-choice .on").forEach(b => b.classList.remove("on")); }, act: async H => { await H.type($("#regUsername"), "mario_rossi"); await H.type($("#regPassword"), "tutorial", .8); await H.click($('#regSizeChoice [data-size="M"]')); await H.click($('#regPrefChoice [data-pref="Uomo"]')); await H.w(900); } },
 { t: "Buono shopping! 🌳", pre: () => { closeAll(); resetForms(); }, x: "Ogni capo pianta un albero. Buono shopping! Sito creato da Samuele Santini, Emiliano Bolognani e Mattia Maldotti." }
];
async function tour() {
  if ($("#tw-tip")) return;
  const root = document.documentElement, snap = { cart: JSON.stringify(cartItems), promo: activePromoCode, theme: root.dataset.theme, session: localStorage.getItem(AUTH_SESSION_KEY) }; theme0 = snap.theme;
  if (snap.session) { localStorage.removeItem(AUTH_SESSION_KEY); updateAuthUI(); }
  const mk = (t, id, h) => Object.assign(document.createElement(t), { id, innerHTML: h || "" });
  const shield = mk("div", "tw-shield"), spot = mk("div", "tw-spot"), tip = mk("div", "tw-tip", '<div id="tw-in" class="out"></div>'),
    cur = mk("div", "tw-cursor", '<svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#132a1e" stroke-width="1.6" stroke-linejoin="round"/></svg>');
  tip.style.visibility = "hidden"; document.body.append(shield, spot, tip, cur); root.classList.add("tw-touring");
  const inn = $("#tw-in"), EASE = "cubic-bezier(.22,1,.36,1)"; let i = 0, closed = false, first = true, last = null, token = 0, cx = innerWidth * .62, cy = innerHeight * .78;
  const settle = async el => { let prev = "", n = 0; const t0 = performance.now(); while (performance.now() - t0 < 1100) { await raf(); const r = el.getBoundingClientRect(), k = [r.left, r.top, r.width, r.height].map(Math.round).join(); if (k === prev) { if (++n >= 3) break; } else { n = 0; prev = k; } } };
  const end = () => { if (closed) return; closed = true; removeEventListener("keydown", kd, true); [spot, tip, shield, cur].forEach(e => e.remove()); document.querySelectorAll(".tw-ripple,.tw-key").forEach(e => e.remove()); closeAll(); resetForms(); setTheme(snap.theme); if (snap.session) { localStorage.setItem(AUTH_SESSION_KEY, snap.session); updateAuthUI(); favUI(); }
    cartItems = JSON.parse(snap.cart); activePromoCode = snap.promo; saveCartState(); renderCart(); clearFilters(); root.classList.remove("tw-touring"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  // --- cursore virtuale ---
  const helpers = my => {
    const ok = () => { if (closed || token !== my) throw ABORT; };
    const w = async ms => { await wait(ms); ok(); };
    const ctr = el => { const r = el && el.getBoundingClientRect(); if (!r || (!r.width && !r.height)) throw ABORT; return [r.left + r.width / 2, r.top + r.height / 2]; };
    const setPos = (x, y) => { cur.style.transform = `translate(${x}px,${y}px)`; cx = x; cy = y; };
    const glide = async (x, y) => { ok(); cur.style.opacity = 1; const d = Math.max(380, Math.min(950, Math.hypot(x - cx, y - cy) * .9));
      const a = cur.animate([{ transform: `translate(${cx}px,${cy}px)` }, { transform: `translate(${x}px,${y}px)` }], { duration: d, easing: EASE, fill: "forwards" });
      try { await a.finished; } catch {} setPos(x, y); a.cancel(); ok(); };
    const reach = async el => { ok(); const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 20) { el.scrollIntoView({ block: "center", behavior: "smooth" }); await settle(el); ok(); refit(); } };
    const ripple = (x, y) => { const d = mk("div", ""); d.className = "tw-ripple"; d.style.cssText = `left:${x - 20}px;top:${y - 20}px`; document.body.append(d); d.animate([{ transform: "scale(.2)", opacity: .6 }, { transform: "scale(1.8)", opacity: 0 }], { duration: 520, easing: "ease-out" }).finished.then(() => d.remove(), () => d.remove()); };
    const press = () => cur.firstElementChild.animate([{ transform: "scale(1)" }, { transform: "scale(.76)" }, { transform: "scale(1)" }], { duration: 240 });
    const keycap = ch => { const k = mk("div", ""); k.className = "tw-key"; k.textContent = ch; k.style.cssText = `left:${cx + 18}px;top:${cy + 22}px`; document.body.append(k); k.animate([{ transform: "scale(.5) translateY(6px)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: .25 }, { transform: "scale(1) translateY(-4px)", opacity: 0 }], { duration: 520, easing: "ease-out" }).finished.then(() => k.remove(), () => k.remove()); };
    const loop = (dur, fn) => new Promise((res, rej) => { const t0 = performance.now(), f = now => { try { ok(); } catch (e) { return rej(e); } const k = Math.min(1, (now - t0) / dur); fn(k); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
    const click = async (el, real = true) => { await reach(el); const [x, y] = ctr(el); await glide(x, y); ripple(x, y); press(); await w(140);
      if (real) el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window })); await w(120); };
    return { w, click, ctr,
      move: async el => { await reach(el); const [x, y] = ctr(el); await glide(x, y); },
      pulse: async el => { el.classList.add("tw-pulse"); setTimeout(() => el.classList.remove("tw-pulse"), 800); await w(300); },
      type: async (inp, text, sp = 1) => { await click(inp, false); inp.focus(); for (const ch of text) { inp.value += ch; fire(inp); keycap(inp.type === "password" ? "•" : ch); await w((90 + Math.random() * 80) * sp); } inp.blur(); await w(200); },
      choose: async (sel, re) => { await click(sel, false); pick(sel, re); fire(sel, "change"); sel.classList.add("tw-pulse"); setTimeout(() => sel.classList.remove("tw-pulse"), 800); await w(500); },
      drag: async (inp, to) => { await reach(inp); const from = +inp.value, min = +inp.min, span = +inp.max - min, pos = v => { const r = inp.getBoundingClientRect(); return [r.left + 11 + (v - min) / span * (r.width - 22), r.top + r.height / 2]; };
        const [x0, y0] = pos(from); await glide(x0, y0); ripple(x0, y0); press(); await w(120);
        await loop(850, k => { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, v = Math.round(from + (to - from) * e); inp.value = v; rangeUI(); const [x, y] = pos(v); setPos(x, y); });
        sched(); await w(300); },
      pan: async pts => { const tr = $("#pdpScrollTrack"); for (const [fx, fy] of pts) { const r = tr.getBoundingClientRect(), tx = r.left + r.width * fx, ty = r.top + r.height * fy, sx = cx, sy = cy;
        await loop(700, k => { const e = 1 - Math.pow(1 - k, 3), x = sx + (tx - sx) * e, y = sy + (ty - sy) * e; setPos(x, y); zOrigin(x, y); }); } } };
  };
  // --- spotlight che scivola (FLIP) ---
  const placeSpot = (el, animate) => { const r = el.getBoundingClientRect(), nw = { l: r.left - 8, t: r.top - 8, w: r.width + 16, h: r.height + 16 };
    if (last && Math.abs(last.l - nw.l) + Math.abs(last.t - nw.t) + Math.abs(last.w - nw.w) + Math.abs(last.h - nw.h) < 3) return;
    Object.assign(spot.style, { left: nw.l + "px", top: nw.t + "px", width: nw.w + "px", height: nw.h + "px", opacity: 1 });
    if (last && animate) spot.animate([{ transform: `translate(${last.l - nw.l}px,${last.t - nw.t}px) scale(${last.w / nw.w},${last.h / nw.h})` }, { transform: "none" }], { duration: 620, easing: EASE }); last = nw; };
  // scelta della posizione: la card non deve mai coprire ciò che viene mostrato
  const choose = (r, tw, th) => { const W = innerWidth, Hh = innerHeight, cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    if (!r) return [(W - tw) / 2, Math.max(12, Hh / 2 - th / 2), tw];
    const v = { l: Math.max(0, r.left), t: Math.max(0, r.top), r: Math.min(W, r.right), b: Math.min(Hh, r.bottom) }, X0 = cl(r.left, 12, W - tw - 12), Y0 = cl(r.top, 12, Hh - th - 12);
    const cand = [[X0, r.bottom + 20, tw, th], [X0, r.top - th - 20, tw, th], [r.right + 20, Y0, tw, th], [r.left - tw - 20, Y0, tw, th], [W - tw - 16, Hh - th - 16, tw, th], [16, Hh - th - 16, tw, th], [W - tw - 16, 16, tw, th], [16, 16, tw, th], [(W - tw) / 2, Hh - th - 16, tw, th], [(W - tw) / 2, 16, tw, th]];
    // accanto a bersagli alti la card si restringe fino a stare nello spazio libero
    const sr = W - r.right - 36, sl = r.left - 36;
    for (const [free, left] of [[sr, false], [sl, true]]) if (free >= 250 && free < tw) { const w2 = free, h2 = th * Math.pow(tw / w2, .9); cand.push([left ? r.left - 20 - w2 : r.right + 20, cl(r.top, 12, Hh - h2 - 12), w2, h2]); }
    let best = null;
    for (const [L, T, w, h] of cand) { if (L < 8 || T < 8 || L + w > W - 8 || T + h > Hh - 8) continue;
      const ov = Math.max(0, Math.min(L + w, v.r) - Math.max(L, v.l)) * Math.max(0, Math.min(T + h, v.b) - Math.max(T, v.t)), d = Math.hypot(L + w / 2 - (v.l + v.r) / 2, T + h / 2 - (v.t + v.b) / 2), sc = ov * 10 + d * .01;
      if (!best || sc < best[0]) best = [sc, L, T, w]; }
    return best ? [best[1], best[2], best[3]] : [X0, cl(Hh - th - 16, 8, Hh), tw]; };
  const layoutTip = (el, o, oh) => { const W = innerWidth, tw = Math.min((T[i] && T[i].w) || 390, W - 24); tip.style.width = tw + "px"; let th = tip.offsetHeight; const [L, T0, w] = choose(el ? el.getBoundingClientRect() : null, tw, th); let Tp = T0;
    if (w !== tw) { tip.style.width = w + "px"; th = tip.offsetHeight; Tp = Math.max(8, Math.min(T0, innerHeight - th - 8)); }
    tip.style.left = L + "px"; tip.style.top = Tp + "px";
    if (first) { tip.style.visibility = ""; tip.animate([{ opacity: 0, transform: "translateY(14px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: EASE }); first = false; }
    else if (Math.abs(o.left - L) + Math.abs(o.top - Tp) + Math.abs(oh - th) > 3) tip.animate([{ transform: `translate(${o.left - L}px,${o.top - Tp}px)`, height: oh + "px" }, { transform: "none", height: th + "px" }], { duration: 560, easing: EASE }); };
  const refit = () => { if (closed || first) return; const st = T[i]; let el = typeof st.s === "function" ? st.s() : st.s && $(st.s); if (hiddenEl(el)) el = null; layoutTip(el, tip.getBoundingClientRect(), tip.offsetHeight); if (el) placeSpot(el, true); };
  const show = async n => { if (closed) return; const my = ++token; i = n; const st = T[i], H = helpers(my); inn.classList.add("out"); cur.getAnimations().forEach(a => a.cancel()); cur.style.opacity = 0;
    try { if (st.pre) await st.pre(); } catch (e) { if (e !== ABORT) console.warn("tutorial:", e); }
    if (closed || token !== my) return; await raf2(); if (closed || token !== my) return;
    let el = typeof st.s === "function" ? st.s() : st.s && $(st.s); if (hiddenEl(el)) el = null;
    if (el) { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .1 || r.bottom > innerHeight * .9) el.scrollIntoView({ block: "center", behavior: "smooth" }); await settle(el); }
    if (closed || token !== my) return;
    const o = tip.getBoundingClientRect(), oh = tip.offsetHeight;
    inn.innerHTML = `<div id="tw-bar"><i style="width:${(i + 1) / T.length * 100}%"></i></div><div id="tw-step">Passo ${i + 1} di ${T.length}</div><h4>${st.t}</h4><p>${st.x}</p>${st.html || ""}<div class="row"><button class="tw-btn ghost" id="twSkip">Salta</button><span>${i ? '<button class="tw-btn ghost" id="twPrev">‹ Indietro</button> ' : ""}<button class="tw-btn" id="twNext">${i === T.length - 1 ? "Fine" : "Avanti ›"}</button></span></div>`;
    layoutTip(el, o, oh);
    if (el) placeSpot(el, true); else { spot.style.opacity = 0; last = null; }
    inn.classList.remove("out");
    $("#twNext").onclick = () => i === T.length - 1 ? end() : show(i + 1); $("#twSkip").onclick = end; if ($("#twPrev")) $("#twPrev").onclick = () => show(i - 1);
    if (!st.act) return;
    await wait(450); if (closed || token !== my) return;
    try { await st.act(H); } catch (e) { if (e !== ABORT) console.warn("tutorial:", e); }
    if (closed || token !== my) return; cur.style.opacity = 0;
    const e2 = typeof st.s === "function" && !st.to ? st.s() : $(st.to || st.s || "#tw-none"); if (e2 && !hiddenEl(e2)) placeSpot(e2, true); };
  const kd = e => { if (e.key === "Escape") end(); else if (e.key === "ArrowRight") { e.preventDefault(); i < T.length - 1 ? show(i + 1) : end(); } else if (e.key === "ArrowLeft" && i) { e.preventDefault(); show(i - 1); } };
  addEventListener("keydown", kd, true); show(0);
}

document.addEventListener("DOMContentLoaded", () => {
  $(".filters-bar").insertAdjacentHTML("afterend", `<div class="extra-filters"><div class="rng-box"><div class="rng-head"><span>Budget</span><b id="pv">Tutti i prezzi</b></div><div class="rng"><div class="rng-track"></div><div class="rng-fill" id="rFill"></div><input type="range" id="priceMin" min="5" max="150" step="1" value="5" aria-label="Prezzo minimo"><input type="range" id="priceMax" min="5" max="150" step="1" value="150" aria-label="Prezzo massimo"></div></div>
   <div class="chips" id="priceChips"><button type="button" data-r="5-50">Fino a 50 €</button><button type="button" data-r="50-100">50 – 100 €</button><button type="button" data-r="100-150">Oltre 100 €</button></div>
   <label class="sw"><input type="checkbox" id="stockOnly"><span></span>Solo disponibili</label><button type="button" class="fav-chip" id="favChip"></button></div>`);
  $("#priceMin").oninput = e => { if (+e.target.value > +$("#priceMax").value) e.target.value = $("#priceMax").value; rangeUI(); sched(); };
  $("#priceMax").oninput = e => { if (+e.target.value < +$("#priceMin").value) e.target.value = $("#priceMin").value; rangeUI(); sched(); };
  document.querySelectorAll("#priceChips button").forEach(c => c.onclick = () => { const [x, y] = c.dataset.r.split("-").map(Number); c.classList.contains("on") ? setRange(PMIN, PMAX) : setRange(x, y); });
  $("#stockOnly").onchange = e => { X.stock = e.target.checked; sched(); };
  $("#favChip").onclick = e => { if (!uname()) { showToast("Accedi per vedere i preferiti"); return $("#openAuthBtn").click(); } X.fav = !X.fav; e.target.classList.toggle("on", X.fav); sched(); };
  const b = Object.assign(document.createElement("button"), { className: "tw-btn", id: "tutorialBtn", textContent: "▶ Tutorial" }); b.onclick = tour;
  const tb = Object.assign(document.createElement("button"), { id: "themeBtn", title: "Tema chiaro/scuro" }); tb.setAttribute("aria-label", "Cambia tema"); tb.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $(".header-actions").prepend(b, tb); setTheme(document.documentElement.dataset.theme); sizeFinder(); favUI(); renderCatalog(); renderCart();
  const tr = $("#pdpScrollTrack");
  tr.addEventListener("click", e => { const img = e.target.closest(".pdp-slide img"); if (!img) return; zImg === img ? zoomOut() : zoomIn(img, e.clientX, e.clientY); });
  tr.addEventListener("mousemove", e => zOrigin(e.clientX, e.clientY));
  tr.addEventListener("touchmove", e => { if (zImg) { zOrigin(e.touches[0].clientX, e.touches[0].clientY); e.preventDefault(); } }, { passive: false });
  document.addEventListener("tw-profile", e => { favUI();
    if (e.detail && e.detail.apply) { const p = getMyPref(), g = $("#genderFilter"); if (p && p !== "Tutto" && g) { pick(g, new RegExp("^" + p + "$", "i")); fire(g, "change"); } }
    renderCatalog(); renderCart(); if (currentModalProduct && !$("#productModalBackdrop").classList.contains("hidden")) openProductModal(currentModalProduct.id); });
  if (uname() && getMyPref() && getMyPref() !== "Tutto") profileChanged(true);
  document.addEventListener("click", () => setTimeout(favUI, 300));
  document.addEventListener("keydown", e => { if (!$("#tw-tip") && !$("#productModalBackdrop").classList.contains("hidden") && /^Arrow(Left|Right)$/.test(e.key) && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) goToGallerySlide(currentSlideIndex + (e.key === "ArrowRight" ? 1 : -1)); });
});
})();
