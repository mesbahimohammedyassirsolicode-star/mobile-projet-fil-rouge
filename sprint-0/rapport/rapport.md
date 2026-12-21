# Rapport de Projet : Smart Tourism

> Document consolidé généré automatiquement.

> Date de génération : 2026-12-21

# Remerciements

Je tiens à exprimer ma profonde et sincère gratitude envers toutes les personnes qui ont contribué, de près ou de loin, à l'aboutissement de ce projet. Ce travail n'aurait pu voir le jour sans leur précieux concours, leur engagement et leur bienveillance.

En premier lieu, j'adresse mes remerciements les plus chaleureux à M. ESSARRAJ Fouad, mon encadrant pédagogique, dont les conseils avisés, la rigueur scientifique et la disponibilité permanente ont été des guides indispensables tout au long de la conduite de ce projet. Ses orientations méthodologiques et ses retours critiques ont considérablement enrichi la qualité de ce travail.

Je remercie également l'ensemble du corps professoral et administratif de Solicode pour la qualité de la formation dispensée, qui m'a fourni les outils conceptuels et techniques nécessaires à la réalisation de ce projet. Chaque cours, chaque atelier pratique et chaque projet académique ont contribué à forger les compétences mobilisées dans ce mémoire.

Ma reconnaissance va également à mes camarades de promotion pour les échanges intellectuels fructueux, l'entraide permanente et le partage de connaissances qui ont caractérisé notre cohabitation académique. Ces interactions ont nourri ma réflexion et stimulé ma créativité tout au long du processus de développement.

Enfin, je ne saurais clore ces remerciements sans exprimer ma profonde gratitude envers ma famille, dont le soutien moral et matériel m'a permis de mener mes études dans les meilleures conditions possibles. Leur foi en mes capacités a été le moteur de ma persévérance.

Merci à tous.

# Table des matières

- [1 - Remerciements](#remerciements)
- [2 - Table des matières](#table-des-matières)
- [3 - Introduction](#introduction)
- [4 - Contexte du projet](#contexte-du-projet)
- [5 - Cahier des charges](#cahier-des-charges)
- [6 - Méthodologie de travail](#méthodologie-de-travail)
- [7 - Méthode de travail](#méthode-de-travail)
- [8 - Design thinking](#design-thinking)
- [9 - Planification](#planification)
- [10 - Carte d'empathie](#carte-dempathie)
- [11 - Définition du problème](#définition-du-problème)
- [12 - Idéation](#idéation)
- [13 - Diagramme de cas d'utilisation](#diagramme-de-cas-dutilisation)
- [14 - Conception](#conception)
- [15 - Diagramme de classes](#diagramme-de-classes)
- [16 - Maquettes](#maquettes)
- [17 - Réalisation](#réalisation)
- [18 - Interfaces](#interfaces)
- [19 - Conclusion](#conclusion)

# Introduction

Le **Smart Tourism** est un projet pédagogique réalisé dans le cadre de la formation Développement Mobile à Solicode Tanger. Il vise à aider les voyageurs à découvrir des destinations, à évaluer des lieux et des activités, et à organiser leurs voyages au même endroit.

L'application permettra principalement de consulter le catalogue public des destinations, lieux et activités actifs, de gérer ses favoris et ses avis, et de construire des itinéraires personnels étape par étape, avec une administration du contenu et une modération des avis réservées à l'administrateur.

Les principaux acteurs sont le visiteur, qui découvre le catalogue sans compte, le touriste, qui gère ses favoris, ses avis et ses voyages, et l'administrateur, qui gère le catalogue, les comptes et la modération.

Le projet est conduit progressivement avec les méthodes Scrum et 2TUP : l'analyse fonctionnelle décrit les besoins des utilisateurs, tandis que l'analyse technique définit les choix d'architecture et les technologies.

# Contexte du projet

Solicode Tanger forme des apprenants aux métiers du développement numérique. Préparer un voyage oblige aujourd'hui à jongler entre plusieurs sites : un pour trouver les lieux, un autre pour comparer des activités et des avis, puis reconstruire son itinéraire dans un carnet ou un tableur. Smart Tourism répond au besoin de rendre la découverte, l'évaluation et l'organisation d'un voyage accessibles, structurées et durables, dans un seul service.

Les utilisateurs concernés sont les visiteurs, les touristes et les administrateurs de la plateforme. Le projet doit faciliter la consultation des contenus actifs, la gestion des favoris et des avis modérés, l'organisation d'itinéraires personnels et l'administration du catalogue.

# Cahier des charges

## Objectifs fonctionnels

- Permettre à chaque acteur d'accéder aux fonctionnalités correspondant à son rôle.
- Consulter les destinations, lieux et activités actifs.
- Rechercher par mot-clé et filtrer par destination et par catégorie.
- Consulter la fiche détaillée d'un lieu ou d'une activité : description, adresse, horaires, prix, durée et note moyenne.
- Enregistrer des lieux et des activités en favoris (un seul favori par utilisateur et par élément).
- Publier un avis noté de 1 à 5, en attente d'approbation avant publication (un seul avis par utilisateur et par élément).
- Créer des voyages personnels avec dates, notes et étapes ordonnées, et afficher l'itinéraire jour par jour.
- Gérer les catégories, destinations, lieux, activités, comptes et rôles dans l'espace administrateur.
- Proposer des recommandations fondées sur les catégories des favoris.
- Prévoir une API Sanctum pour un futur client mobile.

## Contraintes techniques

- Utiliser PHP, Laravel et une architecture MVC.
- Utiliser Blade pour les vues.
- Utiliser MySQL pour la persistance des données dans la version complète, avec 12 tables et des contraintes d'intégrité.
- Produire une interface responsive (Tailwind CSS, Preline UI, Alpine.js).
- Respecter les règles d'authentification et d'autorisation définies pour les rôles (un compte désactivé ne peut pas se connecter).
- Documenter les travaux avec Markdown, Mermaid et les outils de présentation du dépôt.

Les réservations, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont hors périmètre de la première version. Le détail figure dans le [cahier des charges détaillé](Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la [note de cadrage](../docs/cadrage/note-cadrage.md).

# Méthodologie de travail

Le projet est conduit selon deux axes complémentaires, dans l'esprit de la démarche 2TUP : la **branche fonctionnelle** décrit les acteurs, leurs parcours et les règles métier, tandis que la **branche technique** décrit l'architecture Laravel cible, la stack et le socle actuellement installé. L'organisation du travail suit Scrum, et la conception suit les étapes du design thinking.

Le détail de cette organisation figure dans le document [Organisation de l'analyse en branches](2TUP/rapport-methode-agile-template.md). Les chapitres suivants présentent la méthode Scrum, puis le design thinking.

# Méthode de travail

## La méthode SCRUM

La méthodologie Scrum permet de gérer le développement de Smart Tourism de manière flexible et progressive. Le projet est découpé en sprints, puis les fonctionnalités sont priorisées, réalisées, vérifiées et intégrées selon les résultats obtenus.

![Méthodologie Scrum](assets/scrum.png)

*Figure : La méthode SCRUM*

**Principe Scrum :**

- **Transparence** : visibilité complète sur les tâches, les objectifs et l'avancement du projet pour toute l'équipe.
- **Inspection** : évaluation régulière à la fin de chaque sprint afin d'identifier les erreurs, les blocages et les axes d'amélioration.
- **Adaptation** : ajustement du plan de travail en fonction des retours et des résultats obtenus lors des sprints.

**Organisation du projet en sprints :**

### Sprint 0 : fondations et première fonctionnalité vérifiée

Le Sprint 0 comprend l'initialisation du dépôt, le cadrage du projet, la modélisation fonctionnelle, la gestion du backlog, la maquette interactive et l'initialisation du socle Laravel avec la route `/hello`.

Le [Product Backlog](../scrum/product-backlog.md) prévoit 25 User Stories et 99 points répartis en 6 sprints. Le Sprint 0 est partiellement réalisé : les fondations documentaires, la maquette vérifiée dans un navigateur et le socle `/hello` testé en TDD sont livrés ; les migrations des 12 tables, l'authentification et les rôles, ainsi que le layout complet restent à terminer. La revue de sprint et la rétrospective sont consignées dans les documents de [revue](../sprints/pv-review-0.md) et de [rétrospective](../sprints/retrospective-0.md), avec une décision de GO technique limitée au périmètre réellement livré.

# Design thinking

Ainsi, l'adoption de Scrum permet d'assurer une organisation progressive du travail autour de Smart Tourism. La collaboration, les revues de sprint et les ajustements réguliers servent à maintenir l'application alignée avec les besoins de ses utilisateurs.

## Design thinking

Le Design Thinking est une approche de résolution de problèmes centrée sur l'humain. Elle vise à comprendre en profondeur les besoins réels des utilisateurs afin de concevoir des solutions innovantes, utiles et adaptées. Cette méthode est largement utilisée dans les domaines du design, de la technologie, de l'éducation et de l'innovation pour répondre à des problématiques complexes.

![Design Thinking](assets/design_thinking.jpg)

*Figure : Méthodologie Design Thinking*

Le Design Thinking est particulièrement utilisé pour :

- Encourager la créativité et l'innovation dans la conception de solutions ;
- Proposer des réponses réellement adaptées aux besoins des utilisateurs ;
- Favoriser la collaboration entre différentes équipes de travail ;
- Résoudre des problèmes complexes ou mal définis de manière structurée.

## Les étapes du Design Thinking

Le processus du Design Thinking se compose de plusieurs étapes essentielles :

- **Empathie (Empathize)** : cette étape consiste à comprendre l'utilisateur en l'observant, en l'interrogeant et en analysant son comportement. L'objectif est d'identifier ses besoins, ses attentes et ses difficultés réelles.
- **Définition du problème (Define)** : elle permet de regrouper les informations collectées afin de formuler un problème clair et centré sur l'utilisateur, souvent exprimé sous forme de question comme : « Comment pourrions-nous améliorer… ? »
- **Idéation (Ideate)** : cette phase consiste à générer un maximum d'idées possibles sans jugement, en utilisant des techniques comme le brainstorming ou le mind mapping afin de stimuler la créativité.
- **Prototype** : elle consiste à créer une version simplifiée de la solution proposée (maquette, interface ou modèle) afin de tester rapidement les idées.
- **Test** : cette dernière étape permet de tester le prototype auprès des utilisateurs, de recueillir leurs retours et d'améliorer la solution en fonction des résultats obtenus.

Le Design Thinking est donc une méthode structurée et flexible qui permet de transformer une idée en solution concrète en mettant toujours l'utilisateur au centre du processus.

Pour Smart Tourism, l'empathie et la définition s'appuient sur les documents de cadrage : aucune interview réelle d'utilisateur n'est consignée dans le dépôt, et les personas restent des hypothèses à valider. Le prototype réalisé au Sprint 0 est la maquette interactive, vérifiée techniquement dans un navigateur ; cette vérification ne vaut pas test utilisateur. Voir aussi le document [Design Thinking — Smart Tourism](design_thinking/design_thinking.md).

# Planification

Le [Product Backlog](../scrum/product-backlog.md) prévoit **25 User Stories, 99 points et 6 sprints** :

- Sprint 0 — Fondations : projet, migrations, authentification, rôles, layout — 18 points.
- Sprint 1 — Gestion des catégories, destinations et lieux — 11 points.
- Sprint 2 — Activités et découverte publique — 19 points.
- Sprint 3 — Favoris, avis, modération et utilisateurs — 14 points.
- Sprint 4 — Voyages et itinéraires — 14 points.
- Sprint 5 — Dashboard, recommandations, API, tests et polish — 23 points.

Seul le Sprint 0 a fait l'objet d'une revue dans ce dépôt. Il est **partiellement réalisé** : les documents de cadrage et de conception, la maquette vérifiée et le socle Laravel `/hello` sont livrés ; les migrations des 12 tables (US-03), l'authentification et les rôles (US-04) et le layout Blade complet (US-05) restent à terminer. Les sprints 1 à 5 restent planifiés.

# Carte d'empathie

Aucune interview réelle d'utilisateur Smart Tourism n'est consignée dans ce dépôt : la carte ci-dessous est une hypothèse de travail déduite du besoin documenté, sans citation ni profil inventé, à confirmer par de vraies interviews ([empathie](../docs/analyse/empathie.md), [personas](../docs/analyse/personas.md)).

## Persona

### Le voyageur qui prépare un séjour (visiteur puis touriste)

- **Voit** : des destinations, des lieux et des activités décrits sur plusieurs sites, avec des avis difficiles à comparer.
- **Entend** : les retours d'autres voyageurs, utiles seulement lorsqu'ils sont publiés après modération.
- **Pense** : aux choses à visiter et à noter, et à transformer ses idées en itinéraire daté.
- **Ressent** : frustration de jongler entre plusieurs onglets et documents, et inquiétude de rater une visite ou un horaire.

Ses douleurs retenues sont la dispersion de l'information, des avis non fiables, un itinéraire à reconstruire manuellement et des favoris impossibles à suivre.

### L'administrateur du catalogue

- **Voit** : le catalogue des destinations, lieux et activités, et les avis en attente de modération.
- **Entend** : les retours des voyageurs et leurs demandes de correction.
- **Pense** : à publier un catalogue propre et à empêcher les avis abusifs d'atteindre les visiteurs.
- **Ressent** : une charge mentale si chaque modification exige des vérifications manuelles dispersées.

Ses douleurs retenues sont les avis en attente non traités, les contenus inactifs encore visibles et la suppression d'une destination encore utilisée par des lieux.

# Définition du problème

Les informations utiles à la préparation d'un voyage ne sont pas suffisamment centralisées et faciles à consulter. Les voyageurs doivent pouvoir découvrir des lieux et des activités, comparer des avis fiables et organiser leurs visites ; ils doivent pouvoir garder leurs favoris et construire un itinéraire, sans reconstruire manuellement leurs notes à chaque projet de voyage.

Smart Tourism vise à résoudre ce problème en proposant une plateforme de découverte et d'organisation structurée autour de trois acteurs : le visiteur, qui consulte le catalogue public, le touriste, qui gère ses favoris, ses avis et ses voyages, et l'administrateur, qui gère le catalogue, les comptes et la modération.

# Idéation

Les idées retenues pour le MVP, issues des documents de cadrage, réunissent la découverte, l'évaluation et l'organisation dans un seul produit :

- un catalogue public des destinations, lieux et activités actifs, avec recherche et filtres ;
- des fiches détaillées complètes et une note moyenne calculée uniquement à partir des avis approuvés ;
- des favoris personnels, avec unicité par utilisateur et par élément ;
- des avis notés de 1 à 5, modérés avant publication ;
- des voyages personnels découpés en étapes ordonnées, affichables et imprimables jour par jour ;
- des recommandations fondées sur les catégories des favoris ;
- une administration du catalogue, des comptes et de la modération, et une API Sanctum prévue pour un futur client mobile.

La réservation, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont écartées de cette première version.

# Diagramme de cas d'utilisation

```mermaid
flowchart LR
    Visiteur[Visiteur]
    Touriste[Touriste]
    Admin[Administrateur]

    UC1[Consulter les destinations actives]
    UC2[Rechercher et filtrer le catalogue]
    UC3[Consulter la fiche d'un lieu ou d'une activité]
    UC4[Gérer ses favoris]
    UC5[Publier un avis noté]
    UC6[Gérer ses voyages et ses étapes]
    UC7[Gérer le catalogue]
    UC8[Modérer les avis]
    UC9[Gérer les comptes et les rôles]

    Visiteur --> UC1
    Visiteur --> UC2
    Visiteur --> UC3
    Touriste --> UC1
    Touriste --> UC2
    Touriste --> UC3
    Touriste --> UC4
    Touriste --> UC5
    Touriste --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
```

# Conception

La conception rapproche les besoins et l'architecture à travers les parcours utilisateur, le modèle métier et la maquette. Elle distingue la branche fonctionnelle — acteurs, parcours et règles métier — de la branche technique — application Laravel monolithique rendue côté serveur, base MySQL, vues Blade et interactions légères en Alpine.js.

Le modèle cible compte 12 tables réparties en catalogue (`utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`), contributions (`favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`) et planification (`voyage`, `etape_lieu`, `etape_activite`). La stack cible et le socle actuellement installé sont détaillés dans la [Branche technique](Branch_Technique/branch_tecnique.md) et l'[Architecture du système](architecture_du_system/architecture_du_system.md) ; les parcours figurent dans le document [user flow](../docs/conception/user-flow.md).

# Diagramme de classes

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

*Figure : relations du modèle cible (source Mermaid : [diagramme-de-classes.mmd](assets/diagramme-de-classes.mmd)).*

Les relations décrites sont un modèle cible, à implémenter par des migrations versionnées (US-03) avec leurs contraintes : unicité des favoris et des avis par utilisateur et par élément, note comprise entre 1 et 5, et suppression d'une destination contenant des lieux bloquée. La note moyenne est calculée à partir des avis approuvés, jamais stockée comme valeur de référence.

# Maquettes

La maquette interactive du [parcours de découverte](../docs/conception/maquettes/index.html) présente des contenus illustratifs. Elle démontre des interactions de recherche, de filtrage par destination et par catégorie, de favoris et de consultation de fiches, avec un état vide explicite lorsqu'aucun résultat ne correspond.

![Page d'accueil de la maquette Smart Tourism](assets/maquette-accueil.png)

*Figure : page d'accueil de la maquette — hero, recherche et filtres par catégorie.*

![Catalogue de la maquette Smart Tourism](assets/maquette-catalogue.png)

*Figure : catalogue de la maquette — cartes de lieux et d'activités filtrables.*

Captures de la maquette HTML interactive du Sprint 0 : les contenus affichés sont des exemples illustratifs, pas des données publiées, et la maquette ne constitue pas l'application métier Laravel.

La maquette a été vérifiée techniquement dans un navigateur au Sprint 0 ; elle ne constitue pas l'application métier Laravel et ne remplace pas le layout Blade complet (US-05). La direction visuelle est définie dans l'[UI kit](../docs/conception/ui-kit.md).

# Réalisation

## Éléments vérifiés au Sprint 0

- Documents de cadrage, conception et backlog présents.
- Maquette HTML testée dans un navigateur ; filtres, recherche, état vide, modale, favoris et menu mobile vérifiés.
- Socle Laravel 13 et route `GET /hello`, avec un cycle TDD réellement observé (test en échec 404, puis au vert après implémentation).
- Bases MySQL de développement et de test initialisées selon le [PV de revue](../sprints/pv-review-0.md).
- Suite PHPUnit : **3 tests réussis, 5 assertions**.

## Travail restant

- US-03 : migrations des 12 tables et contraintes.
- US-04 : authentification et rôles.
- US-05 : layout Blade responsive complet.
- Sprints 1 à 5 : développement des fonctionnalités prévues, avec tests et revues successives.

Le résultat du Sprint 0 est un socle et une maquette, pas le MVP complet. Les vérifications et les limites sont consignées dans le [PV de revue](../sprints/pv-review-0.md) et la [rétrospective](../sprints/retrospective-0.md).

# Interfaces

L'interface cible est une application web rendue côté serveur : les pages sont produites avec Blade, Tailwind CSS et Preline UI assurent des vues responsive, et Alpine.js ajoute des interactions légères (filtres, favoris) sans SPA.

Au Sprint 0, seule la maquette HTML interactive est réalisée et vérifiée dans un navigateur ; elle montre l'expérience visée sans constituer l'application métier. Le layout Blade responsive complet, avec en-tête, navigation et pied de page sur toutes les vues, reste à implémenter (US-05), à partir de l'[UI kit](../docs/conception/ui-kit.md) et des [parcours utilisateur](../docs/conception/user-flow.md).

# Conclusion

Smart Tourism propose une plateforme de découverte et d'organisation de voyages. Son périmètre cible est défini dans un backlog de six sprints (25 User Stories, 99 points).

Le Sprint 0 a posé le cadrage, la conception, une maquette vérifiée dans un navigateur et un premier socle Laravel testé en TDD, avec un GO technique limité au périmètre réellement livré. Les migrations métier des 12 tables, l'authentification et les rôles, le layout complet et les fonctionnalités principales restent à réaliser, en commençant par US-03, US-04 et US-05, puis par le catalogue, les favoris, les avis, les itinéraires et l'administration sprint par sprint.

### Une vision complète, construite progressivement.
