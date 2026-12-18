# Personas — Smart Tourism

## Avertissement sur les sources (à lire d'abord)

- Aucune interview réelle n'est fournie dans ce dépôt pour Smart Tourism.
- Les trois profils ci-dessous sont construits uniquement à partir des
  rôles et des fonctionnalités du `README.md` racine (sections 2 et 6).
- Ce sont des hypothèses de conception : pas de prénom, d'âge ni de
  citation inventés. Chaque profil est marqué `[À CONFIRMER]` sur le
  terrain avant les sprints qui le concernent directement.

## 1. Le Visiteur explorateur

- Rôle (README) : espace public, sans compte.
- Objectif : trouver quoi visiter dans une destinationactive.
- Tâches : consulter les destinations actives, leurs lieux et activités,
  rechercher par mot-clé, filtrer par destination et par catégorie,
  ouvrir une fiche détaillée.
- Besoins : résultats limités aux contenus actifs, fiches complètes
  (description, adresse, horaires, prix, durée, note moyenne),
  état vide clair quand aucun résultat ne correspond.
- Freins probables [À CONFIRMER] : trop de filtres, fiches incomplètes,
  avis non modérés qui brouillent la lecture de la note moyenne.
- Critère de succès : il trouve en quelques actions un lieu ou une
  activité qui correspond à sa recherche et comprend sa note moyenne.

## 2. Le Touriste connecté

- Rôle (README) : compte requis, favoris, avis, voyages.
- Objectif : garder ses idées, partager son expérience et organiser
  son séjour.
- Tâches : enregistrer des lieux et activités en favoris, publier une
  note de 1 à 5 et un commentaire, créer un voyage, ajouter des étapes
  ordonnées avec dates et notes personnelles, imprimer l'itinéraire,
  consulter des recommandations.
- Besoins : un seul avis et un seul favori par élément, retour clair
  quand son avis est en attente de modération, itinéraire visible
  jour par jour, puis isolé des autres utilisateurs.
- Freins probables [À CONFIRMER] : double soumission accidentelle,
  étape impossible à réordonner, itinéraire illisible sur mobile.
- Critère de succès : son itinéraire ordonné est affichable et
  imprimable, et ses recommandations reflètent ses catégories favorites.

## 3. L'Administrateur

- Rôle (README) : gestion du contenu, modération, comptes, statistiques.
- Objectif : publier un catalogue fiable et modéré.
- Tâches : CRUD des catégories, destinations, lieux et activités ;
  approuver ou rejeter les avis ; activer ou désactiver les comptes ;
  gérer les rôles ; consulter les statistiques et les voyages en
  lecture seule.
- Besoins : file d'avis en attente facile à traiter, suppression
  bloquée d'une destination encore pourvue de lieux, contenus actifs
  ou inactifs bien séparés.
- Freins probables [À CONFIRMER] : volume d'avis en attente, risque de
  supprimer un contenu encore référencé.
- Critère de succès : aucun avis non approuvé n'est public, et chaque
  action de modération est appliquée ou refusée selon les règles.

## 4. Correspondance personas et sprints

- Visiteur explorateur : surtout Sprint 2 (découverte publique).
- Touriste connecté : surtout Sprint 3 (favoris, avis) et Sprint 4
  (voyages, itinéraires).
- Administrateur : Sprint 1 (contenu), Sprint 3 (modération,
  utilisateurs) et Sprint 5 (statistiques).
- Les trois profils utilisent le socle du Sprint 0 : authentification,
  rôles admin/touriste et layout responsive.
