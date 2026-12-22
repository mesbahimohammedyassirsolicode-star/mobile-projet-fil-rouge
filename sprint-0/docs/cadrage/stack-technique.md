# Stack technique — Smart Tourism

Source : `README.md` à la racine du projet, sections 3, 4, 6 et 8.
Chaque choix ci-dessous reprend la justification du README source.

## 1. Stack retenue

- Backend : Laravel (PHP) — MVC, Eloquent, Blade, validation, migrations.
- Base de données : MySQL — 12 tables relationnelles, contraintes
  d'intégrité (unicité favoris/avis, note de 1 à 5, suppression bloquée).
- Présentation : Tailwind CSS + Preline UI — interfaces responsive,
  composants réutilisables.
- Réactivité : Alpine.js — favoris, notation, filtres, réordonnancement,
  sans SPA.
- Sécurité : Spatie Laravel-Permission + Policies + Sanctum — rôles
  admin/touriste, autorisations par ressource, API mobile future.
- Tests : TDD avec Pest / PHPUnit — cycle Red, Green, Refactor.
- Environnement : Windows / PowerShell, Composer, npm, Git.
- Mobile (futur, hors MVP) : NativePHP ou Kotlin via l'API Sanctum.

## 2. Architecture

Application web monolithique rendue côté serveur : Laravel génère les
pages Blade, Alpine.js ajoute les interactions dans le navigateur,
et une API Sanctum expose les mêmes ressources pour un futur client mobile.

```text
Navigateur (Blade + Tailwind/Preline + Alpine.js)
                    |
             Routes Laravel
                    |
   Controllers (minces) + FormRequests
                    |
   Policies (autorisations) + Services
                    |
             Modèles Eloquent
                    |
                   MySQL
```

Règles du projet :

- Les contrôleurs restent minces.
- La validation vit dans les FormRequests.
- Les autorisations vivent dans les Policies.
- Tout changement de schéma passe par une migration versionnée.
- Un touriste ne voit et ne modifie que ses propres voyages.
- Seul l'admin approuve ou rejette un avis.
- Mots de passe hachés, jamais en clair ; validation côté serveur ;
  un compte désactivé ne peut plus se connecter.

## 3. Bases de données prévues (à créer lors des fondations)

Aucun code Laravel n'existe dans le snapshot Sprint 0 : ces bases
seront créées lorsque le socle sera implémenté (US-02).

- Développement : `.env` pointera sur la base MySQL `smart_tourism`.
- Tests : `.env.testing` pointera sur la base MySQL `smart_tourism_test`.
- Les deux bases seront créées localement avant les tests.
- `phpunit.xml` sera aligné sur `.env.testing` (connexion MySQL et base
  `smart_tourism_test`) pour que `php artisan test` utilise bien MySQL.

## 4. Environnement vérifié le 17/12/2026 (poste de développement)

- PHP 8.4.25 (le socle visé exigera PHP `^8.3` dans son `composer.json`).
- Composer 2.10.3.
- MySQL 8.4.9 (le projet vise MySQL 8.0 et supérieur).
- Node.js 24.20.0 et npm 11.19.0.
- Git : dépôt parent présent, branche de travail `sprint-0n1` au moment
  de la refonte. Aucun commit ni push n'est fait sans accord explicite.

## 5. Installation du socle (à implémenter après le Sprint 0)

Depuis la racine du projet `Réalisation/` :

```powershell
composer create-project laravel/laravel src
```

Puis, dans `src/` :

- créer les bases MySQL `smart_tourism` et `smart_tourism_test` ;
- renseigner `.env` et `.env.testing` ;
- générer la clé d'application : `php artisan key:generate` ;
- créer la route `/hello` : `HelloWorldController`, vue
  `hello.blade.php`, test `tests/Feature/HelloWorldTest.php` ;
- valider : `php artisan test`.

Les étapes suivantes du README (Spatie, Sanctum, Breeze, Preline,
Alpine via npm) compléteront le socle au fil des sprints 1 à 5, selon
le backlog. Le Sprint 0 ne contient aucun de ce code : uniquement
les documents et la maquette HTML.

## 6. Commandes de référence (une fois le socle créé)

```powershell
cd src
php artisan test
php artisan serve
```
