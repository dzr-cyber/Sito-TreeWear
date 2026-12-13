/* =========================================================
   TREEWEAR — SISTEMA AUTENTICAZIONE & STORICO ORDINI (localStorage)
   ========================================================= */
const AUTH_USERS_KEY = "treewear_users_v1";
const AUTH_SESSION_KEY = "treewear_session_v1";

// Pre-popola un account demo se non presente
function initAuthStorage() {
  let users = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "null");
  if (!users) {
    users = [
      {
        username: "cliente_eco",
        password: "TreeWear26",
        orders: []
      }
    ];
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  }
}

function getAllUsers() {
  initAuthStorage();
  return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
}

function saveAllUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const username = localStorage.getItem(AUTH_SESSION_KEY);
  if (!username) return null;
  const users = getAllUsers();
  return users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
}

function isFirstPurchaseEligible() {
  const user = getCurrentUser();
  if (!user) return true; // Utente ospite o nuovo: primo acquisto idoneo
  return !user.orders || user.orders.length === 0;
}

function recordUserOrder(orderSummary) {
  const user = getCurrentUser();
  if (!user) return;
  const users = getAllUsers();
  const idx = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
  if (idx !== -1) {
    if (!users[idx].orders) users[idx].orders = [];
    users[idx].orders.unshift(orderSummary);
    saveAllUsers(users);
  }
  updateAuthUI();
}

function updateAuthUI() {
  const user = getCurrentUser();
  const headerLabel = document.getElementById("authHeaderLabel");
  const formsContainer = document.getElementById("authFormsContainer");
  const profileContainer = document.getElementById("authProfileContainer");
  const promoBannerText = document.getElementById("promoBannerText");

  if (user) {
    headerLabel.textContent = `@${user.username}`;
    formsContainer.classList.add("hidden");
    profileContainer.classList.remove("hidden");

    document.getElementById("profileAvatar").textContent = user.username.charAt(0).toUpperCase();
    document.getElementById("profileUsernameDisplay").textContent = user.username;

    const statusBadge = document.getElementById("profileOrderStatusBadge");
    if (isFirstPurchaseEligible()) {
      statusBadge.textContent = "🎁 Primo acquisto disponibile: usa BENVENUTO10 (-10%)";
      promoBannerText.innerHTML = `Ciao <strong>${user.username}</strong>! È il tuo primo acquisto: usa <strong>BENVENUTO10</strong> per il <strong>10% di sconto</strong>!`;
    } else {
      statusBadge.textContent = `🌿 Cliente TreeWear (${user.orders.length} ordini effettuati)`;
      promoBannerText.innerHTML = `Bentornato <strong>${user.username}</strong>! Hai già effettuato ${user.orders.length} ordine/i sostenibili con TreeWear.`;
    }

    const ordersList = document.getElementById("profileOrdersList");
    if (!user.orders || user.orders.length === 0) {
      ordersList.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);">Nessun ordine effettuato finora. Approfitta del 10% sul primo acquisto!</p>`;
    } else {
      ordersList.innerHTML = user.orders.map(o => `
        <div class="order-history-item">
          <div>
            <strong>#${o.id}</strong> &bull; ${o.date}<br/>
            <small>${o.itemsCount} capi &bull; Codice: ${o.promo || "Nessuno"}</small>
          </div>
          <strong>${formatEuro(o.total)}</strong>
        </div>
      `).join("");
    }
  } else {
    headerLabel.textContent = "Accedi";
    formsContainer.classList.remove("hidden");
    profileContainer.classList.add("hidden");
    promoBannerText.innerHTML = `Primo acquisto su TreeWear? Inserisci il codice <strong>BENVENUTO10</strong> nel carrello per ottenere subito il <strong>10% di sconto</strong>!`;
  }

  if (typeof renderCart === "function") {
    renderCart();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initAuthStorage();
  updateAuthUI();

  const authBackdrop = document.getElementById("authModalBackdrop");
  const openAuthBtn = document.getElementById("openAuthBtn");
  const closeAuthBtn = document.getElementById("closeAuthModalBtn");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  openAuthBtn.addEventListener("click", () => {
    updateAuthUI();
    authBackdrop.classList.remove("hidden");
  });

  closeAuthBtn.addEventListener("click", () => {
    authBackdrop.classList.add("hidden");
  });

  authBackdrop.addEventListener("click", (e) => {
    if (e.target === authBackdrop) authBackdrop.classList.add("hidden");
  });

  // Tab switch Login / Register
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.authTab;
      loginForm.classList.toggle("hidden", target !== "login");
      registerForm.classList.toggle("hidden", target !== "register");
      document.getElementById("loginError").textContent = "";
      document.getElementById("registerError").textContent = "";
    });
  });

  // Fill Demo Account
  document.getElementById("fillDemoLoginBtn").addEventListener("click", () => {
    document.getElementById("loginUsername").value = "cliente_eco";
    document.getElementById("loginPassword").value = "TreeWear26";
  });

  // Login Submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const users = getAllUsers();
    const found = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);

    if (!found) {
      document.getElementById("loginError").textContent = "Nome utente o password non validi.";
      return;
    }

    localStorage.setItem(AUTH_SESSION_KEY, found.username);
    loginForm.reset();
    document.getElementById("loginError").textContent = "";
    updateAuthUI();
    authBackdrop.classList.add("hidden");
    showToast(`Benvenuto, ${found.username}! 🌱`);
  });

  // Register Submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regPasswordConfirm").value;
    const errEl = document.getElementById("registerError");

    if (username.length < 3) {
      errEl.textContent = "Il nome utente deve avere almeno 3 caratteri.";
      return;
    }
    if (password.length < 4) {
      errEl.textContent = "La password deve avere almeno 4 caratteri.";
      return;
    }
    if (password !== confirm) {
      errEl.textContent = "Le password non coincidono.";
      return;
    }

    const users = getAllUsers();
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      errEl.textContent = "Questo nome utente è già registrato.";
      return;
    }

    users.push({ username, password, orders: [] });
    saveAllUsers(users);
    localStorage.setItem(AUTH_SESSION_KEY, username);
    registerForm.reset();
    errEl.textContent = "";
    updateAuthUI();
    authBackdrop.classList.add("hidden");
    showToast(`Account creato! Usa BENVENUTO10 per il 10% sul primo ordine 🎁`);
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    updateAuthUI();
    showToast("Disconnessione effettuata.");
  });
});