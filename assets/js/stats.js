document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("stats-container");
  if (!container) return;

  const sources = [
    { key: "games", label: "🎮 Jeux Vidéo", url: "/Collec/games/data.json", groupKey: "Platform", color: "#89b4fa" },
    { key: "books", label: "📚 Livres", url: "/Collec/books/data.json", groupKey: "Genre", color: "#f9e2af" },
    { key: "music", label: "💿 Musique", url: "/Collec/music/data.json", groupKey: "Style", color: "#a6e3a1" }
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

        // Comptage par sous-catégorie (Plateforme, Genre ou Style)
        const breakdown = {};
        list.forEach((item) => {
          const val = (item[src.groupKey] || "Autre").trim();
          breakdown[val] = (breakdown[val] || 0) + 1;
        });

        // Tri décroissant par nombre d'articles
        const sortedBreakdown = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);

        return { ...src, total: list.length, breakdown: sortedBreakdown };
      })
    );

    const grandTotal = results.reduce((acc, item) => acc + item.total, 0);

    // Génération de l'affichage HTML
    let html = `
      <div style="text-align: center; margin-bottom: 1.5rem;">
        <span style="background: #181825; border: 1px solid #313244; padding: 0.6rem 1.2rem; border-radius: 20px; font-size: 1.1rem; color: #cdd6f4;">
          📦 Total de la collection : <strong style="color: #cba6f7;">${grandTotal} articles</strong>
        </span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.2rem;">
    `;

    results.forEach((cat) => {
      const badgesHtml = cat.breakdown
        .map(
          ([name, count]) =>
            `<span style="background: #181825; border: 1px solid #313244; padding: 0.25rem 0.6rem; border-radius: 6px; font-size: 0.85rem; color: #cdd6f4;">
              ${name} <strong style="color: ${cat.color};">${count}</strong>
            </span>`
        )
        .join("");

      html += `
        <div style="background: #1e1e2e; border: 1px solid #313244; border-radius: 12px; padding: 1.2rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #313244; padding-bottom: 0.6rem; margin-bottom: 0.8rem;">
            <span style="font-weight: bold; font-size: 1.1rem; color: #cdd6f4;">${cat.label}</span>
            <span style="font-size: 1.3rem; font-weight: bold; color: ${cat.color};">${cat.total}</span>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
            ${badgesHtml}
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<p style="color: #f38ba8; text-align: center;">Impossible de charger les statistiques.</p>`;
  }
});
