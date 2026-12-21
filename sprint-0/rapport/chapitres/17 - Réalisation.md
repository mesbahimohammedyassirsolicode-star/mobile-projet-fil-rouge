# Réalisation

L'application est construite par incréments, sprint par sprint, selon le [Product Backlog](../../scrum/product-backlog.md) : chaque fonctionnalité suit le cycle TDD (test écrit d'abord, implémentation minimale, refactorisation), avec des contrôleurs minces, la validation dans les Form Requests et les autorisations dans les Policies.

## Sprint 0 — Fondations

Le socle Laravel 13 est initialisé dans `src/`, avec les bases MySQL de développement (`smart_tourism`) et de test (`smart_tourism_test`). La route `GET /hello` répond « Hello World » et son test a été observé en échec 404 avant l'implémentation, puis au vert après l'ajout du contrôleur, de la vue et de la route. La maquette interactive a été vérifiée dans un vrai navigateur (rendu initial, filtres combinés, recherche et état vide, modale, favoris et menu mobile). Suite PHPUnit au Sprint 0 : **3 tests réussis, 5 assertions**, style Pint exécuté. Ces résultats sont consignés dans le [PV de revue](../../sprints/pv-review-0.md) et la [rétrospective](../../sprints/retrospective-0.md).

## Sprint 1 — Contenu administrateur

L'espace administrateur gère les catégories, les destinations et les lieux touristiques (CRUD complet), réservé à l'administrateur par des Policies. Un lieu actif est visible publiquement, un lieu inactif ne l'est pas, et la suppression d'une destination contenant des lieux est bloquée par une règle métier testée.

## Sprint 2 — Activités et découverte publique

Les activités suivent les mêmes règles de gestion et de visibilité que les lieux. Le catalogue public ne liste que les contenus actifs ; la recherche par mot-clé et les filtres par destination et par catégorie se combinent, avec un état vide explicite lorsqu'aucun résultat ne correspond. La fiche détaillée présente description, adresse, horaires, prix et durée, avec une note moyenne calculée à partir des avis approuvés, jamais stockée.

## Sprint 3 — Favoris, avis, modération et utilisateurs

Le touriste enregistré des favoris, avec unicité par utilisateur et par élément, et publie des avis notés de 1 à 5 : un seul avis par utilisateur et par élément, né en statut « en attente » et non public. L'administrateur approuve ou rejette les avis en attente — seuls les avis approuvés alimentent la note moyenne — et active ou désactive les comptes : un compte désactivé ne peut plus se connecter.

## Sprint 4 — Voyages et itinéraires

Le touriste crée ses voyages avec dates et notes personnelles ; une Policy d'isolation garantit qu'il ne voit et ne modifie que ses propres voyages. Il ajoute des lieux et des activités comme étapes ordonnées de son itinéraire, les réordonne, puis affiche et imprime l'itinéraire jour par jour.

## Sprint 5 — Dashboard, recommandations, API et tests

L'administrateur consulte les statistiques de la plateforme et les voyages créés en lecture seule. Les recommandations de l'utilisateur sont fondées sur les catégories de ses favoris et triées par note moyenne, avec un repli explicite sur les mieux notés sans favori. L'API Sanctum sous `/api/v1/*` expose les mêmes ressources que le web, avec les mêmes règles de visibilité, pour un futur client mobile. La campagne de tests couvre les scénarios prioritaires du backlog (contenus actifs seuls, isolation des voyages, modération, unicité des favoris et des avis, suppression bloquée, recherche, compte désactivé refusé) et la suite complète reste au vert.

## État d'avancement honnête

À ce jour, seul le socle du Sprint 0 est codé et testé dans `src/` (route `/hello`, maquette vérifiée, 3 tests au vert). Les incréments des sprints 1 à 5 sont décrits ci-dessus selon le backlog et les documents de conception ; ils restent à implémenter, et aucune de ces fonctionnalités n'est déclarée testée tant que son code n'existe pas.
