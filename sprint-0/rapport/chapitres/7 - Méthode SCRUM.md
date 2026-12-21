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

Le [Product Backlog](../../scrum/product-backlog.md) prévoit 25 User Stories et 99 points répartis en 6 sprints : fondations (projet, migrations, authentification, rôles, layout), contenu administrateur, activités et découverte publique, favoris, avis, modération et utilisateurs, voyages et itinéraires, puis dashboard, recommandations, API, tests et polish. Chaque sprint se termine par une revue, qui vérifie le travail livré, et une rétrospective, qui améliore la suite ; les revues et rétrospectives sont consignées dans les documents de [revue](../../sprints/pv-review-0.md) et de [rétrospective](../../sprints/retrospective-0.md).

Le premier sprint a livré les fondations documentaires, la maquette vérifiée dans un navigateur et le socle Laravel `/hello` testé en TDD, avec un GO technique limité au périmètre réellement livré. Les sprints suivants construisent les fonctionnalités métier selon le même cycle — test écrit d'abord, implémentation minimale, vérification en revue — décrit au chapitre Réalisation.
