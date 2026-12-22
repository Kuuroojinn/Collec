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
