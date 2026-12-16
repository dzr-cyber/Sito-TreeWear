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