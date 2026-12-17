document.addEventListener("DOMContentLoaded", function () {
  const tableContainer = document.getElementById("table-container");
  if (!tableContainer) return;

  // 1. Création de la barre de recherche et du compteur
  const searchWrapper = document.createElement("div");
  searchWrapper.style.cssText = `
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  `;

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "🔎 Rechercher un titre, artiste, auteur, code, état...";
  searchInput.style.cssText = `
    flex: 1;
    min-width: 250px;
    padding: 12px 16px;
    border-radius: 8px;
    border: 1px solid #45475a;
    background-color: #181825;
    color: #cdd6f4;
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s;
  `;

  searchInput.addEventListener("focus", () => searchInput.style.borderColor = "#89b4fa");
  searchInput.addEventListener("blur", () => searchInput.style.borderColor = "#45475a");

  const counterBadge = document.createElement("span");
  counterBadge.style.cssText = `
    background-color: #313244;
    color: #89b4fa;
    padding: 8px 14px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 0.95rem;
    white-space: nowrap;
  `;

  searchWrapper.appendChild(searchInput);
  searchWrapper.appendChild(counterBadge);
  tableContainer.parentNode.insertBefore(searchWrapper, tableContainer);

  // 2. Fonction de filtrage en temps réel
  function filterTable() {
    const table = tableContainer.querySelector("table");
    if (!table) return;

    const query = searchInput.value.toLowerCase().trim();
    const rows = Array.from(table.querySelectorAll("tr")).slice(1); // Ignore l'en-tête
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

  // 3. Bonus : Tri alphabétique/numérique au clic sur les en-têtes
  function enableSorting(table) {
    const headers = table.querySelectorAll("th");
    headers.forEach((th, colIndex) => {
      if (th.innerText.toLowerCase().includes("photo")) return; // Pas de tri sur la colonne image
      th.style.cursor = "pointer";
      th.title = "Cliquer pour trier";
      let asc = true;

      th.addEventListener("click", () => {
        const tbody = table.querySelector("tbody") || table;
        const rows = Array.from(tbody.querySelectorAll("tr")).filter(r => r.querySelector("td"));

        rows.sort((a, b) => {
          const valA = a.children[colIndex].innerText.trim();
          const valB = b.children[colIndex].innerText.trim();
          return asc
            ? valA.localeCompare(valB, "fr", { numeric: true })
            : valB.localeCompare(valA, "fr", { numeric: true });
        });

        asc = !asc;
        rows.forEach((row) => tbody.appendChild(row));
      });
    });
  }

  // 4. Observe l'arrivée des données JSON pour initialiser le compteur et le tri
  const observer = new MutationObserver(() => {
    const table = tableContainer.querySelector("table");
    if (table) {
      filterTable();
      enableSorting(table);
      observer.disconnect();
    }
  });

  observer.observe(tableContainer, { childList: true, subtree: true });
});
