# Planification

Le [Product Backlog](../../scrum/product-backlog.md) prévoit **25 User Stories et 99 points**, structurées selon les règles du modèle de référence : les stories sont formulées « En tant que [Persona], je veux [Action] afin de [Bénéfice] », évaluées selon les critères INVEST et priorisées en MoSCoW. Elles sont regroupées en quatre grands blocs (epics) : la découverte publique ; le touriste, ses favoris et ses voyages ; l'administration et la modération ; les fondations, le dashboard et l'API. La priorité Must Have (indispensable) concentre 78 points, la priorité Should Have (utile) 18 points et la priorité Could Have (confort) 3 points ; la réservation, le paiement en ligne, l'application mobile et la cartographie sont classés Won't Have, hors périmètre du MVP.

La répartition prévisionnelle en sprints, annoncée au [README](../../README.md), est la suivante :

- Sprint 0 — Cadrage et maquette d'accueil (**aucun code**) : documents de cadrage, empathie/personas, Product Backlog, conception UI et maquette HTML testée ; les fondations (projet, migrations, authentification, rôles, layout — US-01 à US-05) suivent en prérequis du Sprint 1 — 18 points.
- Sprint 1 — Gestion des catégories, destinations et lieux — 11 points.
- Sprint 2 — Activités et découverte publique — 19 points.
- Sprint 3 — Favoris, avis, modération et utilisateurs — 14 points.
- Sprint 4 — Voyages et itinéraires — 14 points.
- Sprint 5 — Dashboard, recommandations, API, tests et polish — 23 points.

Chaque sprint se termine par une revue, qui vérifie le travail livré, et une rétrospective, qui améliore la suite. Au Sprint 0, le livrable réel est la maquette HTML et les documents de conception : le code des fondations reste à implémenter en prérequis du Sprint 1. Les règles métier et les critères d'acceptation détaillés (avis modérés, note moyenne calculée, unicité des favoris et des avis, isolation des voyages, cycle TDD) sont définis dans le [README](../../README.md) et les documents liés depuis le backlog ; l'état d'avancement réel de l'implémentation est précisé au chapitre Réalisation.
