import json
import os
import re
import urllib.request
import urllib.error

FILES = {
    "🎮 Jeux (games/data.json)": "games/data.json",
    "📚 Livres (books/data.json)": "books/data.json",
    "💿 Musique (music/data.json)": "music/data.json",
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

def check_url(url):
    if not url or not url.startswith("http"):
        return False, "URL absente ou invalide"
    
    # Tente d'abord une requête HEAD (rapide)
    try:
        req = urllib.request.Request(url, method="HEAD", headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            if resp.status < 400:
                return True, resp.status
    except Exception:
        pass

    # Si HEAD est bloqué (ex: Amazon/Fnac), tente un GET léger
    try:
        req = urllib.request.Request(url, method="GET", headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            return resp.status < 400, resp.status
    except urllib.error.HTTPError as e:
        return False, f"Erreur HTTP {e.code}"
    except Exception as e:
        return False, "Lien inaccessible / Timeout"

def main():
    broken_report = []

    for label, filepath in FILES.items():
        if not os.path.exists(filepath):
            continue

        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)

        items = data if isinstance(data, list) else data.get(filepath.split("/")[0], [])
        category_errors = []

        for item in items:
            title = (item.get("Title") or "").strip()
            if not title:
                continue  # Ignore les modèles vides

            photo_html = item.get("Photo", "")
            match = re.search(r"src=['\"]([^'\"]+)['\"]", photo_html)
            url = match.group(1).strip() if match else ""

            is_valid, reason = check_url(url)
            if not is_valid:
                category_errors.append(f"- **{title}** : `{reason}` ({url or 'aucune image'})")

        if category_errors:
            broken_report.append(f"### {label}\n" + "\n".join(category_errors))

    if broken_report:
        with open("broken_images.md", "w", encoding="utf-8") as out:
            out.write("Voici la liste des articles dont l'image ne répond plus :\n\n")
            out.write("\n\n".join(broken_report))
        print("❌ Images cassées détectées.")
    else:
        print("✅ Toutes les images sont valides !")

if __name__ == "__main__":
    main()
