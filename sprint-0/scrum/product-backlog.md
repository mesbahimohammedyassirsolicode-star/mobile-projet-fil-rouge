# Product Backlog : Smart Tourism

## 1. Règles du Backlog
Le backlog s'appuie sur [la Vision Produit](../docs/produit/vision-produit.md) et [les Personas](../docs/analyse/personas.md). Il reprend les 25 User Stories et les 99 points annoncés au [README](../README.md) (§10 : 18 + 11 + 19 + 14 + 14 + 23), priorisés ici en MoSCoW au lieu des sprints.
État du Sprint 0 : livrée = maquette HTML responsive (`../docs/conception/maquettes/index.html`) et documents de conception ; aucun code dans `src/` — US-01 à US-05 sont à implémenter en prérequis, avant les autres Must Have.
- **Format User Story :** « En tant que [Persona], je veux [Action] afin de [Bénéfice] ».
- **Critères INVEST :** Indépendante, Négociable, Valeur, Estimable, Petite, Testable.
- **Priorisation MoSCoW :** Must Have, Should Have, Could Have, Won't Have.

## 2. Grands Blocs (Epics)
- **Epic 1 — Découverte publique :** Destinations actives, lieux, activités, recherche, filtres et fiches détaillées.
- **Epic 2 — Touriste, favoris & voyages :** Inscription, connexion, favoris, avis notés, voyages, itinéraires ordonnés et recommandations.
- **Epic 3 — Administration & modération :** CRUD des catégories/destinations/lieux/activités, modération des avis, gestion des comptes et des rôles.
- **Epic 4 — Fondations, dashboard & API :** Socle Laravel, bases MySQL, migrations, layout responsive, statistiques administrateur, API Sanctum et tests.

## 3. Liste des User Stories (MoSCoW)

### Must Have (Indispensable)
- **US-01 — Socle Laravel et route /hello (Epic 4, 3 pts) :**
  - En tant que développeur, je veux un projet Laravel dans `src/` avec une route `/hello` répondant « Hello World » afin de prouver le socle.
- **US-02 — Deux bases MySQL dev et test (Epic 4, 2 pts) :**
  - En tant que développeur, je veux `.env` sur `smart_tourism` et `.env.testing` sur `smart_tourism_test` afin de tester sans toucher aux données de développement.
- **US-03 — Migrations des 12 tables (Epic 4, 5 pts) :**
  - En tant que développeur, je veux les 12 tables du modèle de données en migrations versionnées afin que le schéma soit reproductible (unicité favoris/avis, note de 1 à 5).
- **US-04 — Authentification et rôles (Epic 2 & 4, 5 pts) :**
  - En tant que visiteur, je veux créer un compte et me connecter afin d'accéder aux favoris, avis et voyages (rôles `admin` et `touriste`, mots de passe hachés, compte désactivé refusé).
- **US-05 — Layout responsive (Epic 4, 3 pts) :**
  - En tant que visiteur, je veux un layout Blade responsive (Tailwind, Preline, Alpine) afin de naviguer sur mobile comme sur bureau.
- **US-06 — Gérer les catégories (Epic 3, 3 pts) :**
  - En tant qu'administrateur, je veux créer, modifier et supprimer des catégories afin d'organiser le catalogue (accès réservé à l'admin, Policy).
- **US-07 — Gérer les destinations (Epic 3, 5 pts) :**
  - En tant qu'administrateur, je veux gérer les destinations afin d'alimenter le catalogue public (suppression bloquée tant qu'elle contient des lieux).
- **US-08 — Gérer les lieux touristiques (Epic 1 & 3, 3 pts) :**
  - En tant qu'administrateur, je veux gérer les lieux (CRUD complet) afin de publier des fiches rattachées à une destination et une catégorie (seul un lieu actif est public).
- **US-09 — Gérer les activités (Epic 1 & 3, 3 pts) :**
  - En tant qu'administrateur, je veux gérer les activités (CRUD complet) afin de publier des activités visibles publiquement si actives.
- **US-10 — Découverte publique (Epic 1, 5 pts) :**
  - En tant que visiteur, je veux consulter les destinations actives et leurs lieux et activités sans compte afin de préparer ma visite.
- **US-11 — Recherche et filtres (Epic 1, 5 pts) :**
  - En tant que visiteur, je veux chercher par mot-clé et filtrer par destination et par catégorie afin de trouver vite un lieu ou une activité.
- **US-12 — Fiche détaillée (Epic 1, 3 pts) :**
  - En tant que visiteur, je veux la fiche complète d'un lieu ou d'une activité (description, adresse, horaires, prix, durée) afin de décider quoi visiter (note moyenne calculée depuis les avis approuvés, jamais stockée ; « Pas encore d'avis » sinon).
- **US-14 — Favoris (Epic 2, 3 pts) :**
  - En tant que touriste, je veux enregistrer des lieux et activités en favoris afin de les retrouver facilement (un seul favori par utilisateur et par élément).
- **US-15 — Avis notés (Epic 2, 5 pts) :**
  - En tant que touriste, je veux publier une note de 1 à 5 et un commentaire sur un lieu ou une activité afin de partager mon expérience (un seul avis par utilisateur et par élément, né « en attente » et non public).
- **US-16 — Modérer les avis (Epic 3, 3 pts) :**
  - En tant qu'administrateur, je veux approuver ou rejeter chaque avis en attente afin que seuls les avis approuvés soient publics et alimentent la note moyenne.
- **US-17 — Gérer les utilisateurs (Epic 3, 3 pts) :**
  - En tant qu'administrateur, je veux activer ou désactiver les comptes et gérer les rôles afin de contrôler l'accès à la plateforme (un compte désactivé ne se connecte plus).
- **US-18 — Créer un voyage (Epic 2, 3 pts) :**
  - En tant que touriste, je veux créer un voyage avec dates et notes personnelles afin d'organiser mon séjour (je ne vois que mes voyages, Policy d'isolation).
- **US-19 — Étapes ordonnées (Epic 2, 5 pts) :**
  - En tant que touriste, je veux ajouter des lieux et activités comme étapes ordonnées de mon itinéraire et les réordonner afin de suivre un parcours logique.
- **US-20 — Gérer ses étapes et voyages (Epic 2, 3 pts) :**
  - En tant que touriste, je veux modifier et supprimer mes voyages et mes étapes afin d'ajuster mon itinéraire (aucune action sur le voyage d'un autre utilisateur).
- **US-21 — Itinéraire jour par jour (Epic 2, 3 pts) :**
  - En tant que touriste, je veux afficher et imprimer mon itinéraire jour par jour afin de le suivre pendant le voyage.
- **US-25 — Campagne de tests et polish (Epic 4, 5 pts) :**
  - En tant qu'équipe, je veux couvrir les scénarios prioritaires du README (§9) par des tests afin de garantir la qualité (`php artisan test` au vert : contenus actifs seuls, isolation des voyages, modération, unicité favoris/avis, suppression bloquée, recherche, compte désactivé refusé).

### Should Have (Utile)
- **US-22 — Statistiques administrateur (Epic 4, 5 pts) :**
  - En tant qu'administrateur, je veux consulter les statistiques de la plateforme et les voyages créés en lecture seule afin de suivre l'usage du site.
- **US-23 — Recommandations (Epic 2, 5 pts) :**
  - En tant que touriste, je veux des recommandations fondées sur les catégories de mes favoris, triées par note moyenne, afin de découvrir de nouveaux lieux (sans favori : repli sur les mieux notés).
- **US-24 — API Sanctum (Epic 4, 8 pts) :**
  - En tant que futur client mobile, je veux une API Sanctum sous `/api/v1/*` exposant les mêmes ressources que le web afin de préparer l'application mobile (authentification par jeton, mêmes règles de visibilité).

### Could Have (Confort)
- **US-13 — Contenus inactifs et état vide (Epic 1, 3 pts) :**
  - En tant que visiteur, je veux réinitialiser ma recherche sans résultat et ne jamais voir un contenu inactif afin de corriger ma recherche facilement.

### Won't Have (Hors MVP)
- Réservation d'hôtels, de restaurants et de transports, et paiement en ligne : Smart Tourism est une plateforme de découverte et d'organisation, pas de réservation.
- Application mobile (NativePHP ou Kotlin) et cartographie/géolocalisation des lieux : étudiées après validation du MVP, via l'API Sanctum (US-24).
