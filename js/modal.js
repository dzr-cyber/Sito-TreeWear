/* =========================================================
   TREEWEAR — SCHEDA DETTAGLIO PRODOTTO STILE AMAZON
   Galleria multi-immagine scrollabile + miniature + taglie
   ========================================================= */
let currentModalProduct = null;
let currentSelectedSize = "M";
let currentSlideIndex = 0;

function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentModalProduct = product;
  currentSlideIndex = 0;

  // Seleziona la prima taglia disponibile
  const firstAvailable = product.sizes.find(s => !product.outOfStockSizes.includes(s)) || product.sizes[0];
  currentSelectedSize = (typeof preferredSize === "function" && preferredSize(product)) || firstAvailable;

  // Popola testi
  document.getElementById("pdpBreadcrumb").textContent = `TreeWear / ${product.category} / ${product.gender}`;
  document.getElementById("modalProductTitle").textContent = product.name;
  document.getElementById("pdpRatingText").textContent = `${product.rating.toFixed(1)} (${product.reviews} recensioni verificate)`;
  document.getElementById("pdpPrice").textContent = formatEuro(product.price);
  document.getElementById("pdpDescription").textContent = product.description;

  // Passaporto Eco
  document.getElementById("pdpMaterial").textContent = product.material;
  document.getElementById("pdpWater").textContent = product.waterSaved;
  document.getElementById("pdpCo2").textContent = `-${product.co2Saved} kg`;

  // Specifiche bullet
  document.getElementById("pdpSpecsList").innerHTML = product.specs.map(s => `<li>${s}</li>`).join("");

  // Galleria immagini scrollabile (stile Amazon)
  const thumbsEl = document.getElementById("pdpThumbs");
  const trackEl = document.getElementById("pdpScrollTrack");
  const dotsEl = document.getElementById("pdpDots");

  thumbsEl.innerHTML = product.images.map((src, idx) => `
    <button type="button" class="pdp-thumb-btn ${idx === 0 ? "active" : ""}" data-slide-idx="${idx}" aria-label="Vista ${idx + 1}">
      <img src="${src}" alt="${product.name} vista ${idx + 1}" />
    </button>
  `).join("");

  trackEl.innerHTML = product.images.map((src, idx) => `
    <div class="pdp-slide">
      <img src="${src}" alt="${product.name} foto ${idx + 1}" />
    </div>
  `).join("");

  dotsEl.innerHTML = product.images.map((_, idx) => `
    <button type="button" class="pdp-dot ${idx === 0 ? "active" : ""}" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}"></button>
  `).join("");

  trackEl.scrollLeft = 0;

  // Click su miniature e puntini
  document.querySelectorAll("[data-slide-idx]").forEach(el => {
    el.addEventListener("click", () => {
      goToGallerySlide(Number(el.dataset.slideIdx));
    });
  });

  // Taglie
  renderModalSizes(product);
  document.getElementById("pdpQtyInput").value = 1;

  // Mostra modale e aggiorna hash URL
  document.getElementById("productModalBackdrop").classList.remove("hidden");
  history.replaceState(null, "", `#prodotto-${product.id}`);
}

function goToGallerySlide(index) {
  if (!currentModalProduct) return;
  const total = currentModalProduct.images.length;
  currentSlideIndex = (index + total) % total;
  const trackEl = document.getElementById("pdpScrollTrack");
  trackEl.scrollTo({
    left: trackEl.clientWidth * currentSlideIndex,
    behavior: "smooth"
  });
  syncGalleryIndicators(currentSlideIndex);
}

function syncGalleryIndicators(activeIdx) {
  document.querySelectorAll(".pdp-thumb-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === activeIdx);
  });
  document.querySelectorAll(".pdp-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === activeIdx);
  });
}

function renderModalSizes(product) {
  const grid = document.getElementById("pdpSizeGrid");
  document.getElementById("selectedSizeLabel").textContent = currentSelectedSize;

  grid.innerHTML = product.sizes.map(size => {
    const isOut = product.outOfStockSizes.includes(size);
    const isSelected = size === currentSelectedSize;
    return `
      <button type="button"
        class="size-btn ${isSelected ? "selected" : ""} ${size === (typeof getMySize === "function" ? getMySize() : "") ? "mine" : ""}"
        ${isOut ? "disabled title='Taglia esaurita'" : ""}
        data-size="${size}">
        ${size}
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".size-btn:not(:disabled)").forEach(btn => {
    btn.addEventListener("click", () => {
      currentSelectedSize = btn.dataset.size;
      renderModalSizes(product);
    });
  });
}

function closeProductModal() {
  document.getElementById("productModalBackdrop").classList.add("hidden");
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

document.addEventListener("DOMContentLoaded", () => {
  const backdrop = document.getElementById("productModalBackdrop");
  const trackEl = document.getElementById("pdpScrollTrack");

  document.getElementById("closeProductModalBtn").addEventListener("click", closeProductModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeProductModal();
  });

  // Frecce carosello
  document.getElementById("galleryPrevBtn").addEventListener("click", () => goToGallerySlide(currentSlideIndex - 1));
  document.getElementById("galleryNextBtn").addEventListener("click", () => goToGallerySlide(currentSlideIndex + 1));

  // Sincronizza miniature quando l'utente scrolla manualmente (touch/trackpad)
  trackEl.addEventListener("scroll", () => {
    if (!trackEl.clientWidth) return;
    const idx = Math.round(trackEl.scrollLeft / trackEl.clientWidth);
    if (idx !== currentSlideIndex) {
      currentSlideIndex = idx;
      syncGalleryIndicators(idx);
    }
  });

  // Quantità +/-
  const qtyInput = document.getElementById("pdpQtyInput");
  document.getElementById("pdpQtyMinus").addEventListener("click", () => {
    const val = Math.max(1, Number(qtyInput.value) - 1);
    qtyInput.value = val;
  });
  document.getElementById("pdpQtyPlus").addEventListener("click", () => {
    const val = Math.min(10, Number(qtyInput.value) + 1);
    qtyInput.value = val;
  });

  // Aggiungi al carrello
  document.getElementById("pdpAddToCartBtn").addEventListener("click", () => {
    if (!currentModalProduct) return;
    const qty = Number(qtyInput.value) || 1;
    addToCart(currentModalProduct.id, currentSelectedSize, qty);
    closeProductModal();
    openCartDrawer();
  });

  // Acquista ora -> aggiunge e apre subito il checkout
  document.getElementById("pdpBuyNowBtn").addEventListener("click", () => {
    if (!currentModalProduct) return;
    const qty = Number(qtyInput.value) || 1;
    addToCart(currentModalProduct.id, currentSelectedSize, qty);
    closeProductModal();
    if (typeof openCheckoutModal === "function") {
      openCheckoutModal();
    }
  });

  // Guida alle taglie
  const sizeGuideBackdrop = document.getElementById("sizeGuideBackdrop");
  document.getElementById("openSizeGuideBtn").addEventListener("click", () => {
    sizeGuideBackdrop.classList.remove("hidden");
  });
  document.getElementById("closeSizeGuideBtn").addEventListener("click", () => {
    sizeGuideBackdrop.classList.add("hidden");
  });
  sizeGuideBackdrop.addEventListener("click", (e) => {
    if (e.target === sizeGuideBackdrop) sizeGuideBackdrop.classList.add("hidden");
  });

  // Supporto apertura diretta da hash (#prodotto-1)
  if (window.location.hash.startsWith("#prodotto-")) {
    const id = Number(window.location.hash.replace("#prodotto-", ""));
    if (id) openProductModal(id);
  }
});
