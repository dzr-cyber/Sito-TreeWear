const KEY = 'treewear-cart', FREE_FROM = 50, SHIPPING = 4.9;
const drawer = document.getElementById('cart-drawer'), overlay = document.getElementById('cart-overlay');
const byId = id => PRODUCTS.find(p => p.id === id);
// Codici sconto: pct = percentuale, first = vale solo al primo acquisto
const COUPONS = { BENVENUTO10: { pct: 10, first: true }, SANTINI: { pct: 100 }, BOLOGNANI: { pct: 100 } };
let coupon = read('treewear-coupon', null);
const couponOk = c => !!COUPONS[c] && (!COUPONS[c].first || isFirstOrder());

// --- 1. Stato + localStorage: nel carrello salvo solo id, taglia e quantità ---
let cart;
try { cart = JSON.parse(localStorage.getItem(KEY)); } catch { cart = []; }
if (!Array.isArray(cart)) cart = [];
cart = cart.filter(i => byId(i.id) && i.qty > 0);

const save = () => { write(KEY, cart); write('treewear-coupon', coupon); };
