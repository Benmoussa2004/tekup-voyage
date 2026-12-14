# Tekup Voyage

Site web statique pour l'agence de voyage tunisienne **Tekup Voyage**, réalisé dans le cadre d'un projet universitaire à **TEK-UP University**.

## Description

Tekup Voyage est une vitrine statique moderne permettant de consulter des vols au départ de la Tunisie (Tunis, Monastir, Djerba, Sfax), découvrir des offres promotionnelles, explorer des destinations populaires, consulter des formules Omra & Hajj, parcourir les services complémentaires et effectuer une demande de réservation par formulaire ou via WhatsApp.

## Aperçu des pages

- **Accueil (`index.html`)** : présentation de l'agence, moteur de recherche rapide de vols (méthode GET vers `vols.html`), aperçu de 3 offres, 4 destinations populaires, engagements qualité et avis clients.
- **Vols (`vols.html`)** : tableau inspiré des panneaux d'affichage d'aéroport alimenté dynamiquement via `fetch()` depuis `data/vols.json`, avec filtres multi-critères, tri par prix ou horaire et bouton de réservation WhatsApp pré-rempli.
- **Offres (`offres.html`)** : 6 promotions saisonnières avec pourcentage de réduction, ancien/nouveau tarif et lien vers la demande d'offre.
- **Destinations (`destinations.html`)** : 8 fiches destinations (Istanbul, Paris, Rome, Dubaï, Le Caire, Marseille, Madrid, Londres) avec meilleure période et tarif indicatif.
- **Omra & Hajj (`omra.html`)** : 3 formules Omra et 1 formule Hajj détaillées, accompagnées d'une FAQ interactive.
- **Services (`services.html`)** : hébergement, assurance voyage, assistance visa, location de voiture et transferts aéroport.
- **Contact (`contact.html`)** : formulaire HTML5 (compatible Formspree), coordonnées à Tunis, carte Google Maps intégrée et FAQ.

## Technologies utilisées

- HTML5 sémantique & CSS3 (un fichier CSS dédié et indépendant par page HTML)
- Bootstrap 5.3 & Bootstrap Icons (via CDN)
- JavaScript vanilla (`fetch`, filtrage, tri et rendu DOM)
- Google Fonts : *Bricolage Grotesque* et *DM Sans*

## Structure des dossiers

```text
tekup-voyage/
├── index.html          # Page d'accueil (-> css/index.css)
├── vols.html           # Recherche et tableau des vols (-> css/vols.css + js/recherche.js)
├── offres.html         # Offres promotionnelles (-> css/offres.css)
├── destinations.html   # Fiches destinations (-> css/destinations.css)
├── omra.html           # Formules Omra & Hajj (-> css/omra.css)
├── services.html       # Services complémentaires (-> css/services.css)
├── contact.html        # Contact, carte et FAQ (-> css/contact.css)
├── css/                # Feuilles de style indépendantes par page
├── js/
│   └── recherche.js    # Chargement JSON, filtrage, tri et liens WhatsApp
├── data/
│   └── vols.json       # Base de données des vols (en TND)
├── img/                # Ressources visuelles locales
├── README.md
└── .gitignore
```

## Comment lancer le site

Le chargement des vols sur `vols.html` utilise `fetch('data/vols.json')`. Pour des raisons de sécurité des navigateurs (politique CORS sur le protocole `file://`), `fetch()` ne fonctionne pas en ouvrant directement les fichiers HTML dans le navigateur.

1. Ouvrir le dossier `tekup-voyage` dans **Visual Studio Code**.
2. Installer et activer l'extension **Live Server** (Ritwick Dey).
3. Faire un clic droit sur `index.html` puis cliquer sur **Open with Live Server**.
4. Le site s'ouvre localement (ex. `http://127.0.0.1:5500/index.html`).

## Workflow de branches Git

- `main` : branche stable de production (aucun commit direct).
- `develop` : branche d'assemblage et d'intégration.
- Branches de travail créées depuis `develop` :
  - `docs/*` : documentation et configuration (`docs/readme-gitignore`)
  - `feature/*` : nouvelles pages et fonctionnalités (`feature/page-accueil`, `feature/page-vols`, etc.)
  - `style/*` : ajustements visuels, responsive et accessibilité (`style/responsive-et-accessibilite`)
  - `fix/*` : corrections de bugs

## Auteur

- **Benmoussa2004** — Projet universitaire, TEK-UP University (Tunis, Tunisie).
