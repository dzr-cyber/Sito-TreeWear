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