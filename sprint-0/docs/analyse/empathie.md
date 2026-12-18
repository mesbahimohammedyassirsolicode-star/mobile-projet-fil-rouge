# Carte d'empathie — Smart Tourism

## Avertissement sur les sources (à lire d'abord)

- Aucune interview réelle d'utilisateur Smart Tourism n'est fournie dans
  ce dépôt : il n'y a donc ici ni citation, ni prénom, ni âge inventés.
- La seule source est le problème décrit dans `README.md` à la racine :
  préparer un voyage oblige à jongler entre plusieurs sites (lieux,
  avis, carnet ou tableur pour l'itinéraire).
- Chaque case ci-dessous est une hypothèse de travail déduite du README,
  à valider par de vraies interviews avant les sprints concernés.
  Les points à confirmer sont marqués `[À CONFIRMER]`.

## 1. Le voyageur qui prépare un séjour (visiteur puis touriste)

- Ce qu'il fait [source README] : cherche des destinations, compare des
  lieux et des activités, lit les avis d'autres voyageurs, note ses idées.
- Ce qu'il essaie d'accomplir [hypothèse] : construire une liste fiable
  de choses à visiter, puis la transformer en itinéraire daté.
- Ce qu'il pense [hypothèse] : les avis publiés sans modération sont
  difficiles à croire ; les listes éparses se perdent entre les sites.
- Ce qu'il ressent [hypothèse] : frustration de jongler entre plusieurs
  onglets et documents ; inquiétude de rater une visite ou un horaire.
- Ses douleurs retenues : dispersion de l'information, avis non fiables,
  itinéraire à reconstruire manuellement, favoris impossibles à suivre.
- Ce qui le soulagerait : recherche et filtres en un endroit, note
  moyenne issue d'avis approuvés, favoris personnels, étapes ordonnées
  et imprimables.

## 2. L'administrateur du catalogue

- Ce qu'il fait [source README] : gère catégories, destinations, lieux
  et activités ; approuve ou rejette les avis ; gère comptes et rôles ;
  consulte les statistiques.
- Ce qu'il essaie d'accomplir [hypothèse] : publier un catalogue propre
  et empêcher les avis abusifs d'atteindre les visiteurs.
- Ce qu'il pense [hypothèse] : sans modération, la confiance dans les
  notes s'effondre.
- Ce qu'il ressent [hypothèse] : charge mentale si chaque modification
  de contenu exige des vérifications manuelles dispersées.
- Ses douleurs retenues : avis en attente non traités, contenus
  inactifs encore visibles, suppression d'une destination encore
  utilisée par des lieux.
- Ce qui le soulagerait : file de modération claire, contenus actifs
  ou non, règles d'intégrité appliquées par le système (suppression
  bloquée, unicité, note de 1 à 5).

## 3. Douleurs communes déduites du README

- Dispersion entre découverte, avis et organisation.
- Manque de confiance si un avis non modéré est visible.
- Risque de doublons (plusieurs avis ou favoris pour le même élément).
- Impossibilité de suivre un itinéraire jour par jour sans outil dédié.

## 4. À confirmer sur le terrain

- Les voyageurs préparent-ils vraiment leur itinéraire dans un tableur
  ou un carnet, ou dans un autre outil ? `[À CONFIRMER]`
- Les filtres par destination et par catégorie suffisent-ils, ou faut-il
  aussi filtrer par prix et par durée ? `[À CONFIRMER]`
- L'impression de l'itinéraire est-elle un vrai besoin ou un confort ?
  `[À CONFIRMER]`
- Quels critères rendent un avis crédible aux yeux des visiteurs ?
  `[À CONFIRMER]`

## 5. Conclusion

La carte d'empathie justifie les trois promesses du MVP du README :
découvrir au même endroit, évaluer avec des avis modérés, organiser
en favoris et en itinéraire. Elle doit être réécrite à partir
d'interviews réelles avant de servir de preuve dans un rapport.
