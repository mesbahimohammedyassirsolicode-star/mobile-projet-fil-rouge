# Dossier du Rapport de Projet (`rapport/`)

Ce dossier héberge le rapport technique et académique du projet Smart Tourism. Son organisation reprend le modèle modulaire du dossier `rapport/` du dépôt [`blog-des-laureats`](https://github.com/mesbahimohammedyassirsolicode-star/blog-des-laureats/tree/main/rapport).

## 1. Organisation modulaire

Le rapport est découpé en chapitres indépendants dans le sous-dossier `chapitres/` pour faciliter la rédaction progressive :

- `chapitres/01-introduction.md` : Contexte, vision et périmètre du MVP.
- `chapitres/02-methodologie.md` : Scrum, design thinking et référence de structure.
- `chapitres/03-branche-fonctionnelle.md` : Acteurs, parcours et règles métier.
- `chapitres/04-branche-technique.md` : Stack cible et socle actuellement présent.
- `chapitres/05-conception.md` : Modèle métier et maquette.
- `chapitres/06-realisation.md` : Éléments vérifiés au Sprint 0 et travail restant.
- `chapitres/07-conclusion.md` : Bilan et perspectives.
- `chapitres/08-remerciements.md` : Remerciements.

Les documents détaillés et les visuels utilisés par les chapitres (cahier des charges, branche technique, architecture, Scrum, design thinking, 2TUP) sont conservés dans les sous-dossiers thématiques de `rapport/` et liés depuis les chapitres.

## 2. Compilation automatique

Le fichier unique consolidé `rapport-smart-tourism.md` est généré automatiquement à partir des chapitres à l'aide d'un script Node.js :

- Script : `concat-chapitres.js`
- Commande directe : `node concat-chapitres.js`
- Ou via npm : `npm run build`

## 3. Guide de rédaction

- Rédiger ou modifier les chapitres dans le sous-dossier `chapitres/`.
- Chaque fichier de chapitre doit commencer par son titre de niveau 1 (`# Chapitre N : ...`).
- Écrire les liens relatifs par rapport au dossier `chapitres/` : `../../` vise le dossier `sprint-0/`, `../` vise le dossier `rapport/`. Le script de compilation réécrit ces préfixes dans le fichier consolidé, généré à la racine de `rapport/`.
- Lancer le script de compilation après chaque modification pour mettre à jour `rapport-smart-tourism.md`.
- Respecter les règles générales : zéro tableau Markdown, liens relatifs et français professionnel.
