# Rapport de Projet : Smart Tourism

**OFPPT — La Voie de l'Avenir · SOLICODE**
**Filière :** Développement Mobile
**Réalisée par :** Mohammed Yassir Mesbahi
**Encadré par :** M. ESSARRAJ Fouad

> Document consolidé généré automatiquement à partir des chapitres modulaires.
> Date de génération : 2026-12-21

> **Statut du document :** ce rapport présente le périmètre complet visé et distingue les éléments planifiés de ceux réellement réalisés. Le MVP n'est pas terminé.

## Sommaire

- Chapitre 0 : Remerciements
- Chapitre 1 : Introduction
- Chapitre 2 : Cadrage du Projet et Choix de la Stack Technique
- Chapitre 3 : Analyse des Usagers, Vision Produit et Product Backlog
- Chapitre 4 : Conception et Maquette Interactive
- Chapitre 5 : Validation en Sprint Review 0 et Clôture Agile
- Chapitre 6 : Conclusion et Perspectives

---

# Chapitre 0 : Remerciements

Je remercie M. ESSARRAJ Fouad, mon encadrant pédagogique, pour son accompagnement et ses conseils au cours de ce projet.

Je remercie également l'équipe pédagogique et l'ensemble des formateurs de Solicode pour les connaissances et les compétences acquises pendant la formation en Développement Mobile.

Voir aussi le document [Remerciements](./Remerciements/Remerciements.Md).

---

# Chapitre 1 : Introduction

Ce rapport documente la réalisation du **Sprint 0** du projet **Smart Tourism**, mené à Solicode Tanger en formation Développement Mobile.

---

## 1. Contexte du Projet

Préparer un voyage oblige à jongler entre plusieurs sites : un pour trouver les lieux, un autre pour comparer des activités et des avis, puis reconstruire son itinéraire dans un carnet ou un tableur.

**Smart Tourism** répond à ce besoin en rassemblant, dans une plateforme web unique, la découverte de destinations, l'évaluation des lieux et des activités, et l'organisation du voyage en étapes ordonnées.

---

## 2. Objectifs du Sprint 0

Le Sprint 0 pose les fondations du MVP et poursuit quatre objectifs précis :

- **Cadrer le périmètre :** définir le problème, le périmètre *inclus / hors périmètre* et la stack technique ([note de cadrage](../docs/cadrage/note-cadrage.md), [stack technique](../docs/cadrage/stack-technique.md)).
- **Comprendre les utilisateurs :** formaliser la carte d'empathie et les personas à partir des rôles documentés ([empathie](../docs/analyse/empathie.md), [personas](../docs/analyse/personas.md)), en les marquant comme des hypothèses à confirmer par des entretiens réels.
- **Structurer le produit :** formuler la vision produit et le Product Backlog en 25 User Stories et 99 points ([vision produit](../docs/produit/vision-produit.md), [Product Backlog](../scrum/product-backlog.md)).
- **Prototyper et poser le socle :** concevoir les parcours, l'UI kit et la maquette interactive HTML vérifiée dans un navigateur, et initialiser le socle Laravel avec la route `/hello` et ses tests ([user flow](../docs/conception/user-flow.md), [maquettes](../docs/conception/maquettes/index.html)).

---

## 3. Démarche Méthodologique

Le projet associe deux démarches complémentaires :

- **Design Thinking :** explorer les besoins avant les fonctionnalités métier, en cinq étapes — *empathie*, *définition*, *idéation*, *prototype*, *test*.
- **Scrum :** livrer par incréments vérifiés, à partir d'un Product Backlog priorisé, avec revue et rétrospective à chaque sprint.

Le Sprint 0 est **partiellement réalisé** : les fondations documentaires, la maquette vérifiée et un premier socle Laravel sont livrés ; les migrations métier, l'authentification et le layout complet restent à terminer avant les sprints 1 à 5.

---

# Chapitre 2 : Cadrage du Projet et Choix de la Stack Technique

Ce chapitre présente le périmètre défini dans le [cahier des charges](./Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la stack technologique retenue pour Smart Tourism. Il distingue la stack cible du MVP du socle actuellement présent dans `src/`.

---

## 1. Périmètre du Produit

Le MVP prévoit un catalogue public, la recherche et les filtres, des fiches détaillées, des comptes touristes et administrateur, les favoris, les avis modérés, les voyages avec étapes ordonnées, les recommandations et les outils d'administration.

Les réservations, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont hors périmètre de cette première version.

### Acteurs et règles métier

- **Visiteur :** consulte les destinations, lieux et activités actifs, recherche et filtre le catalogue.
- **Touriste :** gère ses favoris et avis, crée ses voyages et organise ses itinéraires.
- **Administrateur :** gère le catalogue et les comptes, modère les avis et consulte les statistiques.

- Un avis et un favori au maximum par utilisateur et par élément.
- Une note comprise entre 1 et 5 ; seuls les avis approuvés contribuent à la moyenne.
- Un touriste ne peut consulter et modifier que ses propres voyages.
- Un contenu inactif n'est pas visible dans le catalogue public.
- La suppression d'une destination contenant des lieux est bloquée.

---

## 2. Stack Technique Cible

- **Backend et vues :** PHP, Laravel 13, Blade, Eloquent.
- **Base de données :** MySQL, 12 tables relationnelles.
- **Interface :** Tailwind CSS 4, Preline UI, Alpine.js, Vite.
- **Authentification et autorisations :** rôles admin/touriste, Spatie Laravel-Permission, Policies.
- **API :** Laravel Sanctum, prévue pour un futur client mobile.
- **Qualité :** TDD avec PHPUnit / Pest.

La stack détaillée et l'architecture cible sont décrites dans la [Branche technique](./Branch_Technique/branch_tecnique.md) et l'[Architecture du système](./architecture_du_system/architecture_du_system.md).

---

## 3. Socle Actuellement Installé

- `src/composer.json` requiert PHP `^8.3`, Laravel `^13.17` et PHPUnit `^12.5.12`.
- `src/package.json` déclare Tailwind CSS 4 et Vite 8.
- Le socle Laravel contient la route `GET /hello` et son test.
- Les dépendances et fonctionnalités métier liées aux migrations, à l'authentification, aux rôles et à l'API ne sont pas encore implémentées à ce stade du Sprint 0.

**Prérequis PHP harmonisés :** le README du projet et le `composer.json` du socle exigent tous deux PHP 8.3 ou supérieur (`^8.3`).

---

# Chapitre 3 : Analyse des Usagers, Vision Produit et Product Backlog

Ce chapitre présente l'analyse des besoins des voyageurs, la vision produit et le Product Backlog de Smart Tourism.

---

## 1. Empathie et Personas

Aucune interview réelle d'utilisateur n'est consignée dans ce dépôt : la carte d'empathie et les personas sont donc des **hypothèses de conception** déduites du besoin documenté, sans citation ni chiffre inventé, et restent à confirmer par des entretiens réels ([empathie](../docs/analyse/empathie.md), [personas](../docs/analyse/personas.md)).

Les irritants retenus pour le voyageur qui prépare un séjour sont la dispersion de l'information entre plusieurs sites, la difficulté à croire des avis non modérés, la reconstruction manuelle de l'itinéraire et l'impossibilité de suivre ses favoris. Trois profils structurent la conception : le **visiteur** qui découvre sans compte, le **touriste connecté** qui garde ses favoris et organise ses voyages, et l'**administrateur** qui gère le catalogue et modère les avis.

---

## 2. Vision Produit

Smart Tourism aide les voyageurs à **découvrir des destinations, évaluer des lieux et activités, conserver leurs favoris et organiser leurs voyages** dans un même service ([vision produit](../docs/produit/vision-produit.md)).

---

## 3. Product Backlog

Le [Product Backlog](../scrum/product-backlog.md) contient **25 User Stories, 99 points et 6 sprints**. La livraison est planifiée par incréments ; les critères d'acceptation et les tests définissent la réalisation d'une story.

- Sprint 0 — Fondations : projet, migrations, authentification, rôles, layout — 18 points.
- Sprint 1 — Gestion des catégories, destinations et lieux — 11 points.
- Sprint 2 — Activités et découverte publique — 19 points.
- Sprint 3 — Favoris, avis, modération et utilisateurs — 14 points.
- Sprint 4 — Voyages et itinéraires — 14 points.
- Sprint 5 — Dashboard, recommandations, API, tests et polish — 23 points.

Seul le Sprint 0 a fait l'objet d'une revue dans ce dépôt ; il est partiellement réalisé et les sprints 1 à 5 restent planifiés.

---

## 4. Parcours Principaux

1. **Découverte :** rechercher ou filtrer → consulter les résultats actifs → ouvrir une fiche détaillée.
2. **Contribution :** se connecter → ajouter un favori ou publier un avis en attente de modération.
3. **Planification :** créer un voyage → ajouter et ordonner des étapes → consulter ou imprimer l'itinéraire jour par jour.
4. **Administration :** gérer les contenus et comptes → approuver ou rejeter les avis.

Les [parcours utilisateur](../docs/conception/user-flow.md) détaillent ces enchaînements.

---

# Chapitre 4 : Conception et Maquette Interactive

Ce chapitre décrit la démarche de design thinking, le modèle métier cible et la maquette interactive livrée à l'issue du Sprint 0.

---

## 1. Design Thinking

![Les cinq étapes du Design Thinking](./assets/design_thinking.jpg)

*Figure : les cinq étapes du Design Thinking (empathie, définition, idéation, prototype, test).*

Pour Smart Tourism, le problème de départ est la dispersion des informations nécessaires pour découvrir des lieux, lire des avis et organiser un voyage. L'empathie et la définition s'appuient sur les documents de cadrage : aucune interview réelle n'est consignée, et les personas restent des hypothèses à valider. L'idéation réunit la découverte, les favoris, les avis modérés et la planification de voyage dans un seul produit. Le prototype est la maquette interactive ; son test réalisé au Sprint 0 est une vérification technique dans un navigateur, pas un test utilisateur. Voir aussi le document [Design Thinking — Smart Tourism](./design_thinking/design_thinking.md).

---

## 2. Modèle Métier et Diagramme de Classes

Les 12 tables prévues se répartissent en trois groupes :

- **Catalogue :** `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`.
- **Contributions :** `favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`.
- **Planification :** `voyage`, `etape_lieu`, `etape_activite`.

```mermaid
classDiagram
    Utilisateur "1" --> "*" Voyage : cree
    Utilisateur "1" --> "*" FavoriLieu : enregistre
    Utilisateur "1" --> "*" FavoriActivite : enregistre
    Utilisateur "1" --> "*" AvisLieu : publie
    Utilisateur "1" --> "*" AvisActivite : publie
    Destination "1" --> "*" LieuTouristique : contient
    Destination "1" --> "*" Activite : contient
    Categorie "1" --> "*" LieuTouristique : classe
    Categorie "1" --> "*" Activite : classe
    LieuTouristique "1" --> "*" FavoriLieu : est favori dans
    LieuTouristique "1" --> "*" AvisLieu : est evalue dans
    LieuTouristique "1" --> "*" EtapeLieu : est etape de
    Activite "1" --> "*" FavoriActivite : est favorite dans
    Activite "1" --> "*" AvisActivite : est evaluee dans
    Activite "1" --> "*" EtapeActivite : est etape de
    Voyage "1" --> "*" EtapeLieu : ordonne
    Voyage "1" --> "*" EtapeActivite : ordonne
```

*Figure : relations du modèle cible (source Mermaid : [diagramme-de-classes.mmd](./assets/diagramme-de-classes.mmd)).*

Les relations décrites sont un modèle cible. Les migrations métier correspondantes ne sont pas encore implémentées ; le [Product Backlog](../scrum/product-backlog.md) et la [note de cadrage](../docs/cadrage/note-cadrage.md) détaillent les contraintes attendues.

---

## 3. Maquette Interactive

La maquette interactive du [parcours de découverte](../docs/conception/maquettes/index.html) présente des contenus illustratifs. Elle démontre des interactions de recherche, de filtrage, de favoris et de consultation de fiches ; elle ne constitue pas l'application métier Laravel. La direction visuelle est définie dans l'[UI kit](../docs/conception/ui-kit.md).

---

## 4. Organisation en Branches (2TUP)

La conception rapproche les besoins et l'architecture à travers les parcours, le modèle métier et la maquette, en distinguant la branche fonctionnelle de la branche technique. Voir le document [Organisation de l'analyse en branches](./2TUP/rapport-methode-agile-template.md).

---

# Chapitre 5 : Validation en Sprint Review 0 et Clôture Agile

Ce chapitre présente les vérifications réellement exécutées en Sprint 0, la décision de revue et la rétrospective. Le détail consigné fait foi dans le [PV de revue du Sprint 0](../sprints/pv-review-0.md) et la [rétrospective](../sprints/retrospective-0.md).

---

## 1. Ce qui a été livré en Sprint 0

- Documents de cadrage, conception et backlog présents.
- Maquette HTML interactive testée dans un navigateur.
- Socle Laravel 13 et route `GET /hello`.
- Bases MySQL de développement et de test initialisées selon le PV.
- Suite PHPUnit : **3 tests réussis, 5 assertions**.

## 2. Vérifications Exécutées

- **Maquette (navigateur Edge headless piloté par CDP) :** rendu initial, filtres combinés destination et catégorie, recherche sans correspondance puis réinitialisation, modale, favoris et menu mobile vérifiés.
- **Cycle TDD réellement observé :** `HelloWorldTest` en échec 404 avant l'implémentation, puis au vert après l'ajout du contrôleur, de la vue et de la route.
- **Route et tests :** `php artisan route:list` affiche `GET|HEAD /hello`, la suite complète est au vert et Pint a été exécuté.

## 3. Décision de Revue

Décision prononcée au Sprint 0 : **GO technique sur le périmètre réellement livré** (documents, maquette testée, socle Laravel `/hello` au vert), parce que chaque résultat ci-dessus a été réellement exécuté.

Réserve attachée au GO : il ne couvre pas le MVP complet. Démarrer le Sprint 1 suppose de traiter d'abord les stories restantes du Sprint 0 et de confirmer les personas par de vraies interviews.

## 4. Rétrospective 0

Ce qui a bien fonctionné : un README racine structuré a permis de cadrer sans inventer de contenu métier, le cycle TDD a été réellement observé, les bases MySQL ont été créées et migrées sans erreur, et la maquette a été testée dans un vrai navigateur.

Difficultés rencontrées : les personas restent des hypothèses faute d'interviews réelles, et le périmètre du socle livré reste inférieur au Sprint 0 complet du backlog.

Actions d'amélioration retenues : implémenter US-03, puis US-04 et US-05 en TDD ; mener des interviews réelles et réécrire l'analyse à partir de sources datées ; relire l'ensemble avant tout commit.

## 5. Limites et Éléments Restants

- US-03 : migrations des 12 tables et contraintes.
- US-04 : authentification et rôles.
- US-05 : layout Blade responsive complet.
- Sprints 1 à 5 : développement des fonctionnalités prévues, avec tests et revues successives.

Le résultat de Sprint 0 est un socle et une maquette, pas le MVP complet.

---

# Chapitre 6 : Conclusion et Perspectives

Ce chapitre dresse le bilan du Sprint 0 et présente les prochaines étapes pour la réalisation applicative.

---

## 1. Bilan du Sprint 0

- **Cadrage posé :** périmètre du MVP, règles métier et stack cible documentés, avec la distinction entre cible et socle réellement installé.
- **Conception définie :** roadmap Scrum en 6 sprints, parcours utilisateur, modèle métier des 12 tables et maquette interactive vérifiée dans un navigateur.
- **Première fondation technique :** socle Laravel 13, route `/hello` et suite PHPUnit au vert, revue avec GO technique limité au périmètre livré.
- **Limite assumée :** les migrations métier, l'authentification, les rôles et le layout complet restent à réaliser ; le MVP n'est pas terminé.

## 2. Enseignements Clés

- **Distinguer cible et livré :** présenter séparément la stack visée et le socle installé évite de déclarer livré ce qui est seulement planifié.
- **Un code de sortie ne suffit pas comme preuve :** chaque affirmation du PV s'appuie sur une sortie relue (versions, route, nombre de tests, résultats du navigateur).
- **Tester dans un vrai navigateur :** déclencher réellement les interactions de la maquette coûte moins cher que de déboguer des comportements supposés.

## 3. Perspectives vers les Sprints 1 à 5

1. Terminer US-03 : migrations et contraintes des 12 tables.
2. Terminer US-04 : authentification et rôles admin/touriste.
3. Terminer US-05 : layout Blade responsive.
4. Construire ensuite le catalogue, les favoris, les avis, les itinéraires et les fonctions d'administration sprint par sprint, en TDD.

### Une vision complète, construite progressivement.

Smart Tourism propose une plateforme de découverte et d'organisation de voyages. Son périmètre cible est défini dans un backlog de six sprints ; le Sprint 0 a posé le cadrage, la maquette et un premier socle Laravel, et les fonctionnalités principales restent à réaliser.

