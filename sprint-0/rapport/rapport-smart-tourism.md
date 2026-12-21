# Rapport de Projet : Smart Tourism

**OFPPT — La Voie de l'Avenir · SOLICODE**
**Filière :** Développement Mobile
**Réalisée par :** Mohammed Yassir Mesbahi
**Encadré par :** M. ESSARRAJ Fouad

> Document consolidé généré automatiquement à partir des chapitres modulaires.
> Date de génération : 2026-12-21

> **Statut du document :** ce rapport présente le périmètre complet visé et distingue les éléments planifiés de ceux réellement réalisés. Le MVP n'est pas terminé.

## Sommaire

- Chapitre 1 : Introduction
- Chapitre 2 : Méthodologie de travail
- Chapitre 3 : Branche fonctionnelle
- Chapitre 4 : Branche technique
- Chapitre 5 : Conception
- Chapitre 6 : Réalisation
- Chapitre 7 : Conclusion
- Chapitre 8 : Remerciements

---

# Chapitre 1 : Introduction

## Contexte et problème

Les informations utiles à la préparation d'un voyage sont dispersées entre plusieurs sites : découverte de destinations, recherche de lieux et d'activités, avis et organisation d'un itinéraire. Smart Tourism vise à rassembler ces besoins dans une plateforme web.

## Vision

Smart Tourism aide les voyageurs à **découvrir des destinations, évaluer des lieux et activités, conserver leurs favoris et organiser leurs voyages** dans un même service.

## Périmètre du MVP

Le MVP prévoit un catalogue public, la recherche et les filtres, des fiches détaillées, des comptes touristes et administrateur, les favoris, les avis modérés, les voyages avec étapes ordonnées, les recommandations et les outils d'administration.

Les réservations, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont hors périmètre de cette première version.

---

# Chapitre 2 : Méthodologie de travail

## Scrum

Le Product Backlog de Smart Tourism contient **25 User Stories, 99 points et 6 sprints**. La livraison est planifiée par incréments ; les critères d'acceptation et les tests définissent la réalisation d'une story.

- Sprint 0 — Fondations : projet, migrations, authentification, rôles, layout — 18 points.
- Sprint 1 — Gestion des catégories, destinations et lieux — 11 points.
- Sprint 2 — Activités et découverte publique — 19 points.
- Sprint 3 — Favoris, avis, modération et utilisateurs — 14 points.
- Sprint 4 — Voyages et itinéraires — 14 points.
- Sprint 5 — Dashboard, recommandations, API, tests et polish — 23 points.

Seul le Sprint 0 a fait l'objet d'une revue dans ce dépôt. Il est **partiellement réalisé** ; les sprints 1 à 5 restent planifiés. Le détail est dans le [Product Backlog](../scrum/product-backlog.md) et le [PV de revue du Sprint 0](../sprints/pv-review-0.md).

## Design Thinking

Le processus de conception s'organise autour de cinq étapes : empathie, définition, idéation, prototype et test. La carte d'empathie et les personas actuellement disponibles sont des hypothèses tirées du besoin documenté ; ils ne remplacent pas des entretiens réels.

La maquette HTML a été vérifiée techniquement dans un navigateur. Aucun test utilisateur réel n'est consigné dans le dépôt. Voir [Design Thinking — Smart Tourism](./design_thinking/design_thinking.md).

## Référence de structure

Le rapport adopte une organisation modulaire en chapitres, sur le modèle du dossier `rapport/` du dépôt [`mesbahimohammedyassirsolicode-star/blog-des-laureats`](https://github.com/mesbahimohammedyassirsolicode-star/blog-des-laureats/tree/main/rapport) : des chapitres indépendants compilés automatiquement en un document unique. Le dépôt [`labs-web/solution-imitation-n3`](https://github.com/labs-web/solution-imitation-n3) sert en outre de référence pour une progression par sprints ; son domaine métier, le Blog des Lauréats, et ses fonctionnalités ne sont pas ceux de Smart Tourism.

---

# Chapitre 3 : Branche fonctionnelle

## Acteurs

- **Visiteur :** consulte les destinations, lieux et activités actifs, recherche et filtre le catalogue.
- **Touriste :** gère ses favoris et avis, crée ses voyages et organise ses itinéraires.
- **Administrateur :** gère le catalogue et les comptes, modère les avis et consulte les statistiques.

## Parcours principaux

1. **Découverte :** rechercher ou filtrer → consulter les résultats actifs → ouvrir une fiche détaillée.
2. **Contribution :** se connecter → ajouter un favori ou publier un avis en attente de modération.
3. **Planification :** créer un voyage → ajouter et ordonner des étapes → consulter ou imprimer l'itinéraire jour par jour.
4. **Administration :** gérer les contenus et comptes → approuver ou rejeter les avis.

## Règles métier

- Un avis et un favori au maximum par utilisateur et par élément.
- Une note comprise entre 1 et 5 ; seuls les avis approuvés contribuent à la moyenne.
- Un touriste ne peut consulter et modifier que ses propres voyages.
- Un contenu inactif n'est pas visible dans le catalogue public.
- La suppression d'une destination contenant des lieux est bloquée.

Les détails sont dans le [cahier des charges](./Cahier%20des%20Charges/Cahier%20des%20Charges.md) et les [parcours utilisateur](../docs/conception/user-flow.md).

---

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

La stack détaillée et l'architecture cible sont décrites dans la [Branche technique](./Branch_Technique/branch_tecnique.md) et l'[Architecture du système](./architecture_du_system/architecture_du_system.md).

---

# Chapitre 5 : Conception

## Modèle métier

Les 12 tables prévues se répartissent en trois groupes :

- **Catalogue :** `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`.
- **Contributions :** `favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`.
- **Planification :** `voyage`, `etape_lieu`, `etape_activite`.

Les relations décrites sont un modèle cible. Les migrations métier correspondantes ne sont pas encore implémentées ; le [Product Backlog](../scrum/product-backlog.md) et la [note de cadrage](../docs/cadrage/note-cadrage.md) détaillent les contraintes attendues.

## Maquette

La maquette interactive du [parcours de découverte](../docs/conception/maquettes/index.html) présente des contenus illustratifs. Elle démontre des interactions de recherche, de filtrage, de favoris et de consultation de fiches ; elle ne constitue pas l'application métier Laravel.

---

# Chapitre 6 : Réalisation

## Éléments vérifiés au Sprint 0

- Documents de cadrage, conception et backlog présents.
- Maquette testée dans un navigateur ; filtres, recherche, état vide, modale, favoris et menu mobile vérifiés.
- Socle Laravel 13 et route `GET /hello`.
- Bases MySQL de développement et de test initialisées selon le PV.
- Suite PHPUnit : **3 tests réussis, 5 assertions**.

## Travail restant

- US-03 : migrations des 12 tables et contraintes.
- US-04 : authentification et rôles.
- US-05 : layout Blade responsive complet.
- Sprints 1 à 5 : développement des fonctionnalités prévues, avec tests et revues successives.

Le résultat de Sprint 0 est un socle et une maquette, pas le MVP complet. Les vérifications et limites sont consignées dans le [PV de revue](../sprints/pv-review-0.md) et la [rétrospective](../sprints/retrospective-0.md).

---

# Chapitre 7 : Conclusion

Smart Tourism propose une plateforme de découverte et d'organisation de voyages. Son périmètre cible est défini dans un backlog de six sprints. Le Sprint 0 a posé le cadrage, la maquette et un premier socle Laravel ; les migrations métier, l'authentification et les fonctionnalités principales restent à réaliser.

---

# Chapitre 8 : Remerciements

Je remercie M. ESSARRAJ Fouad, mon encadrant pédagogique, pour son accompagnement et ses conseils au cours de ce projet.

Je remercie également l'équipe pédagogique et l'ensemble des formateurs de Solicode pour les connaissances et les compétences acquises pendant la formation en Développement Mobile.

Voir aussi le document [Remerciements](./Remerciements/Remerciements.Md).

