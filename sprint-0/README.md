# Smart Tourism

**Découvrir des destinations, préparer son voyage, garder ses favoris — en un seul endroit.**

Smart Tourism est une plateforme web qui aide les voyageurs à découvrir des destinations touristiques, explorer les lieux et activités à visiter, enregistrer leurs favoris, partager leurs avis et construire leur itinéraire de voyage étape par étape. Un tableau de bord administrateur permet de gérer tout le contenu de la plateforme.

> **Expliquer Smart Tourism en 30 secondes :** « C'est un site où un touriste peut chercher une destination comme Tanger, voir ses lieux et activités avec les avis des autres voyageurs, mettre ses préférés en favoris, puis organiser son voyage en ajoutant ces lieux comme étapes ordonnées de son itinéraire. L'administrateur, lui, gère le catalogue et modère les avis. »

---

## 1. Le problème et la réponse

Préparer un voyage oblige souvent à jongler entre plusieurs sites : un pour trouver les lieux, un autre pour les avis, un carnet ou un tableur pour l'itinéraire. Smart Tourism centralise ces trois besoins :

1. **Découvrir** — destinations, lieux touristiques et activités, avec recherche et filtres.
2. **Évaluer** — notes et avis de la communauté, modérés avant publication.
3. **Organiser** — favoris personnels et voyages découpés en étapes ordonnées, prêts à suivre.

## 2. Fonctionnalités

### Espace public (sans compte)

- Consulter les destinations actives et leurs lieux et activités.
- Rechercher par mot-clé, filtrer par destination et par catégorie.
- Voir les fiches détaillées : description, adresse, horaires, prix, durée, note moyenne.

### Espace touriste (compte requis)

- Enregistrer des lieux et des activités en favoris.
- Publier une note (1 à 5) et un commentaire sur un lieu ou une activité.
- Créer des voyages et construire un itinéraire : étapes ordonnées, dates, notes personnelles.
- Recevoir des recommandations basées sur les catégories de ses favoris.
- Afficher et imprimer son itinéraire jour par jour.

### Administration

- Gérer les catégories, destinations, lieux et activités (CRUD complet).
- Modérer les avis : approuver ou rejeter avant publication.
- Activer/désactiver les comptes et gérer les rôles.
- Consulter les statistiques de la plateforme et les voyages créés (lecture seule).

### Hors périmètre MVP

La réservation d'hôtels, de restaurants et de transports, ainsi que le paiement en ligne, ne font **pas** partie de la première version. Smart Tourism est une plateforme de **découverte et d'organisation**, pas une plateforme de réservation.

## 3. Stack technique

| Couche | Technologie | Rôle dans le projet |
|---|---|---|
| Backend | **Laravel** (PHP) | MVC, Eloquent, Blade, validation, migrations |
| Base de données | **MySQL** | 12 tables relationnelles, contraintes d'intégrité |
| Présentation | **Tailwind CSS + Preline UI** | Interfaces responsive, composants réutilisables |
| Réactivité | **Alpine.js** | Favoris, notation, filtres, réordonnancement — sans SPA |
| Sécurité | **Spatie Laravel-Permission + Policies + Sanctum** | Rôles admin/touriste, autorisations par ressource, API mobile |
| Tests | **TDD — Pest / PHPUnit** | Test d'abord (Red → Green → Refactor) à chaque fonctionnalité |
| Environnement | **Windows / PowerShell**, Composer, npm, Git | Développement, tests et versionnement |
| Mobile (futur) | **NativePHP ou Kotlin** | Application mobile via l'API Sanctum, hors MVP |

Le détail et la justification de chaque choix sont dans le [dossier technique](docs/cadrage/stack-technique.md).

## 4. Architecture

Application web **monolithique rendue côté serveur** : Laravel génère les pages (Blade), Alpine.js ajoute les interactions dans le navigateur, et une API Sanctum expose les mêmes ressources pour un futur client mobile.

```text
Navigateur (Blade + Tailwind/Preline + Alpine.js)
                    |
             Routes Laravel
                    |
        Controllers (minces) + FormRequests
                    |
        Policies (autorisations) + Services
                    |
             Modèles Eloquent
                    |
                  MySQL
```

Règles du projet : les contrôleurs restent minces, la validation vit dans les FormRequests, les autorisations dans les Policies, et tout changement de schéma passe par une migration versionnée.

## 5. Modèle de données

Base `smart_tourism` — **12 tables** :

| Table | Rôle |
|---|---|
| `utilisateur` | Comptes (touristes et administrateur) |
| `destination` | Destinations touristiques |
| `categorie` | Catégories de lieux et d'activités |
| `lieu_touristique` | Lieux et attractions à visiter |
| `activite` | Activités proposées |
| `favori_lieu` / `favori_activite` | Favoris des utilisateurs |
| `avis_lieu` / `avis_activite` | Notes et commentaires (modérés) |
| `voyage` | Voyages créés par les utilisateurs |
| `etape_lieu` / `etape_activite` | Étapes ordonnées d'un itinéraire |

Règles d'intégrité notables : un seul avis et un seul favori par utilisateur et par élément ; note d'avis entre 1 et 5 ; avis visible uniquement après approbation ; suppression d'une destination bloquée tant qu'elle contient des lieux ; note moyenne **calculée** à partir des avis approuvés, jamais stockée.

Le résumé du schéma est dans la [note de cadrage](docs/cadrage/note-cadrage.md) ; les migrations versionnées porteront le schéma lors de l'implémentation des fondations (US-03) — aucun code Laravel n'existe encore dans ce snapshot Sprint 0.

## 6. Sécurité et rôles

- **Rôles (Spatie) :** `admin` gère le contenu, la modération et les utilisateurs ; `touriste` gère ses favoris, avis et voyages.
- **Policies :** un touriste ne peut voir et modifier que **ses** voyages ; seul l'admin approuve ou rejette un avis.
- **Authentification :** session Laravel pour le web, jetons Sanctum pour l'API ; mots de passe hachés, jamais en clair.
- **Validation :** toutes les entrées sont validées côté serveur ; un compte désactivé ne peut plus se connecter.

## 7. État du projet

> **Statut :** cadrage, empathie, conception et maquette sont terminés ; l'application se construira sprint par sprint — le socle Laravel reste à implémenter avant les fonctionnalités.

- ✅ Cahier des charges et modèle de données (12 tables) validés.
- ✅ Entretiens d'empathie menés auprès de Yassir, Hanae et Mohammed : carte d'empathie et personas dans [`docs/analyse/`](docs/analyse/).
- ✅ Stack technique arrêtée et justifiée (dossier technique), parcours utilisateur, UI kit et maquette HTML vérifiée dans un navigateur (`docs/conception/maquettes/index.html`).
- ✅ Product Backlog Scrum : 25 User Stories, 99 points, 6 sprints — voir [`scrum/product-backlog.md`](scrum/product-backlog.md).
- 🧩 Socle Laravel : **absent de ce snapshot Sprint 0** (maquettes et documents uniquement) ; US-01 à US-05 restent à implémenter en prérequis avant le Sprint 1 — voir [`sprints/pv-review-0.md`](sprints/pv-review-0.md).
- 🧩 Incréments suivants du backlog, décrits au chapitre Réalisation du rapport : migrations des 12 tables (US-03), authentification et rôles (US-04), layout Blade complet (US-05), puis contenu, découverte, favoris/avis, voyages, recommandations, API et tests (sprints 1 à 5).

## 8. Installation (sprints suivants — aucun code Laravel dans le snapshot Sprint 0)

Le Sprint 0 se limite aux documents et à la maquette HTML autonome
(`docs/conception/maquettes/index.html`, à ouvrir dans un navigateur).
Les commandes ci-dessous s'appliqueront lorsque les fondations
Laravel seront implémentées (US-01 à US-05, en prérequis avant le Sprint 1).

Prérequis (à venir) : PHP 8.3+ (le `composer.json` du socle exigera `^8.3`), Composer, Node.js + npm, MySQL (XAMPP ou service local), Git.

```powershell
composer create-project laravel/laravel src
cd src
composer require spatie/laravel-permission
php artisan install:api
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install
npm install preline alpinejs
```

Puis configurer `.env` (`DB_DATABASE=smart_tourism`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` — jamais commités) et `.env.testing` (`DB_DATABASE=smart_tourism_test`), et lancer :

```powershell
php artisan migrate --seed
php artisan test
npm run dev
php artisan serve
```

Le bilan vérifié du Sprint 0 est dans [`sprints/pv-review-0.md`](sprints/pv-review-0.md).

## 9. Tests

Chaque fonctionnalité suit le cycle TDD : **Red** (test qui échoue) → **Green** (implémentation minimale) → **Refactor**. Scénarios prioritaires : visibilité des seuls contenus actifs, isolation des voyages entre utilisateurs, modération des avis, unicité favoris/avis, suppression bloquée d'une destination non vide, recherche et filtres, compte désactivé refusé.

```powershell
php artisan test
php artisan test --filter Avis
```

## 10. Méthode de travail — Scrum

Le projet avance par sprints incrémentaux, chaque sprint livrant une partie fonctionnelle et testée :

| Sprint | Objectif | Points |
|---|---|---|
| Sprint 0 | Fondations : projet, migrations, auth, rôles, layout | 18 |
| Sprint 1 | Contenu admin : catégories, destinations, lieux | 11 |
| Sprint 2 | Activités, découverte publique, recherche | 19 |
| Sprint 3 | Favoris, avis, modération, utilisateurs | 14 |
| Sprint 4 | Voyages et itinéraires | 14 |
| Sprint 5 | Dashboard, recommandations, API Sanctum, tests, polish | 23 |

Détail des 25 User Stories et critères d'acceptation : [`scrum/product-backlog.md`](scrum/product-backlog.md).

## 11. Questions fréquentes

**Pourquoi Laravel plutôt que du PHP natif ?**
Pour 12 entités avec authentification, rôles, modération et itinéraires, Laravel fournit MVC, migrations versionnées, validation et protections de sécurité intégrées. Le PHP natif exigerait d'écrire et maintenir tout cela à la main, sprint après sprint.

**Pourquoi pas de réservation ni de paiement ?**
C'est un choix de périmètre : le MVP prouve la découverte et l'organisation de voyage. La réservation suppose des partenaires, des stocks et des transactions — une autre plateforme. Elle pourra venir après validation du MVP.

**Comment fonctionnent les recommandations ?**
Version 1, règle explicite : les lieux et activités des catégories présentes dans les favoris de l'utilisateur, triés par note moyenne. Sans favoris, repli sur les mieux notés. Pas de boîte noire : la règle est testable.

**Comment la qualité des avis est-elle assurée ?**
Chaque avis naît en statut « en attente » et n'apparaît publiquement qu'après approbation de l'admin. Un utilisateur ne peut publier qu'un seul avis par lieu ou activité, et les notes moyennes ne comptent que les avis approuvés.

**Y aura-t-il une application mobile ?**
C'est prévu comme évolution : l'API Sanctum (Sprint 5) exposera les ressources. NativePHP réutiliserait l'écosystème Laravel ; Kotlin donnerait le natif Android complet (géolocalisation, hors-ligne).

## 12. Documentation du projet

| Document | Contenu |
|---|---|
| [`docs/cadrage/note-cadrage.md`](docs/cadrage/note-cadrage.md) | Problème, périmètre MVP, acteurs, contraintes |
| [`docs/cadrage/stack-technique.md`](docs/cadrage/stack-technique.md) | Stack, architecture, bases dev/test, installation du socle |
| [`docs/produit/vision-produit.md`](docs/produit/vision-produit.md) | Vision, proposition de valeur, hors périmètre |
| [`scrum/product-backlog.md`](scrum/product-backlog.md) | 25 User Stories, 99 points, 6 sprints, Definition of Done |
| [`docs/analyse/empathie.md`](docs/analyse/empathie.md) | Carte d'empathie issue des entretiens avec Yassir, Hanae et Mohammed |
| [`docs/analyse/personas.md`](docs/analyse/personas.md) | Personas Yassir (visiteur), Hanae (touriste), Mohammed (administrateur) |
| [`docs/conception/user-flow.md`](docs/conception/user-flow.md) | Parcours découverte, favoris/avis, voyages, admin |
| [`docs/conception/ui-kit.md`](docs/conception/ui-kit.md) | Composants, couleurs, responsive, accessibilité |
| [`docs/conception/maquettes/index.html`](docs/conception/maquettes/index.html) | Maquette interactive Sprint 0 (contenu d'exemple) |
| [`docs/conception/maquettes-sprint-1.md`](docs/conception/maquettes-sprint-1.md) | Spécification de la maquette d'accueil et protocole de test Sprint Review 0 |
| [`presentation/presntation.md`](presentation/presntation.md) | Bilan du Sprint 0 |
| [`presentation/bilan-sprint-0.pdf`](presentation/bilan-sprint-0.pdf) | Export PDF du bilan du Sprint 0 |
| [`presentation/presentation-finale.md`](presentation/presentation-finale.md) | Présentation générale du projet et de son avancement |
| [`presentation/presentation-finale.pdf`](presentation/presentation-finale.pdf) | Export PDF de la présentation générale |
| [`sprints/sprint-0.md`](sprints/sprint-0.md) | Fiche du Sprint 0 : objectif, travail réalisé et bilan |
| [`sprints/pv-review-0.md`](sprints/pv-review-0.md) | PV de revue du Sprint 0 (vérifications réelles du 17/12/2026) |
| [`sprints/retrospective-0.md`](sprints/retrospective-0.md) | Rétrospective du Sprint 0 et actions d'amélioration |
| [`legacy/README.md`](legacy/README.md) | Livrables et prototypes antérieurs conservés pour référence |

## 13. Évolutions possibles

Cartographie et géolocalisation des lieux, upload d'images, recommandations avancées, comptes de guides et partenaires locaux, réservation d'activités, application mobile (NativePHP/Kotlin) — étudiées après validation du MVP.

---

**Auteur :** Mohammed Yassir Mesbahi
**Encadrant :** M. ESSARRAJ Fouad
**Dépôt :** https://github.com/mesbahimohammedyassirsolicode-star/mobile-projet-fil-rouge
