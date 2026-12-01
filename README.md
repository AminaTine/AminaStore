# AminaStore

AminaStore est un site web présentant une boutique en ligne et une section de streaming.

# Aperçu

Le projet comprend :

- une page d'accueil
- une page de produits
- une page de streaming avec des affiches et des vidéos
- une page de connexion
- une page « Nous joindre »
- un diaporama automatique
- une API de démonstration pour la connexion

# Technologies utilisées

- HTML5
- CSS3
- JavaScript ES2020
- TypeScript
- Node.js
- Express.js
- npm

# Structure principale

- `*.html` : pages du site
- `index.css` : styles principaux
- `images/` : images et logos
- `src/server.ts` : serveur Express et API de connexion
- `src/app.ts` : diaporama et traitement du formulaire en TypeScript
- `dist/` : fichiers JavaScript générés par TypeScript
- `tsconfig.json` : configuration de compilation


## Fonctionnement

Node.js et Express servent les pages HTML ainsi que les images, vidéos et fichiers CSS. TypeScript est utilisé pour le diaporama de la page des produits, la gestion du formulaire de connexion et les échanges avec l'API `/api/login`.

