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

### Sprint 0 : fondations et première fonctionnalité vérifiée

Le Sprint 0 comprend l'initialisation du dépôt, le cadrage du projet, la modélisation fonctionnelle, la gestion du backlog, la maquette interactive et l'initialisation du socle Laravel avec la route `/hello`.

Le [Product Backlog](../../scrum/product-backlog.md) prévoit 25 User Stories et 99 points répartis en 6 sprints. Le Sprint 0 est partiellement réalisé : les fondations documentaires, la maquette vérifiée dans un navigateur et le socle `/hello` testé en TDD sont livrés ; les migrations des 12 tables, l'authentification et les rôles, ainsi que le layout complet restent à terminer. La revue de sprint et la rétrospective sont consignées dans les documents de [revue](../../sprints/pv-review-0.md) et de [rétrospective](../../sprints/retrospective-0.md), avec une décision de GO technique limitée au périmètre réellement livré.
