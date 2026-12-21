# Architecture du système — Smart Tourism

## Architecture cible

Smart Tourism vise une application web monolithique rendue côté serveur. Les pages sont produites avec Blade ; Alpine.js ajoute des interactions légères. Laravel porte le routage, la validation, les règles métier et l'accès aux données MySQL.

```text
Visiteur / Touriste / Administrateur
                  |
     Navigateur web responsive
 Blade + Tailwind/Preline + Alpine.js
                  |
            Routes Laravel
                  |
   Contrôleurs + Form Requests
                  |
        Services + Policies
                  |
         Modèles Eloquent
                  |
                MySQL
```

## Responsabilités des couches

- **Présentation :** vues Blade et composants responsive ; interactions côté navigateur avec Alpine.js.
- **Routage et contrôle :** routes Laravel et contrôleurs minces.
- **Validation :** Form Requests pour les données entrantes.
- **Logique métier :** services réutilisables.
- **Autorisations :** Policies ; rôle administrateur pour la gestion et la modération, touriste pour ses propres favoris, avis et voyages.
- **Données :** modèles Eloquent et base MySQL ; le schéma évolue par migrations versionnées.

## API future

Laravel Sanctum expose une API versionnée pour un futur client mobile (Sprint 5).

## État d'implémentation

Le socle actuel dans `src/` contient Laravel, la route `GET /hello` et les tests de fondation, vérifiés au Sprint 0. Les migrations des 12 tables, les fonctionnalités du catalogue, l'authentification et les rôles sont portés par les incréments décrits au chapitre Réalisation du rapport.
