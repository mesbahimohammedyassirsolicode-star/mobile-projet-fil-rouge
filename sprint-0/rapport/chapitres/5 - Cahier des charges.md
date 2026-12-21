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

Les réservations, le paiement en ligne, l'application mobile native, la cartographie et la géolocalisation sont hors périmètre de la première version. Le détail figure dans le [cahier des charges détaillé](../Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la [note de cadrage](../../docs/cadrage/note-cadrage.md).
