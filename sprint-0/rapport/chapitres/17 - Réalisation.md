# Réalisation

L'application sera construite par incréments, sprint par sprint, selon le [Product Backlog](../../scrum/product-backlog.md) : chaque fonctionnalité suivra le cycle TDD (test écrit d'abord, implémentation minimale, refactorisation), avec des contrôleurs minces, la validation dans les Form Requests et les autorisations dans les Policies. Les incréments décrits ci-dessous sont présentés selon l'ordre des sprints du backlog ; seul le livrable du Sprint 0 est déjà produit, comme précisé dans la section « État d'avancement honnête ».

## Sprint 0 — Fondations

**Périmètre du Sprint 0 — aucun code :** conformément à la [fiche du Sprint 0](../../sprints/sprint-0.md), ce sprint se limite au cadrage, à l'étude des utilisateurs, à la conception et à la maquette de la page d'accueil testée en navigateur. Aucun code n'a été produit au Sprint 0 : le socle Laravel et les fondations (US-01 à US-05) seront implémentés ensuite, en prérequis du Sprint 1.

Le Sprint 0 a livré un livrable de conception : la maquette HTML responsive ([parcours de découverte](../../docs/conception/maquettes/index.html)) et les documents de cadrage et de conception. La maquette a été vérifiée dans un vrai navigateur (rendu initial, filtres combinés, recherche et état vide, modale, favoris et menu mobile) ; ces vérifications sont consignées dans le [PV de revue](../../sprints/pv-review-0.md) et la [rétrospective](../../sprints/retrospective-0.md). Aucun code des fondations n'existe encore dans ce dépôt (pas de dossier `src/`) : le socle Laravel et la route `/hello`, les deux bases MySQL de développement (`smart_tourism`) et de test (`smart_tourism_test`), les migrations des 12 tables, l'authentification et les rôles, puis le layout Blade responsive restent à implémenter en prérequis, avant le Sprint 1.

## Sprint 1 — Gestion des catégories, destinations et lieux

L'espace administrateur gère les catégories, les destinations et les lieux touristiques (CRUD complet), réservé à l'administrateur par des Policies. Un lieu actif est visible publiquement, un lieu inactif ne l'est pas, et la suppression d'une destination contenant des lieux est bloquée par une règle métier testée.

## Sprint 2 — Activités et découverte publique

Les activités suivent les mêmes règles de gestion et de visibilité que les lieux. Le catalogue public ne liste que les contenus actifs ; la recherche par mot-clé et les filtres par destination et par catégorie se combinent, avec un état vide explicite lorsqu'aucun résultat ne correspond. La fiche détaillée présente description, adresse, horaires, prix et durée, avec une note moyenne calculée à partir des avis approuvés, jamais stockée.

## Sprint 3 — Favoris, avis, modération et utilisateurs

Le touriste enregistré des favoris, avec unicité par utilisateur et par élément, et publie des avis notés de 1 à 5 : un seul avis par utilisateur et par élément, né en statut « en attente » et non public. L'administrateur approuve ou rejette les avis en attente — seuls les avis approuvés alimentent la note moyenne — et active ou désactive les comptes : un compte désactivé ne peut plus se connecter.

## Sprint 4 — Voyages et itinéraires

Le touriste crée ses voyages avec dates et notes personnelles ; une Policy d'isolation garantit qu'il ne voit et ne modifie que ses propres voyages. Il ajoute des lieux et des activités comme étapes ordonnées de son itinéraire, les réordonne, puis affiche et imprime l'itinéraire jour par jour.

## Sprint 5 — Dashboard, recommandations, API, tests et polish

L'administrateur consulte les statistiques de la plateforme et les voyages créés en lecture seule. Les recommandations de l'utilisateur sont fondées sur les catégories de ses favoris et triées par note moyenne, avec un repli explicite sur les mieux notés sans favori. L'API Sanctum sous `/api/v1/*` expose les mêmes ressources que le web, avec les mêmes règles de visibilité, pour un futur client mobile. La campagne de tests couvre les scénarios prioritaires du backlog (contenus actifs seuls, isolation des voyages, modération, unicité des favoris et des avis, suppression bloquée, recherche, compte désactivé refusé) et la suite complète reste au vert.

## État d'avancement honnête

À ce jour, le seul livrable produit et vérifié est la maquette HTML du Sprint 0 (rendu et interactions contrôlés dans un navigateur réel). Aucune story du backlog n'est encore implémentée ni testée : il n'existe pas de code dans `src/`. Les incréments décrits ci-dessus pour les sprints 1 à 5, ainsi que les fondations du Sprint 0 qui les précèdent en prérequis, restent à implémenter selon le backlog et les documents de conception ; aucune de ces fonctionnalités n'est déclarée testée tant que son code n'existe pas.
