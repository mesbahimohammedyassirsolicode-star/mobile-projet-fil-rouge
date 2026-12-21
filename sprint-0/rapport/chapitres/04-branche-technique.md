# Chapitre 4 : Branche technique

## Stack cible Smart Tourism

- **Backend et vues :** PHP, Laravel 13, Blade, Eloquent.
- **Base de données :** MySQL, 12 tables relationnelles.
- **Interface :** Tailwind CSS 4, Preline UI, Alpine.js, Vite.
- **Authentification et autorisations :** rôles admin/touriste, Spatie Laravel-Permission, Policies.
- **API :** Laravel Sanctum, prévue pour un futur client mobile.
- **Qualité :** TDD avec PHPUnit / Pest.

## Socle actuellement présent

- `src/composer.json` requiert PHP `^8.3`, Laravel `^13.17` et PHPUnit `^12.5.12`.
- `src/package.json` déclare Tailwind CSS 4 et Vite 8.
- Le socle Laravel contient la route `GET /hello` et son test.
- Les dépendances et fonctionnalités métier liées aux migrations, à l'authentification, aux rôles et à l'API ne sont pas encore implémentées à ce stade du Sprint 0.

**Prérequis PHP harmonisés :** le README du projet et le `composer.json` du socle exigent tous deux PHP 8.3 ou supérieur (`^8.3`).

La stack détaillée et l'architecture cible sont décrites dans la [Branche technique](../Branch_Technique/branch_tecnique.md) et l'[Architecture du système](../architecture_du_system/architecture_du_system.md).
