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
  searchInput.placeholder = "🔎 Search for a title, an artist...";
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

   // 5. Bouton "Tirage au sort" (pioche parmi les lignes visibles du tableau)
  const randomBtn = document.createElement("button");
  randomBtn.type = "button";
  randomBtn.innerText = "🎲 Hasard";
  randomBtn.title = "Choisir un élément au hasard dans cette liste";
  randomBtn.style.cssText = `
    background-color: #cba6f7;
    color: #11111b;
    border: none;
    padding: 10px 14px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 0.9rem;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.15s ease, background-color 0.2s;
  `;
  randomBtn.onmouseover = () => (randomBtn.style.backgroundColor = "#b4befe");
  randomBtn.onmouseout = () => (randomBtn.style.backgroundColor = "#cba6f7");

  topBar.appendChild(randomBtn);

  // Création de la fenêtre modale (popup) pour afficher le résultat
  const modal = document.createElement("div");
  modal.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(17, 17, 27, 0.85);
    z-index: 9999;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  `;

  modal.innerHTML = `
    <div style="background: #1e1e2e; border: 2px solid #cba6f7; border-radius: 14px; padding: 1.8rem; max-width: 380px; width: 100%; text-align: center; box-shadow: 0 12px 30px rgba(0,0,0,0.5);">
      <div style="font-size: 0.9rem; color: #cba6f7; font-weight: bold; margin-bottom: 0.8rem; text-transform: uppercase;">🎲 Sélection aléatoire</div>
      <div id="randomResultContent" style="margin-bottom: 1.5rem; color: #cdd6f4;"></div>
      <div style="display: flex; gap: 0.8rem; justify-content: center;">
        <button id="rerollBtn" style="background: #89b4fa; color: #11111b; border: none; padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: bold; cursor: pointer;">🔄 Relancer</button>
        <button id="closeModalBtn" style="background: #313244; color: #cdd6f4; border: none; padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: bold; cursor: pointer;">Fermer</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  function pickRandomItem() {
    const table = tableContainer.querySelector("table");
    if (!table) return;

    const visibleRows = Array.from(table.querySelectorAll("tr")).filter(
      (r) => r.querySelector("td") && r.style.display !== "none"
    );

    if (visibleRows.length === 0) {
      return alert("Aucun élément visible dans la liste pour effectuer un tirage !");
    }

    const chosenRow = visibleRows[Math.floor(Math.random() * visibleRows.length)];
    const cells = Array.from(chosenRow.querySelectorAll("td"));

    // Récupère l'image (1ère colonne), le titre (2ème) et les infos complémentaires
    const imgHtml = cells[0] ? cells[0].innerHTML : "";
    const titleText = cells[1] ? cells[1].innerText.trim() : "";
    const extraInfos = cells
      .slice(2)
      .filter((td) => td.innerText.trim() !== "")
      .map((td) => `<span style="background: #181825; border: 1px solid #313244; padding: 3px 8px; border-radius: 6px; font-size: 0.85rem;">${td.innerText.trim()}</span>`)
      .join(" ");

    document.getElementById("randomResultContent").innerHTML = `
      <div style="margin-bottom: 1rem; display: flex; justify-content: center;">${imgHtml}</div>
      <div style="font-size: 1.25rem; font-weight: bold; color: #89b4fa; margin-bottom: 0.8rem;">${titleText}</div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; justify-content: center;">${extraInfos}</div>
    `;
    modal.style.display = "flex";
  }

  randomBtn.addEventListener("click", pickRandomItem);
  document.getElementById("rerollBtn").addEventListener("click", pickRandomItem);
  document.getElementById("closeModalBtn").addEventListener("click", () => (modal.style.display = "none"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
    // 6. Mode "Étagère" (Grille de jaquettes/pochettes)
  const shelfBtn = document.createElement("button");
  shelfBtn.type = "button";
  shelfBtn.innerText = "🖼️ Étagère";
  shelfBtn.title = "Basculer entre la vue tableau et la grille de jaquettes";
  shelfBtn.style.cssText = `
    background-color: #89b4fa;
    color: #11111b;
    border: none;
    padding: 10px 14px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 0.9rem;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    transition: background-color 0.2s;
  `;
  topBar.appendChild(shelfBtn);

  const shelfContainer = document.createElement("div");
  shelfContainer.style.cssText = `
    display: none;
    grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
    gap: 1.2rem;
    margin-top: 1.2rem;
  `;
  tableContainer.parentNode.insertBefore(shelfContainer, tableContainer.nextSibling);

  let isShelfMode = false;

  function renderShelf() {
    const table = tableContainer.querySelector("table");
    if (!table) return;

    const visibleRows = Array.from(table.querySelectorAll("tr")).filter(
      (r) => r.querySelector("td") && r.style.display !== "none"
    );

    shelfContainer.innerHTML = visibleRows
      .map((row) => {
        const cells = row.querySelectorAll("td");
        const imgHtml = cells[0]?.innerHTML || "";
        const title = cells[1]?.innerText.trim() || "";
        // Récupère la 3ème colonne (souvent Plateforme, Genre ou Année) en sous-titre
        const subInfo = cells[2]?.innerText.trim() || "";

        return `
          <div style="background: #181825; border: 1px solid #313244; border-radius: 10px; padding: 0.8rem; text-align: center; display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.2s, border-color 0.2s;"
               onmouseover="this.style.transform='translateY(-4px)'; this.style.borderColor='#89b4fa';"
               onmouseout="this.style.transform='none'; this.style.borderColor='#313244';">
            <div style="display: flex; justify-content: center; align-items: center; min-height: 140px; margin-bottom: 0.6rem;">
              ${imgHtml}
            </div>
            <div>
              <div style="font-size: 0.88rem; font-weight: bold; color: #cdd6f4; line-height: 1.25; margin-bottom: 0.3rem;">${title}</div>
              ${subInfo ? `<span style="display: inline-block; background: #313244; color: #89b4fa; font-size: 0.75rem; padding: 2px 8px; border-radius: 10px;">${subInfo}</span>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  shelfBtn.addEventListener("click", () => {
    isShelfMode = !isShelfMode;
    if (isShelfMode) {
      renderShelf();
      tableContainer.style.display = "none";
      shelfContainer.style.display = "grid";
      shelfBtn.innerText = "📋 Tableau";
      shelfBtn.style.backgroundColor = "#f9e2af";
    } else {
      shelfContainer.style.display = "none";
      tableContainer.style.display = "block";
      shelfBtn.innerText = "🖼️ Étagère";
      shelfBtn.style.backgroundColor = "#89b4fa";
    }
  });

  // Met à jour la grille en temps réel quand on tape dans la barre de recherche
  searchInput.addEventListener("input", () => {
    if (isShelfMode) renderShelf();
  });

    // 7. Barre de navigation globale discrète en haut de la page
  const path = window.location.pathname.toLowerCase();
  const navLinks = [
    { label: "🏠 Accueil", href: "/Collec/", active: path === "/collec/" || path.endsWith("/index.html") },
    { label: "🎮 Jeux", href: "/Collec/games/games.html", active: path.includes("/games/") },
    { label: "📚 Livres", href: "/Collec/books/books.html", active: path.includes("/books/") },
    { label: "💿 Musique", href: "/Collec/music/music.html", active: path.includes("/music/") }
  ];

  const navbar = document.createElement("nav");
  navbar.style.cssText = `
    display: flex;
    justify-content: center;
    gap: 0.6rem;
    flex-wrap: wrap;
    background-color: #181825;
    border-bottom: 1px solid #313244;
    padding: 0.7rem 1rem;
    margin-bottom: 1rem;
  `;

  navbar.innerHTML = navLinks
    .map(
      (link) => `
      <a href="${link.href}" style="
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 600;
        text-decoration: none;
        background-color: ${link.active ? "#313244" : "transparent"};
        color: ${link.active ? "#89b4fa" : "#a6adc8"};
        border: 1px solid ${link.active ? "#45475a" : "transparent"};
        transition: all 0.2s;
      ">${link.label}</a>
    `
    )
    .join("");

  document.body.insertBefore(navbar, document.body.firstChild);

  // 8. Badges d'état discrets dans le tableau (CIB, Loose, Hard, Soft...)
  const badgeStyles = {
    "cib": "background: rgba(166, 227, 161, 0.12); color: #a6e3a1; border: 1px solid rgba(166, 227, 161, 0.3);",
    "sealed": "background: rgba(203, 166, 247, 0.12); color: #cba6f7; border: 1px solid rgba(203, 166, 247, 0.3);",
    "loose": "background: rgba(250, 179, 135, 0.12); color: #fab387; border: 1px solid rgba(250, 179, 135, 0.3);",
    "boxed": "background: rgba(249, 226, 175, 0.12); color: #f9e2af; border: 1px solid rgba(249, 226, 175, 0.3);",
    "hard": "background: rgba(137, 180, 250, 0.12); color: #89b4fa; border: 1px solid rgba(137, 180, 250, 0.3);",
    "semi-soft": "background: rgba(148, 226, 213, 0.12); color: #94e2d5; border: 1px solid rgba(148, 226, 213, 0.3);",
    "soft": "background: rgba(166, 173, 200, 0.12); color: #a6adc8; border: 1px solid rgba(166, 173, 200, 0.3);"
  };

  const badgeObserver = new MutationObserver(() => {
    const table = tableContainer.querySelector("table");
    if (!table) return;

    table.querySelectorAll("td").forEach((td) => {
      const val = td.innerText.trim().toLowerCase();
      if (badgeStyles[val]) {
        td.innerHTML = `<span style="${badgeStyles[val]} padding: 2px 9px; border-radius: 6px; font-size: 0.82rem; font-weight: 600; display: inline-block;">${td.innerText.trim()}</span>`;
      }
    });
    badgeObserver.disconnect();
  });

  badgeObserver.observe(tableContainer, { childList: true, subtree: true });

    // 7. Bouton flottant "Haut de page"
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.type = "button";
  scrollTopBtn.innerText = "⬆️";
  scrollTopBtn.title = "Remonter en haut de la page";
  scrollTopBtn.style.cssText = `
    display: none;
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background-color: #313244;
    color: #cdd6f4;
    border: 1px solid #45475a;
    font-size: 1.2rem;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    z-index: 999;
    transition: background-color 0.2s, transform 0.2s;
  `;

  scrollTopBtn.onmouseover = () => {
    scrollTopBtn.style.backgroundColor = "#89b4fa";
    scrollTopBtn.style.color = "#11111b";
    scrollTopBtn.style.transform = "translateY(-3px)";
  };
  scrollTopBtn.onmouseout = () => {
    scrollTopBtn.style.backgroundColor = "#313244";
    scrollTopBtn.style.color = "#cdd6f4";
    scrollTopBtn.style.transform = "none";
  };

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    scrollTopBtn.style.display = window.scrollY > 350 ? "block" : "none";
  });

  document.body.appendChild(scrollTopBtn);




  observer.observe(tableContainer, { childList: true, subtree: true });
});
