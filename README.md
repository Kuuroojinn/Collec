# My collections 

<style> 
  .cat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }
  .cat-card {
    background: #1e1e2e;
    border: 1px solid #313244;
    border-radius: 12px;
    padding: 1.5rem;
    text-align: center;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    box-shadow: 0 4px 6px rgba(0,0,0,0.15);
  }

  .cat-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.3);
    border-color: #89b4fa;
  }
  .cat-icon {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    display: block;
  }
  .cat-card > a {
    display: block;
    font-size: 1.3rem;
    font-weight: bold;
    color: #cdd6f4 !important;
    text-decoration: none;
    margin-bottom: 0.8rem;
  }
  .cat-card > a:hover {
    color: #89b4fa !important;
  }
  .sub-links{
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

<div class="cat-grid">

<div class="cat-card">
  <span class="cat-icon">🎮</span>
  <a href="games/games.html"> Games </a>
</div>

<div class="cat-card">
  <span class="cat-icon">📚</span>
  <a href="books/books.html"> Books </a>
</div>

<div class="cat-card">
  <span class="cat-icon">🎶</span>
  <a href="music/music.html">Music</a>
</div>
</div>



<div id="stats-container" style="margin-top: 2rem;"></div>
<script src="/Collec/assets/js/stats.js"></script>
<link rel="manifest" href="/Collec/manifest.json">
[//] #(<script>)
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/Collec/sw.js");
  }
</script>


