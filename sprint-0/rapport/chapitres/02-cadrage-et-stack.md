# Chapitre 2 : Cadrage du Projet et Choix de la Stack Technique

Ce chapitre présente le périmètre défini dans le [cahier des charges](../Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la stack technologique retenue pour Smart Tourism. Il distingue la stack cible du MVP du socle actuellement présent dans `src/`.

---

## 1. Périmètre du Produit

Le MVP prévoit un catalogue public, la recherche et les filtres, des fiches détaillées, des comptes touristes et administrateur, les favoris, les avis modérés, les voyages avec étapes ordonnées, les recommandations et les outils d'administration.

Les réservations, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont hors périmètre de cette première version.

### Acteurs et règles métier

- **Visiteur :** consulte les destinations, lieux et activités actifs, recherche et filtre le catalogue.
- **Touriste :** gère ses favoris et avis, crée ses voyages et organise ses itinéraires.
- **Administrateur :** gère le catalogue et les comptes, modère les avis et consulte les statistiques.

- Un avis et un favori au maximum par utilisateur et par élément.
- Une note comprise entre 1 et 5 ; seuls les avis approuvés contribuent à la moyenne.
- Un touriste ne peut consulter et modifier que ses propres voyages.
- Un contenu inactif n'est pas visible dans le catalogue public.
- La suppression d'une destination contenant des lieux est bloquée.

---

## 2. Stack Technique Cible

- **Backend et vues :** PHP, Laravel 13, Blade, Eloquent.
- **Base de données :** MySQL, 12 tables relationnelles.
- **Interface :** Tailwind CSS 4, Preline UI, Alpine.js, Vite.
- **Authentification et autorisations :** rôles admin/touriste, Spatie Laravel-Permission, Policies.
- **API :** Laravel Sanctum, prévue pour un futur client mobile.
- **Qualité :** TDD avec PHPUnit / Pest.

La stack détaillée et l'architecture cible sont décrites dans la [Branche technique](../Branch_Technique/branch_tecnique.md) et l'[Architecture du système](../architecture_du_system/architecture_du_system.md).

---

## 3. Socle Actuellement Installé

- `src/composer.json` requiert PHP `^8.3`, Laravel `^13.17` et PHPUnit `^12.5.12`.
- `src/package.json` déclare Tailwind CSS 4 et Vite 8.
- Le socle Laravel contient la route `GET /hello` et son test.
- Les dépendances et fonctionnalités métier liées aux migrations, à l'authentification, aux rôles et à l'API ne sont pas encore implémentées à ce stade du Sprint 0.

**Prérequis PHP harmonisés :** le README du projet et le `composer.json` du socle exigent tous deux PHP 8.3 ou supérieur (`^8.3`).
