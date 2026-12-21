# Sous-dossier des Chapitres (`rapport/chapitres/`)

Ce sous-dossier contient les chapitres unitaires qui composent le rapport de projet Smart Tourism, dans l'ordre du `skeleton.md` du dossier parent.

## 1. Rôle du sous-dossier

- Découper la rédaction du rapport en modules indépendants et clairs.
- Permettre de se concentrer sur un chapitre spécifique à la fois.
- Faciliter le travail collaboratif et les revues de code/documentation.

## 2. Chapitres inclus

- `1 - Remerciement.md` et `2 - Table des matières.md` : remerciements et sommaire lié.
- `3 - Introduction.md`, `4 - Contexte du projet.md` et `5 - Cahier des charges.md` : présentation, contexte et objectifs fonctionnels et contraintes techniques.
- `6 - Méthodologie de travail.md`, `7 - Méthode SCRUM.md` et `8 - Design thinking.md` : branches du projet, Scrum et design thinking.
- `9 - Planification.md`, `10 - Carte d'empathie.md`, `11 - Définition du problème.md` et `12 - Idéation.md` : planning, empathie, problème et idées retenues.
- `13 - Diagramme de cas d'utilisation.md`, `14 - Conception.md`, `15 - Diagramme de classes.md`, `16 - Maquettes.md`, `17 - Réalisation.md`, `18 - Interfaces.md` et `19 - Conclusion.md` : conception, réalisation et bilan.

## 3. Règle de nommage et compilation

- Nommer les fichiers avec un préfixe numérique ordonné suivi du titre (`1 - ...`, `2 - ...`, ...).
- Chaque fichier commence par un titre Markdown de niveau 1 (`# ...`).
- Écrire les liens relatifs par rapport à ce dossier : `../../` vise `sprint-0/`, `../` vise `rapport/` ; le script `../concat-chapitres.js` réécrit ces préfixes pour le fichier consolidé `rapport/rapport.md`.
- Le script lit automatiquement ces fichiers par ordre numérique pour générer le rapport consolidé.
