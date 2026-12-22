document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("stats-container");
  if (!container) return;

  const sources = [
    { key: "games", label: "🎮 Jeux Vidéo", badge: "Jeu", url: "/Collec/games/data.json", groupKey: "Platform", subKey: "Platform", color: "#89b4fa" },
    { key: "books", label: "📚 Livres", badge: "Livre", url: "/Collec/books/data.json", groupKey: "Genre", subKey: "Author", color: "#f9e2af" },
    { key: "music", label: "💿 Musique", badge: "CD", url: "/Collec/music/data.json", groupKey: "Style", subKey: "Artist", color: "#a6e3a1" }
  ];

  container.innerHTML = `<p style="color: #a6adc8; text-align: center;">Chargement des statistiques...</p>`;

  try {
    const results = await Promise.all(
      sources.map(async (src) => {
        const res = await fetch(src.url);
        const data = await res.json();
        const list = (Array.isArray(data) ? data : data[src.key] || []).filter(
          (item) => item.Title && item.Title.trim() !== ""
        );

        const breakdown = {};
        list.forEach((item) => {
          const val = (item[src.groupKey] || "Autre").trim();
          breakdown[val] = (breakdown[val] || 0) + 1;
        });

        const sortedBreakdown = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
        const maxCount = sortedBreakdown.length > 0 ? sortedBreakdown[0][1] : 1;

        // Récupère les 2 derniers éléments ajoutés à la fin du fichier JSON
        const recentItems = list.slice(-2).reverse().map((item) => ({
          photo: item.Photo || "",
          title: item.Title,
          detail: item[src.subKey] || "",
          badge: src.badge,
          color: src.color
        }));

        return { ...src, total: list.length, breakdown: sortedBreakdown, maxCount, recentItems };
      })
    );

    const grandTotal = results.reduce((acc, item) => acc + item.total, 0);
    const allRecent = results.flatMap((r) => r.recentItems);

    // 1. Compteur global
    let html = `
      <div style="text-align: center; margin-bottom: 1.5rem;">
        <span style="background: #181825; border: 1px solid #313244; padding: 0.6rem 1.2rem; border-radius: 20px; font-size: 1.1rem; color: #cdd6f4;">
          📦 Total de la collection : <strong style="color: #cba6f7;">${grandTotal} articles</strong>
        </span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.2rem; margin-bottom: 2rem;">
    `;

    // 2. Cartes avec barres de répartition proportionnelles
    results.forEach((cat) => {
      const barsHtml = cat.breakdown
        .map(([name, count]) => {
          const pct = Math.round((count / cat.maxCount) * 100);
          return `
            <div style="margin-bottom: 0.55rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 2px;">
                <span style="color: #cdd6f4;">${name}</span>
                <strong style="color: ${cat.color};">${count}</strong>
              </div>
              <div style="background: #181825; border-radius: 4px; height: 6px; overflow: hidden;">
                <div style="background: ${cat.color}; width: ${pct}%; height: 100%; border-radius: 4px;"></div>
              </div>
            </div>
          `;
        })
        .join("");

      html += `
        <div style="background: #1e1e2e; border: 1px solid #313244; border-radius: 12px; padding: 1.2rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #313244; padding-bottom: 0.6rem; margin-bottom: 0.9rem;">
            <span style="font-weight: bold; font-size: 1.1rem; color: #cdd6f4;">${cat.label}</span>
            <span style="font-size: 1.3rem; font-weight: bold; color: ${cat.color};">${cat.total}</span>
          </div>
          <div>${barsHtml}</div>
        </div>
      `;
    });

    html += `</div>`;

    // 3. Section "Derniers ajouts"
    if (allRecent.length > 0) {
      html += `
        <div style="background: #1e1e2e; border: 1px solid #313244; border-radius: 12px; padding: 1.2rem;">
          <h3 style="margin-top: 0; margin-bottom: 1rem; color: #cdd6f4; font-size: 1.1rem; border-bottom: 1px solid #313244; padding-bottom: 0.5rem;">
            🆕 Derniers ajouts dans la collection
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem;">
            ${allRecent
              .map(
                (item) => `
                <div style="background: #181825; border: 1px solid #313244; border-radius: 8px; padding: 0.8rem; text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
                  <div style="margin-bottom: 0.5rem;">
                    <span style="background: #313244; color: ${item.color}; font-size: 0.72rem; font-weight: bold; padding: 2px 8px; border-radius: 10px; text-transform: uppercase;">
                      ${item.badge}
                    </span>
                  </div>
                  <div style="display: flex; justify-content: center; align-items: center; min-height: 110px; margin-bottom: 0.5rem;">
                    ${item.photo}
                  </div>
                  <div>
                    <div style="font-size: 0.85rem; font-weight: bold; color: #cdd6f4; line-height: 1.2;">${item.title}</div>
                    ${item.detail ? `<div style="font-size: 0.75rem; color: #a6adc8; margin-top: 2px;">${item.detail}</div>` : ""}
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<p style="color: #f38ba8; text-align: center;">Impossible de charger les statistiques.</p>`;
  }

  // Barre de navigation sur les pages Markdown
(function() {
  if (document.querySelector("nav")) return;
  const path = window.location.pathname.toLowerCase();
  const navLinks = [
    { label: "🏠 Accueil", href: "/Collec/", active: path === "/collec/" || path.endsWith("/index.html") },
    { label: "🎮 Jeux", href: "/Collec/games/games.html", active: path.includes("/games/") },
    { label: "📚 Livres", href: "/Collec/books/books.html", active: path.includes("/books/") },
    { label: "💿 Musique", href: "/Collec/music/music.html", active: path.includes("/music/") }
  ];

  const navbar = document.createElement("nav");
  navbar.style.cssText = "display: flex; justify-content: center; gap: 0.6rem; flex-wrap: wrap; background-color: #181825; border-bottom: 1px solid #313244; padding: 0.7rem 1rem; margin-bottom: 1.5rem; border-radius: 10px;";
  navbar.innerHTML = navLinks.map(l => `<a href="${l.href}" style="padding: 6px 14px; border-radius: 8px; font-size: 0.9rem; font-weight: 600; text-decoration: none; background-color: ${l.active ? "#313244" : "transparent"}; color: ${l.active ? "#89b4fa" : "#a6adc8"}; border: 1px solid ${l.active ? "#45475a" : "transparent"};">${l.label}</a>`).join("");

  const mainContainer = document.querySelector(".markdown-body") || document.body;
  mainContainer.insertBefore(navbar, mainContainer.firstChild);
})();

});
