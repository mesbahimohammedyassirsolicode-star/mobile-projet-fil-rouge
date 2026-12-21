# Chapitre 3 : Analyse des Usagers, Vision Produit et Product Backlog

Ce chapitre présente l'analyse des besoins des voyageurs, la vision produit et le Product Backlog de Smart Tourism.

---

## 1. Empathie et Personas

Aucune interview réelle d'utilisateur n'est consignée dans ce dépôt : la carte d'empathie et les personas sont donc des **hypothèses de conception** déduites du besoin documenté, sans citation ni chiffre inventé, et restent à confirmer par des entretiens réels ([empathie](../../docs/analyse/empathie.md), [personas](../../docs/analyse/personas.md)).

Les irritants retenus pour le voyageur qui prépare un séjour sont la dispersion de l'information entre plusieurs sites, la difficulté à croire des avis non modérés, la reconstruction manuelle de l'itinéraire et l'impossibilité de suivre ses favoris. Trois profils structurent la conception : le **visiteur** qui découvre sans compte, le **touriste connecté** qui garde ses favoris et organise ses voyages, et l'**administrateur** qui gère le catalogue et modère les avis.

---

## 2. Vision Produit

Smart Tourism aide les voyageurs à **découvrir des destinations, évaluer des lieux et activités, conserver leurs favoris et organiser leurs voyages** dans un même service ([vision produit](../../docs/produit/vision-produit.md)).

---

## 3. Product Backlog

Le [Product Backlog](../../scrum/product-backlog.md) contient **25 User Stories, 99 points et 6 sprints**. La livraison est planifiée par incréments ; les critères d'acceptation et les tests définissent la réalisation d'une story.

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

Les [parcours utilisateur](../../docs/conception/user-flow.md) détaillent ces enchaînements.
