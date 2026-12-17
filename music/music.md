# List of music albums

<style>
  .music-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }
  .music-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #1e1e2e;
    border: 1px solid #313244;
    border-radius: 12px;
    padding: 1.8rem 1rem;
    text-align: center;
    text-decoration: none !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
  }
  .music-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
    border-color: #a6e3a1;
  }
  .music-icon {
    font-size: 3rem;
    margin-bottom: 0.6rem;
    display: block;
  }
  .music-title {
    font-size: 1.25rem;
    font-weight: bold;
    color: #cdd6f4;
    transition: color 0.2s;
  }
  .music-card:hover .music-title {
    color: #a6e3a1;
  }
  .music-card.all-card {
    border-color: #45475a;
    background: linear-gradient(145deg, #1e1e2e, #252538);
  }
</style>

<div class="music-grid">

  <a href="rapfr/rapfr.html" class="music-card">
    <span class="music-icon">🇫🇷🎤</span>
    <span class="music-title">French Rap</span>
  </a>

  <a href="hiphop/hiphop.html" class="music-card">
    <span class="music-icon">🎧</span>
    <span class="music-title">Hip-Hop</span>
  </a>

  <a href="metal/metal.html" class="music-card">
    <span class="music-icon">🤘</span>
    <span class="music-title">Metal</span>
  </a>

  <a href="rock/rock.html" class="music-card">
    <span class="music-icon">🎸</span>
    <span class="music-title">Rock</span>
  </a>

  <a href="reggae/reggae.html" class="music-card">
    <span class="music-icon">🇯🇲</span>
    <span class="music-title">Reggae</span>
  </a>

  <a href="electro/electro.html" class="music-card">
    <span class="music-icon">🎛️</span>
    <span class="music-title">Electro</span>
  </a>

  <a href="other/other.html" class="music-card">
    <span class="music-icon">🎵</span>
    <span class="music-title">Other</span>
  </a>

  <a href="all/all.html" class="music-card all-card">
    <span class="music-icon">💿</span>
    <span class="music-title">All</span>
  </a>

</div>
