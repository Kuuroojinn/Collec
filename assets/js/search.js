// Force l'adaptation mobile (viewport) si la balise est absente du HTML
if (!document.querySelector('meta[name="viewport"]')) {
  const meta = document.createElement("meta");
  meta.name = "viewport";
  meta.content = "width=device-width, initial-scale=1.0";
  document.head.appendChild(meta);
}

document.addEventListener("DOMContentLoaded", function () {
  const tableContainer = document.getElementById("table-container");
  const backBtn = document.querySelector(".back");
  if (!tableContainer) return;

  // 1. Création de la barre horizontale (Bouton Go Back + Recherche + Compteur)
  const topBar = document.createElement("div");
  topBar.style.cssText = `
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  `;

  if (backBtn) {
    backBtn.style.margin = "0";
    backBtn.style.flexShrink = "0";
    backBtn.parentNode.insertBefore(topBar, backBtn);
    topBar.appendChild(backBtn);
  } else {
    tableContainer.parentNode.insertBefore(topBar, tableContainer);
  }

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "🔎 Rechercher un titre, artiste, auteur, code, état...";
  searchInput.style.cssText = `
    flex: 1;
    min-width: 220px;
    padding: 10px 16px;
    border-radius: 8px;
    border: 1px solid #45475a;
    background-color: #181825;
    color: #cdd6f4;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
  `;

  searchInput.addEventListener("focus", () => (searchInput.style.borderColor = "#89b4fa"));
  searchInput.addEventListener("blur", () => (searchInput.style.borderColor = "#45475a"));

  const counterBadge = document.createElement("span");
  counterBadge.style.cssText = `
    background-color: #313244;
    color: #89b4fa;
    padding: 10px 14px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 0.9rem;
    white-space: nowrap;
    flex-shrink: 0;
  `;

  topBar.appendChild(searchInput);
  topBar.appendChild(counterBadge);

  // 2. Ajout des libellés de colonnes et détection des cellules vides pour le mode mobile
  function prepareMobileCards(table) {
    const headers = Array.from(table.querySelectorAll("th")).map((th) => th.innerText.trim());
    const rows = Array.from(table.querySelectorAll("tr")).filter((r) => r.querySelector("td"));

    rows.forEach((row) => {
      const cells = row.querySelectorAll("td");
      cells.forEach((td, index) => {
        // Associe le nom de la colonne (ex: "Platform", "State", "ISBN")
        if (headers[index]) {
          td.setAttribute("data-label", headers[index]);
        }
        // Marque la cellule comme vide si elle n'a ni texte ni image valide
        const hasText = td.innerText.trim() !== "";
        const img = td.querySelector("img");
        const hasValidImg = img && img.getAttribute("src") && img.getAttribute("src").trim() !== "";

        if (!hasText && !hasValidImg) {
          td.classList.add("empty-cell");
        }
      });
    });
  }

  // 3. Fonction de filtrage en temps réel
  function filterTable() {
    const table = tableContainer.querySelector("table");
    if (!table) return;

    const query = searchInput.value.toLowerCase().trim();
    const rows = Array.from(table.querySelectorAll("tr")).filter((r) => r.querySelector("td"));
    let visibleCount = 0;

    rows.forEach((row) => {
      const text = row.innerText.toLowerCase();
      if (text.includes(query)) {
        row.style.display = "";
        visibleCount++;
      } else {
        row.style.display = "none";
      }
    });

    counterBadge.innerText = `${visibleCount} / ${rows.length}`;
  }

  searchInput.addEventListener("input", filterTable);

  // 4. Observe l'arrivée des données JSON
  const observer = new MutationObserver(() => {
    const table = tableContainer.querySelector("table");
    if (table) {
      prepareMobileCards(table);
      filterTable();
      observer.disconnect();
    }
  });

  observer.observe(tableContainer, { childList: true, subtree: true });
});
