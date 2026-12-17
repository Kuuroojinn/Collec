// Force l'adaptation mobile réelle sur toutes les pages de listing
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

  // Si le bouton Go back existe, on l'intègre à gauche de cette barre
  if (backBtn) {
    backBtn.style.margin = "0";
    backBtn.style.flexShrink = "0";
    backBtn.parentNode.insertBefore(topBar, backBtn);
    topBar.appendChild(backBtn);
  } else {
    tableContainer.parentNode.insertBefore(topBar, tableContainer);
  }

  // Champ de recherche au centre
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

  // Badge compteur à droite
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

  // 2. Fonction de filtrage en temps réel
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

  // 3. Observe l'arrivée des données JSON pour initialiser le compteur
  const observer = new MutationObserver(() => {
    const table = tableContainer.querySelector("table");
    if (table) {
      filterTable();
      observer.disconnect();
    }
  });

  observer.observe(tableContainer, { childList: true, subtree: true });
});
