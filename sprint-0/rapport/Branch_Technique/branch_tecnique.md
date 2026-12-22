# Branche technique — Smart Tourism

Cette section décrit la stack cible du MVP ; le snapshot Sprint 0 ne contient aucun code (pas de dossier `src/`). Smart Tourism vise une application web Laravel de découverte et d'organisation de voyages.

## Stack cible

| Couche | Technologie | Rôle |
|---|---|---|
| Backend | PHP, Laravel 13 | Routage, logique métier, validation et migrations |
| Présentation | Blade, Tailwind CSS 4, Preline UI | Vues web responsive et composants |
| Interactions | Alpine.js | Filtres, favoris et interactions légères |
| Données | MySQL | Données relationnelles du catalogue, des comptes et des voyages |
| Accès | Rôles, Policies, Spatie Laravel-Permission | Autorisations admin/touriste |
| API | Laravel Sanctum | API prévue pour un futur client mobile |
| Tests | PHPUnit / Pest, TDD | Vérification des critères d'acceptation |
| Build frontend | Vite | Compilation des ressources |

NativePHP ou Kotlin sont des pistes d'évolution mobile après le MVP, pas des technologies déjà utilisées par l'application.

## État du socle (Sprint 0 : absent)

- Aucun `composer.json` / `package.json` : le socle Laravel 13
  (PHP `^8.3`, PHPUnit, Tailwind CSS 4, Vite) reste à créer (US-01).
- La route `GET /hello`, son contrôleur, sa vue et ses tests
  restent à implémenter avec le socle.
- Les migrations des 12 entités métier, l'authentification, Spatie, Sanctum, Alpine.js et Preline UI compléteront le socle au fil des sprints 1 à 5, selon la stack cible ci-dessus.

Le README du projet exige PHP 8.3+ (`^8.3`) pour travailler sur le futur code Laravel.

## Architecture cible

```text
Navigateur
  Blade + Tailwind / Preline + Alpine.js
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

API Sanctum : interface prévue pour un futur client mobile
```

Les contrôleurs restent minces, la validation est portée par les Form Requests, les autorisations par les Policies et les changements de schéma par des migrations versionnées.

## Positionnement par rapport à la référence N3

Le dépôt [`solution-imitation-n3`](https://github.com/labs-web/solution-imitation-n3) illustre la progression technique d'un **Blog des Lauréats**. Il partage plusieurs technologies avec Smart Tourism (Laravel 13, Blade, Tailwind 4 et PHPUnit), mais ses fonctionnalités et son découpage en sprints sont propres à ce blog. La stack Smart Tourism reste celle de son propre README et de son Product Backlog.
