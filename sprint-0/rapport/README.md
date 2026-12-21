# Dossier du Rapport de Projet (`rapport/`)

Ce dossier héberge le rapport technique et académique du projet Smart Tourism. Son organisation reprend le modèle du dossier `rapport/` de la branche `sprint-0n1` du dépôt [`blog-des-laureats`](https://github.com/mesbahimohammedyassirsolicode-star/blog-des-laureats/tree/sprint-0n1/rapport).

## 1. Organisation modulaire

Le rapport est découpé en chapitres indépendants dans le sous-dossier `chapitres/` pour faciliter la rédaction progressive :

- `chapitres/00-remerciements.md` : Remerciements.
- `chapitres/01-introduction.md` : Contexte, objectifs du Sprint 0 et démarche méthodologique.
- `chapitres/02-cadrage-et-stack.md` : Périmètre, règles métier, stack cible et socle actuellement installé.
- `chapitres/03-analyse-usagers-et-backlog.md` : Empathie, personas, vision produit, Product Backlog et parcours principaux.
- `chapitres/04-conception-et-maquette.md` : Design thinking, diagramme de classes et maquette interactive.
- `chapitres/05-validation-et-cloture-sprint0.md` : Vérifications exécutées, décision de revue, rétrospective et limites.
- `chapitres/06-conclusion.md` : Bilan du Sprint 0 et perspectives vers les sprints 1 à 5.

Le plan des chapitres est listé dans `skeleton.md`. Les visuels (design thinking, Scrum, 2TUP) et la source du diagramme de classes sont regroupés dans le sous-dossier `assets/`. Les documents détaillés (cahier des charges, branche technique, architecture, Scrum, design thinking, 2TUP) sont conservés dans les sous-dossiers thématiques de `rapport/` et liés depuis les chapitres.

## 2. Compilation automatique

Le fichier unique consolidé `rapport.md` est généré automatiquement à partir des chapitres à l'aide d'un script Node.js :

- Script : `concat-chapitres.js`
- Commande directe : `node concat-chapitres.js`
- Ou via npm : `npm run build`

## 3. Guide de rédaction

- Rédiger ou modifier les chapitres dans le sous-dossier `chapitres/`.
- Chaque fichier de chapitre doit commencer par son titre de niveau 1 (`# Chapitre N : ...`).
- Écrire les liens relatifs par rapport au dossier `chapitres/` : `../../` vise le dossier `sprint-0/`, `../` vise le dossier `rapport/`. Le script de compilation réécrit ces préfixes dans le fichier consolidé, généré à la racine de `rapport/`.
- Lancer le script de compilation après chaque modification pour mettre à jour `rapport.md`.
- Respecter les règles générales : zéro tableau Markdown, liens relatifs et français professionnel.
