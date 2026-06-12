# Directives Techniques - LabMed Tunisie

Ce fichier contient les décisions architecturales et les règles de développement pour le projet.

## Décisions Architecturales

### 1. Angular Standalone Components
Le projet utilise exclusivement des composants "standalone" pour simplifier la gestion des dépendances et améliorer les performances.

### 2. Layout & Routing
- Le `MainLayout` encapsule le `Header` et le `Footer`.
- Le routing utilise `withInMemoryScrolling` pour permettre une navigation fluide entre les sections de la page d'accueil via des ancres ID.

### 3. Styling Strategy
- **PrimeNG** est utilisé pour les composants d'interface complexes.
- **Tailwind CSS** est utilisé pour le layout et les ajustements de style rapides.
- **SCSS** est utilisé pour les styles personnalisés spécifiques aux composants.

## Conventions de Développement

- Les composants de section doivent être placés dans `src/app/features/landing/sections`.
- Chaque section doit avoir son propre dossier contenant les fichiers `.ts`, `.html`, et `.scss`.
- Les services de données doivent être injectés via le constructeur ou la fonction `inject()`.

## Historique des Décisions
- **12/06/2026** : Initialisation de la documentation technique et validation de l'architecture standalone.
