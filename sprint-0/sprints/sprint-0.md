# Sprint 0 — Cadrage et Maquette de la Page d'Accueil

## 1. Informations générales

- **Projet :** Smart Tourism
- **Sprint :** S0
- **Titre :** Cadrage et Maquette de la Page d'Accueil
- **Durée prévue :** 10 jours ouvrés
- **Date de début :** non consignée dans le dépôt
- **Date de fin :** 2026-12-22 (revue et rétrospective du Sprint 0)

## 2. Objectif

Préparer le projet avant le développement des fonctionnalités.

Le travail consiste à :
- Comprendre les besoins des utilisateurs.
- Définir les fonctionnalités du projet.
- Préparer la conception de l'application.
- Créer une maquette de la page d'accueil.
- Documenter la stack technique cible et les fondations à implémenter ensuite (US-01 à US-05).

## 3. Travail à réaliser

### 3.1. Préparation du projet

- Créer le dépôt Git et organiser les dossiers du projet (`docs/`, `scrum/`, `sprints/`, `presentation/`, `rapport/`).
- Préparer la présentation du projet et les outils utilisés.

### 3.2. Étude des utilisateurs et fonctionnalités

- Identifier les utilisateurs de Smart Tourism (Yassir, Hanae, Mohammed) et comprendre leurs besoins : [carte d'empathie](../docs/analyse/empathie.md) (entretiens datés du 21/12/2026) et [personas](../docs/analyse/personas.md).
- Décrire les fonctionnalités principales et organiser le [Product Backlog](../scrum/product-backlog.md) (25 User Stories, 99 points, 6 sprints).

### 3.3. Conception de l'interface

- Définir les éléments visuels ([UI kit](../docs/conception/ui-kit.md)) et le parcours utilisateur ([user flow](../docs/conception/user-flow.md)).
- Créer une maquette de la page d'accueil adaptée aux différents écrans : [maquettes/index.html](../docs/conception/maquettes/index.html), spécifiée dans [maquettes-sprint-1.md](../docs/conception/maquettes-sprint-1.md).

### 3.4. Préparation technique

- Documenter la stack cible et l'architecture : [note de cadrage](../docs/cadrage/note-cadrage.md) et [stack technique](../docs/cadrage/stack-technique.md) (Laravel 13, MySQL, Tailwind CSS, Alpine.js).
- Préparer l'installation du socle et des bases MySQL : aucun code n'est encore présent dans ce snapshot ; ces fondations seront implémentées en prérequis du Sprint 1 (US-01 à US-05).

## 4. Productions attendues

### Documentation

- Fiche du Sprint 0 (le présent fichier, `sprints/sprint-0.md`)
- Documentation de cadrage, d'analyse des utilisateurs et Product Backlog
- Documentation de conception et maquette de la page d'accueil
- [PV de revue](pv-review-0.md) et [rétrospective](retrospective-0.md) du Sprint 0

### Maquette

- Prototype HTML/Tailwind/Alpine.js autonome, fonctionnel dans un navigateur sur ordinateur et mobile
- Tests d'utilisabilité consignés dans le PV de revue (scénarios 1 à 5)

## 5. Vérification du travail

À la fin de cette période, vérifier que :

- Le dépôt Git est organisé et la documentation de départ est disponible.
- Les besoins des utilisateurs et les fonctionnalités principales sont décrits.
- La maquette de la page d'accueil fonctionne sur ordinateur et mobile.
- Aucun code Laravel n'est présenté comme livré : les fondations restantes (US-01 à US-05) sont identifiées comme travail à implémenter avant le Sprint 1.

## 6. Bilan

- **Travail réalisé :** cadrage et vision produit, stack cible documentée, empathie (21/12/2026) et personas, Product Backlog (25 US, 99 points), user flow, UI kit, maquette d'accueil testée en navigateur, PV de revue et rétrospective.
- **Travail restant :** implémenter les fondations US-01 à US-05 (socle Laravel, bases MySQL, migrations des 12 tables, authentification/rôles, layout Blade), puis les sprints 1 à 5 ; mener des entretiens complémentaires pour confirmer les personas.
- **Difficultés rencontrées :** skills d'assistance visant un autre projet (écartés), erreurs de lancement du navigateur de test (CDP), et références documentaires à un socle Laravel absent du dépôt (nettoyées).
