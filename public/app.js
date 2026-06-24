let allProducts = [];

/* STORAGE */
function getStoredQuery() {
  return localStorage.getItem("aiSearchQuery") || "";
}

function setStoredQuery(query) {
  localStorage.setItem("aiSearchQuery", query);
}

/* API */
async function fetchProducts() {
  const query = getStoredQuery() || "ürün";

  try {
    const response = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
    return await response.json();
  } catch (err) {
    console.error("API error:", err);
    return [];
  }
}

/* AI SCORE */
function calculateAIScore(product, query) {
  let score = 60;
  if (product.name.toLowerCase().includes(query.toLowerCase())) score += 20;
  return Math.min(score, 98);
}

/* SEARCH */
function searchProducts(query) {
  return allProducts
    .map(p => ({
      ...p,
      aiScore: calculateAIScore(p, query)
    }))
    .sort((a, b) => b.aiScore - a.aiScore);
}

/* FAVORİ */
function getSaved() {
  return JSON.parse(localStorage.getItem("saved")) || [];
}

function saveFavorite(product) {
  let saved = getSaved();

  if (!saved.find(p => p.id === product.id)) {
    saved.push(product);
    localStorage.setItem("saved", JSON.stringify(saved));
    alert("Favorilere eklendi ⭐");
  }
}

/* 🔥 FAVORİ FIX */
function saveFavoriteById(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  saveFavorite(product);
}

/* CARD */
function createProductCard(p) {
  return `
    <div class="product-card">
      
      <div class="card-image-wrap">
        <img src="${p.image}" alt="${p.name}" />
      </div>

      <div class="card-content">
        <h3 class="card-title">${p.name}</h3>
        <div class="card-price">${p.price} TL</div>

        <div class="card-actions">
          <button onclick="saveFavoriteById(${p.id})" class="secondary-link">
            ⭐ Favori
          </button>

          <a href="${p.link}" target="_blank" class="primary-link">
            Ürüne Git
          </a>
        </div>

      </div>

    </div>
  `;
}

/* RESULTS */
async function renderResultsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  allProducts = await fetchProducts();

  const query = getStoredQuery() || "ürün";
  const products = searchProducts(query);

  if (!products.length) {
    grid.innerHTML = `<p class="empty-state">Ürün bulunamadı</p>`;
    return;
  }

  grid.innerHTML = products.map(createProductCard).join("");
}

/* HOME */
function initHomePage() {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const loadingBox = document.getElementById("loadingBox");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const query = input.value.trim();
    if (!query) return;

    setStoredQuery(query);

    if (loadingBox) loadingBox.classList.remove("hidden");

    setTimeout(() => {
      window.location.href = "results.html";
    }, 800);
  });

  /* QUICK PROMPTS */
  document.querySelectorAll(".prompt-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const query = btn.dataset.query;

      input.value = query;
      setStoredQuery(query);

      if (loadingBox) loadingBox.classList.remove("hidden");

      setTimeout(() => {
        window.location.href = "results.html";
      }, 800);
    });
  });
}

/* INIT */
document.addEventListener("DOMContentLoaded", async () => {
  initHomePage();
  await renderResultsPage();
});