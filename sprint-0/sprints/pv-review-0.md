# Procès-verbal de revue — Sprint 0 Smart Tourism

- Date : 17/12/2026
- Mode : refonte du Sprint 0 en autonomie assistée par IA, demandée
  explicitement par l'auteur du projet.
- Participants : Mohammed Yassir Mesbahi (auteur du projet, selon le
  `README.md` racine) et l'assistant IA exécutant.
- Limite honnête : aucun encadrant ni Product Owner externe n'a
  participé à cette revue. Le README source indique encore
  « Encadrant : [à compléter] ». Ce PV consigne uniquement des
  vérifications réellement exécutées le 17/12/2026, sans signature
  externe inventée.

## 1. Objectif de la revue

Vérifier les livrables du Sprint 0 demandés :

1. Cadrage, vision produit et Product Backlog.
2. Empathie, personas, user flow, UI kit et maquette HTML responsive.
3. Socle Laravel dans `src/` : route `/hello`, bases MySQL de
   développement et de test, `HelloWorldTest` au vert.
4. Présente revue et rétrospective du Sprint 0.

## 2. Source de vérité utilisée

- `README.md` à la racine de `Réalisation/` (Smart Tourism) :
  problème, fonctionnalités, stack, 12 tables, rôles, backlog annoncé
  de 25 User Stories et 99 points, questions fréquentes.
- Aucune interview Smart Tourism n'existe dans ce dépôt : l'empathie
  et les personas sont donc des hypothèses dérivées du README,
  marquées « à confirmer », sans citation ni chiffre inventé.

## 3. Livrables vérifiés présents

- `README.md` et `.gitignore` à la racine du projet.
- `docs/cadrage/note-cadrage.md`
- `docs/cadrage/stack-technique.md`
- `docs/produit/vision-produit.md`
- `scrum/product-backlog.md` — 25 stories, totaux par sprint :
  18 + 11 + 19 + 14 + 14 + 23 = 99 points.
- `docs/analyse/empathie.md`
- `docs/analyse/personas.md`
- `docs/conception/user-flow.md`
- `docs/conception/ui-kit.md`
- `docs/conception/maquettes/index.html`
- `src/app/Http/Controllers/HelloWorldController.php`
- `src/resources/views/hello.blade.php`
- `src/tests/Feature/HelloWorldTest.php`
- `src/routes/web.php` (route `GET /hello`, nom `hello`)
- `src/.env` (base `smart_tourism`) et `src/.env.testing`
  (base `smart_tourism_test`), avec `phpunit.xml` aligné sur MySQL
  en test. Ces deux fichiers sont ignorés par Git (secrets).

## 4. Vérifications exécutées et résultats réels

### Maquette HTML (navigateur Edge headless, piloté par CDP)

- Test 1, rendu initial : 6 cartes d'exemple affichées. Réussi.
- Test 2, filtres combinés destination = Tanger et catégorie = Plage :
  1 seul résultat (« Corniche de Tanger »). Réussi.
- Test 3, recherche sans correspondance puis réinitialisation :
  état vide visible, puis retour à 6 résultats après reset. Réussi.
- Test 4, modale : ouverture depuis « Voir la fiche », fermeture par
  la touche Échap, puis fermeture par le fond. Réussi.
- Test 5, thème et favori : mode sombre activé, favori activé avec
  compteur d'en-tête à 1. Réussi.
- Contrôle complémentaire : syntaxe JavaScript vérifiée par
  `node --check`, et rendu initial confirmé par copie du DOM
  (« 6 résultat(s) »).

### Laravel, MySQL et tests PHPUnit

- Versions relevées sur le poste : PHP 8.4.25, Composer 2.10.3,
  MySQL 8.4.9, Node.js 24.20.0.
- Projet créé dans `src/` : Laravel Framework 13.48.0,
  PHPUnit 12.5.50 (via les versions directes de Composer).
- Laravel Boost installé selon `src/AGENTS.md`
  (`composer require laravel/boost --dev`, puis `boost:install`) ;
  ses règles ont été relues et appliquées (génération par Artisan,
  test d'abord, Pint en fin).
- Bases créées et migrées : `php artisan migrate` sur
  `smart_tourism` et `php artisan migrate --env=testing` sur
  `smart_tourism_test`, sans erreur.
- Cycle TDD réellement observé : avant implémentation,
  `HelloWorldTest` échouait avec un 404 sur `/hello`
  (1 test, 1 assertion, échec) ; après implémentation, le test
  passe (1 test, 3 assertions).
- Suite complète : `php artisan test --compact` —
  3 tests, 3 réussis, 5 assertions, 0 échec.
- Route vérifiée : `php artisan route:list --path=hello` affiche
  `GET|HEAD hello -> HelloWorldController`.
- Style : `vendor/bin/pint --dirty --format agent` — passé.

## 5. Écarts et limites constatés pendant la revue

- Le périmètre implémenté du Sprint 0 est le socle demandé
  (route `/hello` + tests + bases). Les stories US-03 (migrations
  des 12 tables), US-04 (authentification et rôles) et US-05
  (layout Blade complet) du backlog reconstruit ne sont pas encore
  implémentées : seules existent les migrations par défaut de
  Laravel 13 (users, cache, jobs) dans les deux bases.
- Empathie et personas non validés par des interviews réelles :
  à confirmer avant les sprints 2 à 4 qui les utilisent.
- Le catalogue réel (contenus publiés, prix, horaires) n'est pas
  fourni : la maquette affiche uniquement des exemples signalés.
- Aucun commit ni push n'a été effectué pendant cette refonte :
  les fichiers sont présents localement dans `Réalisation/` et
  restent à relire avant tout versionnement.

## 6. Décision de revue

- Décision : **GO technique sur le périmètre du Sprint 0 demandé**
  (documents, maquette testée, socle Laravel `/hello` au vert),
  parce que chaque résultat ci-dessus a été réellement exécuté.
- Réserve attachée au GO : démarrer le Sprint 1 suppose de traiter
  d'abord les stories restantes US-03, US-04 et US-05, et de
  confirmer les personas par de vraies interviews.
- Aucun GO n'est attribué au nom d'un encadrant ou d'un Product
  Owner externe, faute de participant externe à cette revue.

## 7. Suites immédiates

- Implémenter US-03, US-04, puis US-05 dans `src/`, en TDD.
- Mener des interviews réelles et réécrire `docs/analyse/`
  à partir de citations réelles recueillies.
- Valider la maquette avec l'auteur sur un navigateur, puis
  seulement envisager un commit après relecture explicite.

## 8. Amendement du 17/12/2026 — maquette remplacée par le nouveau design

Après la rédaction du présent PV, l'auteur a fourni un nouveau
design de page d'accueil et demandé de remplacer l'ancienne
maquette en l'adaptant à la stack du projet. Le fichier
`docs/conception/maquettes/index.html` a donc été réécrit :

- Design repris : tokens Tailwind du fichier fourni (terracotta
  `#B84A27`, primaire `#0F4C5C`, sable, Libre Bodoni/Poppins),
  sections hero, destinations, lieux, activités, itinéraire en
  3 étapes, avis récents, appel à l'action et pied de page,
  attributs Stitch (`data-design-*`) supprimés.
- Adaptation stack : interactions réécrites en Alpine.js
  (store de favoris, recherche/filtres réels, modale, menu
  mobile) ; les images externes lh3.googleusercontent.com/aida/
  du fichier d'origine ont été vérifiées inaccessibles
  publiquement (réponses HTTP redirigeant vers la page de
  connexion Google `accounts.google.com`) et remplacées par
  12 visuels locaux en dégradés, sans dépendance externe cassée.
- La section 4 ci-dessus décrit l'ancienne maquette (dont le
  test « mode sombre », absent du nouveau design) : elle est
  remplacée, pour la maquette actuelle, par les résultats
  réels suivants, exécutés le 17/12/2026 dans Edge headless
  piloté par CDP, après chargement d'Alpine :
  - rendu initial : 8 cartes filtrables visibles sur 8 ;
  - filtre combiné destination = Tanger et catégorie = Nature :
    2 résultats ;
  - recherche « souks » : 1 résultat ; recherche sans
    correspondance : état vide visible, puis retour à 8 après
    réinitialisation ;
  - modale : ouverture au clic sur un titre, fermeture par
    Échap puis par le fond ;
  - favoris et menu mobile : compteur de favoris passé de 3 à 4
    au clic, panneau mobile ouvert (`aria-expanded=true`) puis
    refermé.
- Le reste du présent PV (socle Laravel, bases MySQL, tests
  PHPUnit, décision et réserves) est inchangé.

## 9. Addendum du 17/12/2026 — photos réelles ajoutées

À la demande de l'auteur (« add pics and extra make it look
exact »), les visuels en dégradés de la section 8 ont été
remplacés par de vraies photos des mêmes lieux, aux
emplacements et avec les classes exactes du design fourni
(hero plein écran, images de cartes en `object-cover`, zoom au
survol sur destinations et activités) :

- Source : Wikimedia Commons / Wikipédia (FR et EN), URLs
  publiques `thumb.wikimedia.org` en 1280 px, crédits en
  commentaire HTML dans le fichier. Les URLs lh3 d'origine
  restent inutilisables (redirection vers la connexion Google,
  vérifiée en HTTP le 17/12/2026).
- Lieux couverts : côte de Tanger (hero), médina de Tanger,
  Chefchaouen, Marrakech, Grottes d'Hercule, phare du Cap
  Spartel, Jemaa el-Fna, kasbah de Tanger, vue de Chefchaouen
  depuis la colline (randonnée), lanternes des souks de
  Marrakech.
- Limite connue : deux photos sont réutilisées (médina de
  Tanger en destination et en lieu ; rue bleue de Chefchaouen
  en destination et en lieu), faute de seconde vue libre
  récupérée dans la limite des appels Commons (rate-limit 429
  constaté) ; l'itinéraire « randonnée vers la mosquée
  espagnole » est illustré par une vue de Chefchaouen et sa
  montagne, aucune photo libre de la mosquée n'ayant été
  récupérée.
- Pour coller au rendu exact demandé, le bandeau maquette, le
  badge compteur de favoris et les mentions « (exemple) » en
  dur ont été retirés de l'affichage ; les interactions Alpine
  sont inchangées (le compteur reste suivi dans le store).
- Vérification réelle du 17/12/2026 (Edge headless/CDP, après
  chargement complet des images) : 12 images sur 12 chargées,
  0 cassée ; rendu initial 8/8 cartes ; filtre Tanger+Nature
  = 2 ; recherche « souks » = 1, état vide puis reset = 8 ;
  modale Échap/fond ; favoris 3 -> 4 ; menu mobile OK.
