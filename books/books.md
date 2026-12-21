# List of Books

<style>
  .books-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }
  .book-card {
    background: #1e1e2e;
    border: 1px solid #313244;
    border-radius: 12px;
    padding: 1.5rem;
    text-align: center;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
  }
  .book-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
    border-color: #89b4fa;
  }
  .book-icon {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    display: block;
  }
  .book-card > a {
    display: block;
    font-size: 1.3rem;
    font-weight: bold;
    color: #cdd6f4 !important;
    text-decoration: none;
    margin-bottom: 0.8rem;
  }
  .book-card > a:hover {
    color: #89b4fa !important;
  }
  .sub-links {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px solid #313244;
  }
  .sub-links a {
    background: #313244;
    color: #a6adc8 !important;
    padding: 0.35rem 0.85rem;
    border-radius: 20px;
    font-size: 0.85rem;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
  }
  .sub-links a:hover {
    background: #89b4fa;
    color: #11111b !important;
  }
</style>

<div class="books-grid">

  <!-- Carte Mangas -->
  <div class="book-card">
    <span class="book-icon">🇯🇵</span>
    <a href="mangas/mangas.html">Mangas</a>
    <div class="sub-links">
      <a href="mangas/shonens/shonens.html">Shonens</a>
      <a href="mangas/seinens/seinens.html">Seinens</a>
    </div>
  </div>

  <!-- Carte Comics -->
  <div class="book-card">
    <span class="book-icon">🦸</span>
    <a href="comics/comics.html">Comics</a>
    <div class="sub-links">
      <a href="comics/marvel/marvel.html">Marvel</a>
      <a href="comics/dc/dc.html">DC</a>
    </div>
  </div>

  <!-- Carte Romans -->
  <div class="book-card">
    <span class="book-icon">🔍</span>
    <a href="romans/romans.html">Romans</a>
  </div>

  <!-- Carte BD -->
  <div class="book-card">
    <span class="book-icon">💬</span>
    <a href="bd/bd.html">BD</a>
  </div>

  <!-- Carte Docus -->
  <div class="book-card">
    <span class="book-icon">🏛️</span>
    <a href="docus/docus.html">Docus</a>
  </div>

  <!-- Carte All -->
  <div class="book-card">
    <span class="book-icon">📖</span>
    <a href="all/all.html">All</a>
  </div>

  <!-- Carte sagas -->
  <div class="book-card">
    <span class="book-icon">📜</span>
    <a href="sagas/sagas.html">Sagas</a>
  </div>

</div>
