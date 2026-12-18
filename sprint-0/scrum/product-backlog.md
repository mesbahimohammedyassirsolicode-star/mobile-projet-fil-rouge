# Product Backlog — Smart Tourism

Source : `README.md` à la racine du projet, sections 2, 5, 6, 9, 10 et 11.
Le README annonce 25 User Stories, 99 points et 6 sprints : la répartition
ci-dessous reconstruit ces 25 stories avec les points par sprint du README
(18 + 11 + 19 + 14 + 14 + 23 = 99).

## Definition of Ready

- La story est comprise par l'équipe et rattachée à un rôle du README.
- Ses critères d'acceptation sont écrits avant développement.
- Les règles métier citées viennent du README (sections 5, 6 et 11).

## Definition of Done (rappel du README, section 9)

- Test écrit d'abord (cycle TDD : Red, Green, Refactor).
- `php artisan test` au vert sur la story livrée.
- Validation FormRequest, autorisations par Policy quand un rôle est en jeu.
- Aucun secret commité (`.env`, mots de passe admin).

## Sprint 0 — Fondations (18 points)

### US-01 — Socle Laravel et route /hello (3 points)

- En tant que développeur, je veux un projet Laravel dans `src/` avec une
  route `/hello` répondant « Hello World », afin de prouver le socle.
- Critère : `php artisan test` inclut un `HelloWorldTest` au vert.

### US-02 — Deux bases MySQL dev et test (2 points)

- En tant que développeur, je veux `.env` sur `smart_tourism` et
  `.env.testing` sur `smart_tourism_test`, afin de tester sans toucher
  aux données de développement.
- Critère : les deux bases existent et `phpunit.xml` utilise MySQL en test.

### US-03 — Migrations des 12 tables (5 points)

- En tant que développeur, je veux les 12 tables du README en migrations
  versionnées, afin que le schéma soit reproductible.
- Critère : `php artisan migrate` crée les 12 tables et leurs contraintes
  (unicité favoris/avis, note de 1 à 5).

### US-04 — Authentification et rôles (5 points)

- En tant que visiteur, je veux créer un compte et me connecter, afin
  d'accéder aux favoris, avis et voyages. Rôles : admin et touriste.
- Critère : mots de passe hachés ; un compte désactivé ne se connecte pas.

### US-05 — Layout responsive (3 points)

- En tant que visiteur, je veux un layout Blade responsive (Tailwind,
  Preline, Alpine), afin de naviguer sur mobile comme sur bureau.
- Critère : en-tête, navigation et pied de page présents sur les vues.

## Sprint 1 — Contenu admin (11 points)

### US-06 — Gérer les catégories (3 points)

- En tant qu'admin, je veux créer, modifier et supprimer des catégories.
- Critère : seul un admin peut y accéder (Policy).

### US-07 — Gérer les destinations (5 points)

- En tant qu'admin, je veux gérer les destinations, afin d'alimenter
  le catalogue public.
- Critère : la suppression d'une destination contenant des lieux est bloquée.

### US-08 — Gérer les lieux touristiques (3 points)

- En tant qu'admin, je veux gérer les lieux (CRUD complet), afin de
  publier des fiches rattachées à une destination et une catégorie.
- Critère : un lieu actif est visible publiquement, un inactif non.

## Sprint 2 — Activités et découverte publique (19 points)

### US-09 — Gérer les activités (3 points)

- En tant qu'admin, je veux gérer les activités (CRUD complet).
- Critère : mêmes règles de visibilité que les lieux.

### US-10 — Découverte publique (5 points)

- En tant que visiteur, je veux consulter les destinations actives et
  leurs lieux et activités, sans compte.
- Critère : seuls les contenus actifs sont listés.

### US-11 — Recherche et filtres (5 points)

- En tant que visiteur, je veux chercher par mot-clé et filtrer par
  destination et par catégorie.
- Critère : recherche et filtres combinés ; état vide clair sinon.

### US-12 — Fiche détaillée (3 points)

- En tant que visiteur, je veux la fiche complète d'un lieu ou d'une
  activité : description, adresse, horaires, prix, durée.
- Critère : la note moyenne est calculée depuis les avis approuvés,
  jamais stockée.

### US-13 — Contenus inactifs et état vide (3 points)

- En tant que visiteur, je ne dois jamais voir un contenu inactif,
  et je dois pouvoir réinitialiser ma recherche sans résultat.
- Critère : test couvrant l'invisibilité des contenus inactifs.

## Sprint 3 — Favoris, avis, modération, utilisateurs (14 points)

### US-14 — Favoris (3 points)

- En tant que touriste, je veux enregistrer des lieux et activités
  en favoris.
- Critère : un seul favori par utilisateur et par élément.

### US-15 — Avis notés (5 points)

- En tant que touriste, je veux publier une note de 1 à 5 et un
  commentaire sur un lieu ou une activité.
- Critère : un seul avis par utilisateur et par élément ; l'avis naît
  « en attente » et n'est pas public.

### US-16 — Modération des avis (3 points)

- En tant qu'admin, je veux approuver ou rejeter chaque avis en attente.
- Critère : seul un admin modère ; les avis approuvés alimentent la
  note moyenne.

### US-17 — Gestion des utilisateurs (3 points)

- En tant qu'admin, je veux activer ou désactiver les comptes et
  gérer les rôles.
- Critère : un compte désactivé ne peut plus se connecter.

## Sprint 4 — Voyages et itinéraires (14 points)

### US-18 — Créer un voyage (3 points)

- En tant que touriste, je veux créer un voyage avec dates et notes
  personnelles.
- Critère : je ne vois que mes voyages (Policy d'isolation).

### US-19 — Étapes ordonnées (5 points)

- En tant que touriste, je veux ajouter lieux et activités comme
  étapes ordonnées de mon itinéraire, et les réordonner.
- Critère : l'ordre des étapes est conservé et modifiable.

### US-20 — Gérer ses étapes et voyages (3 points)

- En tant que touriste, je veux modifier et supprimer mes voyages
  et mes étapes.
- Critère : aucune action possible sur le voyage d'un autre utilisateur.

### US-21 — Itinéraire jour par jour (3 points)

- En tant que touriste, je veux afficher et imprimer mon itinéraire
  jour par jour.
- Critère : la vue imprimable regroupe les étapes par date.

## Sprint 5 — Dashboard, recommandations, API, tests (23 points)

### US-22 — Statistiques administrateur (5 points)

- En tant qu'admin, je veux consulter les statistiques de la plateforme
  et les voyages créés en lecture seule.
- Critère : ces vues sont réservées à l'admin.

### US-23 — Recommandations (5 points)

- En tant que touriste, je veux des recommandations fondées sur les
  catégories de mes favoris, triées par note moyenne.
- Critère : sans favori, repli explicite sur les mieux notés (README, §11).

### US-24 — API Sanctum (8 points)

- En tant que futur client mobile, je veux une API Sanctum sous
  `/api/v1/*` exposant les mêmes ressources que le web.
- Critère : authentification par jeton ; mêmes règles de visibilité.

### US-25 — Campagne de tests et polish (5 points)

- En tant qu'équipe, je veux les scénarios prioritaires du README (§9)
  couverts par des tests : contenus actifs seuls, isolation des voyages,
  modération, unicité favoris/avis, suppression bloquée, recherche,
  compte désactivé refusé.
- Critère : `php artisan test` au vert sur toute la suite.

## Total

- Sprint 0 : 18 points (US-01 à US-05)
- Sprint 1 : 11 points (US-06 à US-08)
- Sprint 2 : 19 points (US-09 à US-13)
- Sprint 3 : 14 points (US-14 à US-17)
- Sprint 4 : 14 points (US-18 à US-21)
- Sprint 5 : 23 points (US-22 à US-25)
- Total : 25 User Stories, 99 points, 6 sprints.
