# Cahier des charges — Smart Tourism

## 1. Contexte et enjeux

Les informations touristiques sont réparties sur plusieurs sites. Le voyageur doit rechercher des lieux, comparer des activités et des avis, puis reconstruire son itinéraire. Smart Tourism vise à réunir la découverte, l'évaluation et l'organisation d'un voyage dans une plateforme web.

## 2. Utilisateurs

- **Visiteur :** consulte les destinations, lieux et activités disponibles.
- **Touriste :** gère ses favoris, publie des avis et organise ses voyages.
- **Administrateur :** gère le catalogue et les comptes, modère les avis et consulte les statistiques.

La carte d'empathie et les personas sont issus des entretiens menés par l'auteur auprès de Yassir, Hanae et Mohammed.

## 3. Besoins fonctionnels du MVP

- Consulter les destinations et leurs lieux et activités actifs.
- Rechercher par mot-clé et filtrer par destination ou catégorie.
- Consulter une fiche détaillée avec description, adresse, horaires, prix, durée et note moyenne.
- Enregistrer des lieux et activités en favoris.
- Publier des avis notés de 1 à 5, en attente d'approbation avant publication.
- Créer des voyages avec dates, notes personnelles et étapes ordonnées.
- Afficher et imprimer l'itinéraire jour par jour.
- Gérer les catégories, destinations, lieux, activités, comptes et rôles dans l'espace administrateur.
- Proposer des recommandations selon les catégories des favoris.
- Prévoir une API Sanctum pour un futur client mobile.

## 4. Règles métier

- Un utilisateur ne peut enregistrer qu'un seul favori et un seul avis par élément.
- Les avis non approuvés ne sont pas affichés publiquement.
- Les notes moyennes utilisent uniquement les avis approuvés.
- Chaque touriste ne peut consulter et modifier que ses propres voyages.
- Une destination qui contient des lieux ne peut pas être supprimée.

## 5. Hors périmètre de la première version

Réservation d'hébergements, restaurants ou transports, paiement en ligne, application mobile native, géolocalisation et cartographie interactive. Ces sujets sont des pistes d'évolution, pas des promesses du MVP.

## 6. Contraintes et choix techniques

La cible est une application web Laravel 13 avec Blade, MySQL, Tailwind CSS 4, Preline UI et Alpine.js. Les autorisations reposent sur les rôles et Policies ; Spatie Laravel-Permission et Sanctum sont prévus dans le backlog. Les tests suivent une approche TDD avec PHPUnit / Pest.

Le futur socle exigera PHP 8.3+ (`^8.3` dans son manifeste Composer), et le README général indique le même prérequis.

## 7. Planning et état

Le Product Backlog prévoit 25 User Stories, 99 points, répartis en six sprints : fondations (socle à implémenter), puis contenu administrateur, découverte publique, favoris et avis, voyages, et dashboard, recommandations, API et tests. L'état d'avancement de l'implémentation est précisé au chapitre Réalisation du rapport.

Le détail des stories figure dans le [Product Backlog](../../scrum/product-backlog.md) et l'état vérifié dans le [PV de revue du Sprint 0](../../sprints/pv-review-0.md).
