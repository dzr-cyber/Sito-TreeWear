/* =========================================================
   TREEWEAR — VETRINA DINAMICA, FILTRI COMBINATI & ANIMAZIONI
   ========================================================= */
const filterState = {
  category: "Tutte",
  gender: "Tutti",
  size: "Tutte",
  search: "",
  sort: "featured"
};

function getFilteredProducts() {
  return PRODUCTS.filter(product => {
    // Categoria
    if (filterState.category !== "Tutte" && product.category !== filterState.category) {
      return false;
    }
    // Genere (Uomo / Donna / Unisex)
    if (filterState.gender !== "Tutti" && product.gender !== filterState.gender) {
      return false;
    }
    // Taglia disponibile
    if (filterState.size !== "Tutte") {
      const hasSize = product.sizes.includes(filterState.size) && !product.outOfStockSizes.includes(filterState.size);
      if (!hasSize) return false;
    }
    // Ricerca testuale
    if (filterState.search.trim() !== "") {
      const q = filterState.search.toLowerCase();
      const haystack = `${product.name} ${product.category} ${product.material} ${product.description} ${product.gender}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (filterState.sort === "price-asc") return a.price - b.price;
    if (filterState.sort === "price-desc") return b.price - a.price;
    if (filterState.sort === "eco-desc") return b.co2Saved - a.co2Saved;
    return a.id - b.id;
  });
}

function renderCatalog() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyCatalog");
  const filtered = getFilteredProducts();

  document.getElementById("visibleCount").textContent = filtered.length;
  document.getElementById("totalCount").textContent = PRODUCTS.length;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map((product, index) => {
    const hoverImg = product.images[1] || product.images[0];
    const defaultSize = (typeof preferredSize === "function" && preferredSize(product)) || product.sizes.find(s => !product.outOfStockSizes.includes(s)) || product.sizes[0];
    const mySize = typeof getMySize === "function" ? getMySize() : "";

    const sizesHtml = product.sizes.map(s => {
      const isOut = product.outOfStockSizes.includes(s);
      return `<span class="mini-size-tag ${isOut ? "out" : ""} ${s === mySize ? "mine" : ""}">${s}</span>`;
    }).join("");

    return `
      <article class="product-card" style="animation-delay: ${Math.min(index, 8) * 35}ms">
        <div class="card-media" onclick="openProductModal(${product.id})">
          <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
          <img src="${hoverImg}" alt="${product.name} dettaglio" class="hover-img" loading="lazy" />
          <div class="card-badges">
            <span class="badge-eco">🌱 ${product.ecoBadge}</span>
            <span class="badge-gender">${product.gender}</span>
          </div>
          <button type="button" class="card-quick-view">👁 Scegli Taglia &amp; Foto</button>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${product.category}</span>
            <span>★ ${product.rating.toFixed(1)} (${product.reviews})</span>
          </div>
          <h3 class="card-title" onclick="openProductModal(${product.id})">${product.name}</h3>
          <p class="card-desc">${product.description}</p>
          <div class="card-sizes-preview" title="Taglie disponibili">
            ${sizesHtml}
          </div>
          <div class="card-footer">
            <span class="card-price">${formatEuro(product.price)}</span>
            <button type="button" class="btn-card-add" onclick="addToCart(${product.id}, '${defaultSize}', 1)">
              + Carrello (${defaultSize})
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function setCategoryFilter(category) {
  filterState.category = category;
  document.querySelectorAll(".cat-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.navCat === category);
  });
  renderCatalog();
}

function resetAllFilters() {
  filterState.category = "Tutte";
  filterState.gender = "Tutti";
  filterState.size = "Tutte";
  filterState.search = "";
  filterState.sort = "featured";

  document.getElementById("searchInput").value = "";
  document.getElementById("genderFilter").value = "Tutti";
  document.getElementById("sizeFilter").value = "Tutte";
  document.getElementById("sortSelect").value = "featured";

  setCategoryFilter("Tutte");
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Contatori animati nella Hero
  document.querySelectorAll("[data-counter]").forEach(counterEl => {
    const target = Number(counterEl.dataset.counter);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counterEl.textContent = target.toLocaleString("it-IT");
        clearInterval(timer);
      } else {
        counterEl.textContent = current.toLocaleString("it-IT");
      }
    }, 28);
  });

  // Ombra header allo scroll
  window.addEventListener("scroll", () => {
    document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 18);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  initScrollAnimations();

  // Category pills
  document.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => setCategoryFilter(btn.dataset.category));
  });

  // Header nav buttons
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.addEventListener("click", () => {
      setCategoryFilter(btn.dataset.navCat);
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Footer category links
  document.querySelectorAll("[data-footer-cat]").forEach(link => {
    link.addEventListener("click", () => setCategoryFilter(link.dataset.footerCat));
  });

  // Search, Gender, Size, Sort
  document.getElementById("searchInput").addEventListener("input", (e) => {
    filterState.search = e.target.value;
    renderCatalog();
  });

  document.getElementById("genderFilter").addEventListener("change", (e) => {
    filterState.gender = e.target.value;
    renderCatalog();
  });

  document.getElementById("sizeFilter").addEventListener("change", (e) => {
    filterState.size = e.target.value;
    renderCatalog();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    filterState.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);
});
