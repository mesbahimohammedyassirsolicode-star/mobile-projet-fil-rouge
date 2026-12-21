# Vision produit — Smart Tourism

Source : `README.md` à la racine du projet, sections 1, 2, 7 et 11.
Les utilisateurs décrits ici viennent des rôles du README (visiteur,
touriste, administrateur), précisés par les entretiens d'empathie
menés auprès de Yassir, Hanae et Mohammed. Voir `docs/analyse/personas.md`.

## 1. Vision

Découvrir des destinations, préparer son voyage, garder ses favoris —
en un seul endroit.

En une phrase : Smart Tourism aide un voyageur à chercher une destination,
voir ses lieux et activités avec les avis d'autres voyageurs, mettre ses
préférés en favoris, puis organiser son voyage en étapes ordonnées,
sans quitter la plateforme.

## 2. Point of View

- Qui : un voyageur qui prépare un séjour et doit aujourd'hui jongler
  entre plusieurs sites pour trouver les lieux, lire les avis et
  construire son itinéraire.
- Besoin : réunir la découverte, l'évaluation et l'organisation dans
  un seul outil fiable, où seuls les contenus actifs et les avis
  approuvés sont visibles.
- Pourquoi nous : le README impose des règles explicites et testables
  (avis modérés, note moyenne calculée, unicité favoris/avis,
  itinéraire personnel) plutôt qu'une boîte noire.

## 3. Proposition de valeur

- Pour le visiteur : trouver vite quoi visiter, avec recherche,
  filtres par destination et par catégorie, et des fiches complètes
  (description, adresse, horaires, prix, durée, note moyenne).
- Pour le touriste connecté : garder ses favoris, publier des avis
  notés, construire et imprimer son itinéraire jour par jour,
  recevoir des recommandations fondées sur ses catégories favorites.
- Pour l'administrateur : gérer tout le catalogue et les comptes,
  modérer les avis avant publication, suivre les statistiques.

## 4. Hors vision du MVP

- Réservation d'hôtels, de restaurants et de transports.
- Paiement en ligne.
- Application mobile et cartographie interactive.

Ces sujets sont des évolutions possibles après validation du MVP
(README, section 13), pas des promesses de la première version.

## 5. Objectifs produit

- Livrer un catalogue public consultable sans compte, limité aux
  contenus actifs.
- Permettre à un touriste d'enregistrer un favori et de publier un avis
  en quelques actions depuis une fiche lieu ou activité.
- Permettre à un touriste de transformer ses favoris en itinéraire
  ordonné, daté et imprimable.
- Garantir qu'aucun avis non approuvé n'est visible publiquement et
  qu'aucun utilisateur ne voit le voyage d'un autre.
- Garder chaque sprint livrable testé (`php artisan test` au vert).

## 6. Indicateurs envisagés (à valider, non mesurés)

- Part des avis publiés qui ont été approuvés ou rejetés par l'admin.
- Nombre de voyages créés avec au moins une étape ordonnée.
- Utilisation de la recherche et des filtres sur l'espace public.

Ces indicateurs sont des intentions de mesure : aucun chiffre de
résultat n'existe encore et aucun n'est inventé dans ce document.

## 7. Chaîne de confiance du produit

- Avis en attente par défaut, publication après modération.
- Un avis et un favori uniques par utilisateur et par élément.
- Note moyenne calculée à partir des avis approuvés, jamais stockée.
- Suppression d'une destination bloquée tant qu'elle contient des lieux.
- Isolation des voyages par propriétaire (Policies).
