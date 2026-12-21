# Dossier du Rapport de Projet (`rapport/`)

Ce dossier héberge le rapport final technique et académique du projet Smart Tourism, couvrant l'ensemble des six sprints du backlog (fondations, contenu administrateur, découverte publique, favoris et avis, voyages, dashboard/API/tests). Son organisation reprend le modèle du dossier `rapport/` de la branche `sprint-0n1` du dépôt [`blog-des-laureats`](https://github.com/mesbahimohammedyassirsolicode-star/blog-des-laureats/tree/sprint-0n1/rapport) : des chapitres modulaires compilés en un rapport unique `rapport.md`, dont la table des matières est le chapitre 2. L'état d'avancement réel de l'implémentation (Sprint 0 livré : maquette HTML et documents de conception ; fondations des sprints 0 et 1 à 5 décrites selon le backlog, code restant à implémenter) est précisé au chapitre Réalisation.

## 1. Organisation modulaire

Le rapport est découpé en chapitres indépendants dans le sous-dossier `chapitres/`, dans l'ordre du `skeleton.md` :

1. Remerciements, table des matières, introduction et contexte du projet.
2. Cahier des charges, méthodologie de travail et méthode Scrum.
3. Design thinking, planification, carte d'empathie, définition du problème et idéation.
4. Diagramme de cas d'utilisation, conception, diagramme de classes, maquettes, réalisation, interfaces et conclusion.

Les visuels (design thinking, Scrum, 2TUP) et la source du diagramme de classes sont regroupés dans le sous-dossier `assets/`. Les documents détaillés (cahier des charges, branche technique, architecture, Scrum, design thinking, 2TUP) sont conservés dans les sous-dossiers thématiques de `rapport/` et liés depuis les chapitres.

## 2. Compilation automatique

Le fichier unique consolidé `rapport.md` est généré automatiquement à partir des chapitres à l'aide d'un script Node.js :

- Script : `concat-chapitres.js`
- Commande directe : `node concat-chapitres.js`
- Ou via npm : `npm run build`

## 3. Guide de rédaction

- Rédiger ou modifier les chapitres dans le sous-dossier `chapitres/`.
- Chaque fichier de chapitre commence par son titre de niveau 1 (`# ...`).
- Écrire les liens relatifs par rapport au dossier `chapitres/` : `../../` vise le dossier `sprint-0/`, `../` vise le dossier `rapport/`. Le script de compilation réécrit ces préfixes dans le fichier consolidé, généré à la racine de `rapport/`.
- Lancer le script de compilation après chaque modification pour mettre à jour `rapport.md`.
- Respecter les règles générales : zéro tableau Markdown, liens relatifs et français professionnel.
