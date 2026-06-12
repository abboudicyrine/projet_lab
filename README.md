# LabMed Tunisie - Projet Lab

Ce projet est une application web vitrine pour le laboratoire **M6 LAB / LabMed Tunisie**, développée avec Angular 21.

## Architecture Technique

- **Framework :** Angular 21 (Standalone Components)
- **UI Framework :** PrimeNG 21
- **Design System :** PrimeUI Aura Theme
- **Styling :** Tailwind CSS & SCSS
- **Routing :** Single Page Application (SPA) avec défilement fluide vers les ancres.

## Structure du Projet

Le projet suit une structure modulaire par fonctionnalités :

- `src/app/core` : Contient le layout global (header, footer, main-layout) et les services transversaux.
- `src/app/features/landing` : Contient la page d'accueil et ses différentes sections (Hero, About, Services, FAQ, News, Contact).
- `src/app/shared` : Composants et pipes réutilisables.

## Installation et Lancement

```bash
cd front-end-analyse
npm install
npm start
```

## Sections du Site

- **Accueil (Hero)** : Présentation principale.
- **Services** : Liste des services proposés par le laboratoire.
- **À propos** : Histoire et mission de LabMed Tunisie.
- **Nouveautés (News)** : Actualités et articles.
- **FAQ** : Foire aux questions.
- **Contact** : Formulaire et coordonnées.
