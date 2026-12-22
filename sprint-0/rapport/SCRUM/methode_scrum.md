# Méthode de travail — Scrum Smart Tourism

Scrum organise le développement en incréments, à partir d'un Product Backlog priorisé. Le travail planifié pour Smart Tourism est réparti en six sprints.

## Product Backlog et roadmap

| Sprint | Objectif | User Stories | Points |
|---|---|---:|---:|
| 0 | Fondations Laravel, schéma, authentification, rôles et layout | 5 | 18 |
| 1 | Administration des catégories, destinations et lieux | 3 | 11 |
| 2 | Activités, catalogue public et recherche | 5 | 19 |
| 3 | Favoris, avis, modération et comptes | 4 | 14 |
| 4 | Voyages et itinéraires | 4 | 14 |
| 5 | Dashboard, recommandations, API, tests et polish | 4 | 23 |
| **Total** | **Planification du MVP** | **25** | **99** |

## État connu

- Le Sprint 0 a fait l'objet d'une revue le 17/12/2026.
- Le cadrage, les entretiens d'empathie (Yassir, Hanae, Mohammed) et la maquette ont été vérifiés ; aucun code Laravel n'existe dans ce snapshot.
- US-01 (socle Laravel), US-02 (bases MySQL), US-03 (migrations métier), US-04 (authentification et rôles) et US-05 (layout Blade) ouvrent les incréments suivants, décrits au chapitre Réalisation du rapport.
- Les sprints 1 à 5 suivent le même cycle de revue et de rétrospective.

## Critères de réalisation

Le Product Backlog prévoit des critères d'acceptation, des tests écrits d'abord selon le cycle TDD (Red → Green → Refactor), des validations côté serveur et des autorisations adaptées aux rôles.

Le [Product Backlog détaillé](../../scrum/product-backlog.md), le [PV de revue](../../sprints/pv-review-0.md) et la [rétrospective](../../sprints/retrospective-0.md) font foi pour l'état du projet. Le visuel [`assets/scrum.png`](../assets/scrum.png) est un schéma générique de Scrum, pas un relevé des événements réellement tenus.
