# Rétrospective — Sprint 0 Smart Tourism

- Date : 17/12/2026
- Mode : refonte du Sprint 0 en autonomie assistée par IA.
- Participants : Mohammed Yassir Mesbahi (auteur du projet, selon le
  `README.md` racine) et l'assistant IA exécutant.
- Base factuelle : résultats réellement exécutés pendant la refonte
  (voir le détail dans `sprints/pv-review-0.md`). Aucune durée de
  travail ni aucun avis de participant externe n'est inventé ici.

## 1. Ce qui a bien fonctionné

- Le `README.md` racine de Smart Tourism était une source complète
  et cohérente (problème, périmètre, 12 tables, rôles, 25 stories
  et 99 points annoncés) : tout le cadrage a pu en être dérivé
  sans inventer de contenu métier.
- Le cycle TDD a réellement été observé : `HelloWorldTest` en
  échec 404 avant l'implémentation, puis au vert après
  l'ajout du contrôleur, de la vue et de la route.
- Les deux bases MySQL (`smart_tourism` et `smart_tourism_test`)
  ont été créées et migrées sans erreur, et `phpunit.xml` a été
  aligné sur MySQL pour les tests.
- La maquette a été testée dans un vrai navigateur (Edge headless
  piloté par CDP) : rendu initial, filtres combinés, état vide,
  modale et mode sombre/favori ont tous répondu comme attendu.
- Laravel Boost a été installé dès sa détection dans
  `src/AGENTS.md`, et ses règles (génération par Artisan, Pint)
  ont été appliquées au code produit.

## 2. Difficultés rencontrées

- Les skills d'assistance présents dans l'environnement visaient
  un autre projet (Blog des Lauréats : interviews et livrables
  différents). Il a fallu les écarter explicitement pour ne pas
  transférer de noms, de citations ou de contraintes étrangères
  à Smart Tourism.
- Aucune source d'interviews Smart Tourism n'existe dans le dépôt :
  l'empathie et les personas restent des hypothèses à valider,
  ce qui limite la solidité de la conception tant qu'elles ne
  sont pas confirmées sur le terrain.
- Le lancement du navigateur de test a produit deux erreurs
  d'environnement (conflit de « pipe » nommé, port 9223 déjà
  utilisé au second lancement) avant d'aboutir ; le premier
  script de test n'attendait pas les promesses JavaScript
  asynchrones, ce qui a donné deux résultats vides avant correction.
- La sortie de `composer create-project` s'est terminée avec un
  code de sortie 1 malgré des messages de succès : la création a
  dû être confirmée par `php artisan --version` (Laravel 13.48.0)
  plutôt que par le seul code de sortie.
- Le périmètre réel du socle livré reste inférieur au Sprint 0
  complet du backlog reconstruit : migrations des 12 tables,
  authentification/rôles et layout Blade complet restent à faire.

## 3. Apprentissages

- Un README racine structuré suffit à reconstruire cadrage, vision
  et backlog, à condition de marquer clairement ce qui est déduit
  et ce qui doit encore être confirmé par des utilisateurs réels.
- Un code de sortie de terminal ne suffit pas comme preuve :
  chaque affirmation du PV s'appuie sur une sortie relue
  (version, route, nombre de tests, résultats du navigateur).
- Tester une maquette dans un navigateur réel coûte moins cher
  que déboguer des interactions supposées « OK » sans les avoir
  réellement déclenchées.

## 4. Actions d'amélioration

- Action 1 : implémenter US-03 (migrations des 12 tables), puis
  US-04 (authentification et rôles) et US-05 (layout), en TDD.
  Responsable : Mohammed Yassir Mesbahi. Critère mesurable :
  `php artisan migrate` crée les 12 tables et `php artisan test`
  reste au vert après chaque story.
- Action 2 : mener des interviews réelles de voyageurs et
  d'administrateurs, puis réécrire `docs/analyse/empathie.md`
  et `docs/analyse/personas.md` à partir de ces sources datées.
  Responsable : Mohammed Yassir Mesbahi. Critère mesurable :
  chaque persona cite au moins une interview réelle datée, ou
  reste marqué « à confirmer ».
- Action 3 : relire l'ensemble des fichiers de `Réalisation/`
  avant tout commit, en vérifiant que `.env` et `.env.testing`
  restent ignorés par Git. Responsable : Mohammed Yassir Mesbahi,
  avec relecture de l'assistant IA. Critère mesurable :
  `git status` ne montre aucun fichier `.env` parmi les ajouts.
- Action 4 : compléter dans le `README.md` racine les mentions
  « Encadrant : [à compléter] » et « Dépôt : [à compléter] »,
  et relier les sections documentaires anciennes aux nouveaux
  dossiers `docs/`, `scrum/` et `sprints/`.
  Responsable : Mohammed Yassir Mesbahi. Critère mesurable :
  aucun lien documentaire du README ne pointe vers un fichier
  absent du dépôt.
