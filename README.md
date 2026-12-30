# Collec

A lightweight, static web application designed to manage, track, and browse personal collections (video games, books, and music) from any device, anywhere—including offline.

🌐 **Live Site:** [kuuroojinn.github.io/Collec](https://kuuroojinn.github.io/Collec)

## About the Project
Collec was built as a zero-backend, easy-to-maintain personal catalog. Instead of relying on heavy databases or third-party tracking apps, the entire collection is stored in simple JSON files directly inside this repository and rendered dynamically on the web. 

Key features include:
* **Multi-category tracking:** Dedicated sections for Video Games (by console), Books (by genre and saga), and Music (by style).
* **Instant search & views:** Real-time filtering, random item picker, and toggleable table/shelf grid views.
* **Mobile-ready & Offline (PWA):** Responsive card layouts on smartphones with offline caching for checking your collection on the go.
* **Live Dashboard:** Automatic collection statistics and recent additions counter on the home page.

## Tech Stack
* **Hosting & Build:** GitHub Pages (Jekyll)
* **Frontend:** HTML5, SCSS/CSS3, Vanilla JavaScript, Progressive Web App (Service Worker + Manifest)
* **Data Storage:** Flat JSON files (`data.json` per category)
* **Automation:** GitHub Actions & Python (scheduled daily JSON backups with rolling retention & automated broken image checker)

> [!WARNING] 
> **Self-Hosting Notice:** This repository is tailored for my personal setup. If you fork or clone this project to use it for your own collection, you will need to update hardcoded repository paths (`/Collec/`) and GitHub Pages URLs across the stylesheets, scripts, and PWA manifest to make it functional.

## License
This project is free to use, copy, modify, and distribute by anyone for **non-commercial purposes only** (inspired by [CC BY-NC 4.0](https://creativecommons.org)). Attribution is not required, but selling this code or any derivative work is strictly prohibited.
