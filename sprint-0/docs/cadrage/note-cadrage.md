# Note de cadrage — Smart Tourism

- Projet : Smart Tourism — aide à la découverte de destinations, à l'évaluation
  de lieux et d'activités, et à l'organisation d'un voyage en itinéraire.
- Auteur du README source : Mohammed Yassir Mesbahi.
- Source de vérité de cette note : `README.md` à la racine du projet
  (sections 1 à 13). Aucune autre source n'a été inventée.
- Date de refonte Sprint 0 en autonomie assistée par IA : 17/12/2026.
- Statut : cadrage du MVP, avant implémentation des sprints 1 à 5.

## 1. Problème

- Préparer un voyage oblige souvent à jongler entre plusieurs sites : un pour
  trouver les lieux, un autre pour les avis, un carnet ou un tableur pour
  l'itinéraire.
- Conséquence pour le voyageur : information dispersée, avis difficiles à
  comparer, itinéraire à reconstruire manuellement à chaque voyage.

## 2. Réponse apportée par le produit

Smart Tourism centralise trois besoins en un seul endroit :

1. Découvrir — destinations, lieux touristiques et activités, avec recherche
   et filtres.
2. Évaluer — notes et avis de la communauté, modérés avant publication.
3. Organiser — favoris personnels et voyages découpés en étapes ordonnées.

## 3. Acteurs

- Visiteur (sans compte) : consulte les destinations actives, leurs lieux et
  activités, recherche et filtre, lit les fiches détaillées.
- Touriste (compte requis) : favoris, avis notés de 1 à 5, voyages et
  itinéraires personnels, recommandations, impression de l'itinéraire.
- Administrateur : CRUD des catégories, destinations, lieux et activités,
  modération des avis, gestion des comptes et des rôles, statistiques.

## 4. Périmètre du MVP

### Inclus

- Catalogue public : destinations, lieux, activités actifs uniquement.
- Recherche par mot-clé ; filtres par destination et par catégorie.
- Fiches détaillées : description, adresse, horaires, prix, durée,
  note moyenne calculée à partir des avis approuvés.
- Favoris par utilisateur, avec unicité par lieu ou activité.
- Avis par utilisateur, avec unicité par lieu ou activité, note de 1 à 5,
  statut « en attente » puis approbation ou rejet par l'admin.
- Voyages personnels : étapes ordonnées (lieux et activités), dates,
  notes personnelles, affichage et impression jour par jour.
- Recommandations v1 : catégories issues des favoris, triées par note
  moyenne ; repli sur les mieux notés sans favoris.
- Administration : contenu, modération, comptes, rôles, statistiques.
- API Sanctum pour un futur client mobile (Sprint 5).

### Exclus du MVP

- Réservation d'hôtels, de restaurants et de transports.
- Paiement en ligne.
- Application mobile (NativePHP ou Kotlin étudiés après le MVP).
- Cartographie et géolocalisation des lieux.
- Upload d'images par les utilisateurs (hors maquette d'exemple).

Smart Tourism est une plateforme de découverte et d'organisation,
pas une plateforme de réservation.

## 5. Modèle de données (résumé du README)

Base `smart_tourism`, 12 tables :

- `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`
- `favori_lieu`, `favori_activite`
- `avis_lieu`, `avis_activite`
- `voyage`, `etape_lieu`, `etape_activite`

Règles d'intégrité retenues (README, section 5) :

- Un seul avis et un seul favori par utilisateur et par élément.
- Note d'avis comprise entre 1 et 5.
- Avis visible uniquement après approbation.
- Suppression d'une destination bloquée tant qu'elle contient des lieux.
- Note moyenne calculée à partir des avis approuvés, jamais stockée.

## 6. Contraintes

- Socle technique imposé par le README : Laravel (PHP), MySQL,
  Tailwind CSS + Preline UI, Alpine.js, Spatie Laravel-Permission,
  Policies, Sanctum, tests TDD (Pest / PHPUnit).
- Deux bases MySQL distinctes : `smart_tourism` (dev) et
  `smart_tourism_test` (tests), via `.env` et `.env.testing`.
- Contrôleurs minces, validation dans les FormRequests, autorisations
  dans les Policies, schéma uniquement par migrations versionnées.
- Travail en Scrum : sprints incrémentaux, chaque sprint livre une partie
  fonctionnelle et testée.

## 7. Planning prévisionnel (README, section 10)

- Sprint 0 — Fondations : projet, migrations, authentification, rôles,
  layout — 18 points.
- Sprint 1 — Contenu admin : catégories, destinations, lieux — 11 points.
- Sprint 2 — Activités, découverte publique, recherche — 19 points.
- Sprint 3 — Favoris, avis, modération, utilisateurs — 14 points.
- Sprint 4 — Voyages et itinéraires — 14 points.
- Sprint 5 — Dashboard, recommandations, API Sanctum, tests, polish —
  23 points.
- Total annoncé au README : 25 User Stories, 99 points, 6 sprints.

## 8. Risques et limites

- Personas et carte d'empathie issus des entretiens menés par l'auteur
  auprès de Yassir, Hanae et Mohammed ; à consolider par des entretiens
  complémentaires avant les sprints de découverte.
- Contenu réel du catalogue (destinations, lieux, activités, prix,
  horaires) non fourni dans ce dépôt : ne pas inventer de données
  présentées comme publiées ; la maquette utilise des exemples signalés.
- L'encadrant (M. ESSARRAJ Fouad) et l'URL du dépôt sont indiqués en pied du README du projet.

## 9. Critère de sortie du Sprint 0 (cette refonte)

- Documents de cadrage, vision, backlog, analyse et conception présents.
- Maquette HTML responsive fonctionnelle dans `docs/conception/maquettes/`.
- Aucun code Laravel dans ce snapshot : le socle (projet Laravel,
  route `/hello`, contrôleur, vue et test) reste à implémenter
  (US-01, en prérequis avant le Sprint 1) ; le Sprint 0 se limite
  aux documents et à la maquette.
- Revue et rétrospective du Sprint 0 consignées dans `sprints/`
  uniquement avec les résultats réellement exécutés.
