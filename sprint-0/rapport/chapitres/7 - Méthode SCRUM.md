# Méthode de travail

## La méthode SCRUM

La méthodologie Scrum permet de gérer le développement de Smart Tourism de manière flexible et progressive. Le projet est découpé en sprints, puis les fonctionnalités sont priorisées, réalisées, vérifiées et intégrées selon les résultats obtenus.

![Méthodologie Scrum](../assets/scrum.png)

*Figure : La méthode SCRUM*

**Principe Scrum :**

- **Transparence** : visibilité complète sur les tâches, les objectifs et l'avancement du projet pour toute l'équipe.
- **Inspection** : évaluation régulière à la fin de chaque sprint afin d'identifier les erreurs, les blocages et les axes d'amélioration.
- **Adaptation** : ajustement du plan de travail en fonction des retours et des résultats obtenus lors des sprints.

**Organisation du projet en sprints :**

### Organisation du projet en six sprints

Le [Product Backlog](../../scrum/product-backlog.md) prévoit 25 User Stories et 99 points répartis en 6 sprints : fondations (projet, migrations, authentification, rôles, layout), gestion des catégories, destinations et lieux, activités et découverte publique, favoris, avis, modération et utilisateurs, voyages et itinéraires, puis dashboard, recommandations, API, tests et polish. Le backlog est organisé en quatre grands blocs (epics) — découverte publique, touriste/favoris/voyages, administration/modération, fondations/dashboard/API — et priorisé selon MoSCoW : Must Have (78 points), Should Have (18 points) et Could Have (3 points). Chaque sprint se termine par une revue, qui vérifie le travail livré, et une rétrospective, qui améliore la suite ; les revues et rétrospectives sont consignées dans les documents de [revue](../../sprints/pv-review-0.md) et de [rétrospective](../../sprints/retrospective-0.md).

Le Sprint 0 a livré les fondations documentaires et la maquette HTML vérifiée dans un navigateur ; le code des fondations (socle Laravel, migrations, authentification et rôles, layout) reste à implémenter en prérequis du Sprint 1, comme précisé au chapitre Réalisation. Les sprints suivants construiront les fonctionnalités métier selon le cycle TDD — test écrit d'abord, implémentation minimale, vérification en revue — décrit au même chapitre.
