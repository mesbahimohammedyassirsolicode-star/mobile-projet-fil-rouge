# Chapitre 6 : Conclusion et Perspectives

Ce chapitre dresse le bilan du Sprint 0 et présente les prochaines étapes pour la réalisation applicative.

---

## 1. Bilan du Sprint 0

- **Cadrage posé :** périmètre du MVP, règles métier et stack cible documentés, avec la distinction entre cible et socle réellement installé.
- **Conception définie :** roadmap Scrum en 6 sprints, parcours utilisateur, modèle métier des 12 tables et maquette interactive vérifiée dans un navigateur.
- **Première fondation technique :** socle Laravel 13, route `/hello` et suite PHPUnit au vert, revue avec GO technique limité au périmètre livré.
- **Limite assumée :** les migrations métier, l'authentification, les rôles et le layout complet restent à réaliser ; le MVP n'est pas terminé.

## 2. Enseignements Clés

- **Distinguer cible et livré :** présenter séparément la stack visée et le socle installé évite de déclarer livré ce qui est seulement planifié.
- **Un code de sortie ne suffit pas comme preuve :** chaque affirmation du PV s'appuie sur une sortie relue (versions, route, nombre de tests, résultats du navigateur).
- **Tester dans un vrai navigateur :** déclencher réellement les interactions de la maquette coûte moins cher que de déboguer des comportements supposés.

## 3. Perspectives vers les Sprints 1 à 5

1. Terminer US-03 : migrations et contraintes des 12 tables.
2. Terminer US-04 : authentification et rôles admin/touriste.
3. Terminer US-05 : layout Blade responsive.
4. Construire ensuite le catalogue, les favoris, les avis, les itinéraires et les fonctions d'administration sprint par sprint, en TDD.

### Une vision complète, construite progressivement.

Smart Tourism propose une plateforme de découverte et d'organisation de voyages. Son périmètre cible est défini dans un backlog de six sprints ; le Sprint 0 a posé le cadrage, la maquette et un premier socle Laravel, et les fonctionnalités principales restent à réaliser.
