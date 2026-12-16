/* Test automatici del carrello (calculateCartTotals). Browser: apri tests/cart.test.html — Terminale: node tests/run-node.js */
function runCartTests() {
  const res = [], chk = (name, got, want) => res.push({ name, ok: got === want, got, want }), eq = (name, got, want) => res.push({ name, ok: Math.abs(got - want) < 0.005, got, want });
  const keep = [CART_STORAGE_KEY, PROMO_STORAGE_KEY, AUTH_USERS_KEY, AUTH_SESSION_KEY, GUEST_SIZE_KEY].map(k => [k, localStorage.getItem(k)]);
  const V = [atob("U0FOVElOSQ=="), atob("Qk9MT0dOQU5J")]; // codici speciali (easter egg)
  const setCart = (items, promo = "") => { cartItems = items.map(([productId, quantity, bundle]) => (bundle ? { productId, size: "M", quantity, bundle } : { productId, size: "M", quantity })); activePromoCode = promo; return calculateCartTotals(); };
  localStorage.removeItem(AUTH_SESSION_KEY); // ospite
  let t = setCart([]);                         eq("carrello vuoto: totale 0", t.total, 0); eq("carrello vuoto: spedizione 0", t.shipping, 0);
  t = setCart([[4, 1]]);                       eq("T-shirt 34€: spedizione 4,90", t.shipping, 4.9); eq("T-shirt 34€: totale 38,90", t.total, 38.9);
  t = setCart([[6, 1]]);                       eq("polo 49€ (sotto 50€): spedizione 4,90", t.shipping, 4.9);
  t = setCart([[1, 1]]);                       eq("overshirt 89€: spedizione gratuita", t.shipping, 0); eq("overshirt 89€: totale 89", t.total, 89);
  t = setCart([[4, 2]]);                       eq("2 T-shirt (68€): subtotale per quantità", t.subtotal, 68); eq("2 T-shirt: spedizione gratuita", t.shipping, 0);
  t = setCart([[1, 1]], "BENVENUTO10");        eq("BENVENUTO10 su 89€: sconto 10%", t.discountAmount, 8.9); eq("BENVENUTO10 su 89€: totale 80,10", t.total, 80.1);
  t = setCart([[4, 1]], "BENVENUTO10");        eq("BENVENUTO10 su 34€: totale 30,60 + 4,90", t.total, 35.5);
  t = setCart([[1, 1], [2, 1]], V[0]);       eq("codice speciale 1: totale 0", t.total, 0); eq("codice speciale 1: spedizione 0", t.shipping, 0);
  t = setCart([[5, 1]], V[1]);                eq("codice speciale 2: sconto 100%", t.discountRate, 1); eq("codice speciale 2: totale 0", t.total, 0);
  t = setCart([[1, 1, "L"], [30, 1, "L"]]);   eq("look giacca+chino: sconto 15% (24,45)", t.bundleDiscount, 24.45); eq("look: totale 138,55", t.total, 138.55);
  t = setCart([[1, 1, "L"]]);                 eq("look con un solo capo: nessuno sconto", t.bundleDiscount, 0);
  t = setCart([[1, 1, "L"], [30, 1, "L"]], "BENVENUTO10"); eq("look + BENVENUTO10: totale 124,70", t.total, 124.695);
  t = setCart([[1, 1, "L"], [30, 1, "L"]], V[0]); eq("look + codice speciale: totale 0", t.total, 0);
  t = setCart([[4, 2]]);                       eq("1 albero piantato per capo", t.treesPlanted, 2);
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify([{ username: "tester", password: "x", orders: [{ id: 1 }] }])); localStorage.setItem(AUTH_SESSION_KEY, "tester");
  t = setCart([[1, 1]], "BENVENUTO10");        eq("BENVENUTO10 rifiutato se ha già ordini: sconto 0", t.discountRate, 0); eq("BENVENUTO10 rifiutato: totale 89", t.total, 89);
  // --- taglia salvata e catalogo ---
  const P = id => PRODUCTS.find(p => p.id === id);
  localStorage.removeItem(AUTH_SESSION_KEY); localStorage.setItem(GUEST_SIZE_KEY, "M");
  chk("taglia salvata M preselezionata se disponibile", preferredSize(P(1)), "M");
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify([{ username: "t2", password: "x", orders: [], size: "L" }])); localStorage.setItem(AUTH_SESSION_KEY, "t2");
  chk("utente registrato: usa la sua taglia (L)", preferredSize(P(1)), "L");
  chk("consigliata per 178 cm / 72 kg: M", recommendSize(178, 72), "M");
  chk("consigliata per 192 cm / 95 kg: XL", recommendSize(192, 95), "XL");
  chk("catalogo: 54 capi, tutti con una foto modello", PRODUCTS.length, 54);
  chk("ogni capo ha la foto del modello come prima immagine", PRODUCTS.every(p => /prodotti\/p\d+-1\.jpg$/.test(p.images[0])), true);
  chk("nessuna categoria Accessori", PRODUCTS.some(p => p.category === "Accessori"), false);
  chk("ogni articolo ha 2+ immagini e un prezzo", PRODUCTS.every(p => p.images.length >= 2 && p.price > 0), true);
  chk("id prodotto univoci", new Set(PRODUCTS.map(p => p.id)).size, PRODUCTS.length);
   // --- carrello svuotato: nessun codice/spedizione "appeso" ---
  localStorage.removeItem(AUTH_SESSION_KEY);
  setCart([[1, 1]], V[0]); removeFromCart(0);
  chk("carrello svuotato: il codice sconto viene azzerato", activePromoCode, "");
  t = setCart([[4, 1]]);   eq("dopo lo svuotamento, capo da 34 €: spedizione 4,90", t.shipping, 4.9);
  setCart([[1, 1]], "BENVENUTO10"); updateCartQuantity(0, -1);
  chk("carrello svuotato con −: codice azzerato", activePromoCode, "");
  setCart([[1, 1]]); removeFromCart(0); t = setCart([[4, 1]]); eq("da 89 € a vuoto a 34 €: spedizione 4,90", t.shipping, 4.9); eq("totale 38,90", t.total, 38.9);
  keep.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
  cartItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"); activePromoCode = localStorage.getItem(PROMO_STORAGE_KEY) || "";
  return res;
}