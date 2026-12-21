# Sous-dossier des Chapitres (`rapport/chapitres/`)

Ce sous-dossier contient les chapitres unitaires qui composent le rapport de projet Smart Tourism.

## 1. Rôle du sous-dossier

- Découper la rédaction du rapport en modules indépendants et clairs.
- Permettre de se concentrer sur un chapitre spécifique à la fois.
- Faciliter le travail collaboratif et les revues de code/documentation.

## 2. Chapitres inclus

- `01-introduction.md` : Contexte, vision et périmètre du MVP.
- `02-methodologie.md` : Scrum, design thinking et référence de structure.
- `03-branche-fonctionnelle.md` : Acteurs, parcours et règles métier.
- `04-branche-technique.md` : Stack cible et socle actuellement présent.
- `05-conception.md` : Modèle métier (12 tables) et maquette.
- `06-realisation.md` : Éléments vérifiés au Sprint 0 et travail restant.
- `07-conclusion.md` : Bilan et perspectives.
- `08-remerciements.md` : Remerciements.

## 3. Règle de nommage et compilation

- Nommer les fichiers avec un préfixe numérique ordonné (`01-...`, `02-...`).
- Chaque fichier commence par un titre Markdown de niveau 1 (`# Chapitre N : ...`).
- Écrire les liens relatifs par rapport à ce dossier : `../../` vise `sprint-0/`, `../` vise `rapport/` ; le script `../concat-chapitres.js` réécrit ces préfixes pour le fichier consolidé `rapport/rapport-smart-tourism.md`.
- Le script lit automatiquement ces fichiers par ordre alphabétique pour générer le rapport consolidé.
