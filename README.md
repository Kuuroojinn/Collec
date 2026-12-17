# My collections 

WORK IN PROGRESS
Should allow to manage a library of games/books/anything with very simple maintenance.
I was using markdown in the beginning, but didn't like that solution, so I switched to a JSON database to make it more simple.
The github pages are taking the information directly from the JSON file so I don't need to modify each page every time.

> [!NOTE]
> This project is a bit far from being finished, so you might encounter some errors
> Such as : bad links, typo errors, visual glitches, etc
> Feel free to submit an issue if you want, it'll help me keeps things clean


| Games | Books | Music |
| --- | --- | --- |
| [<img src="img/controller.png" width="100">](games/games.md)   | [<img src="img/books.png" width="100">](books/books.md) | [<img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Music_logo.png" width="100">](music/music.md)

<div id="stats-container" style="margin-top: 2rem;"></div>
<script src="/Collec/assets/js/stats.js"></script>
<link rel="manifest" href="/Collec/manifest.json">
<script>
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/Collec/sw.js");
  }
</script>


