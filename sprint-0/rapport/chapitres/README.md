# Sous-dossier des Chapitres (`rapport/chapitres/`)

Ce sous-dossier contient les chapitres unitaires qui composent le rapport de projet Smart Tourism.

## 1. Rôle du sous-dossier

- Découper la rédaction du rapport en modules indépendants et clairs.
- Permettre de se concentrer sur un chapitre spécifique à la fois.
- Faciliter le travail collaboratif et les revues de code/documentation.

## 2. Chapitres inclus

- `00-remerciements.md` : Remerciements.
- `01-introduction.md` : Contexte, objectifs du Sprint 0 et démarche méthodologique.
- `02-cadrage-et-stack.md` : Périmètre, règles métier, stack cible et socle actuellement installé.
- `03-analyse-usagers-et-backlog.md` : Empathie, personas, vision produit, Product Backlog et parcours principaux.
- `04-conception-et-maquette.md` : Design thinking, diagramme de classes et maquette interactive.
- `05-validation-et-cloture-sprint0.md` : Vérifications exécutées, décision de revue, rétrospective et limites.
- `06-conclusion.md` : Bilan du Sprint 0 et perspectives vers les sprints 1 à 5.

## 3. Règle de nommage et compilation

- Nommer les fichiers avec un préfixe numérique ordonné (`00-...`, `01-...`, ...).
- Chaque fichier commence par un titre Markdown de niveau 1 (`# Chapitre N : ...`).
- Écrire les liens relatifs par rapport à ce dossier : `../../` vise `sprint-0/`, `../` vise `rapport/` ; le script `../concat-chapitres.js` réécrit ces préfixes pour le fichier consolidé `rapport/rapport.md`.
- Le script lit automatiquement ces fichiers par ordre alphabétique pour générer le rapport consolidé.
