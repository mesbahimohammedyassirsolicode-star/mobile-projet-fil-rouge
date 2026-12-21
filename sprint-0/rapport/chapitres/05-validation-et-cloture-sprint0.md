# Chapitre 5 : Validation en Sprint Review 0 et Clôture Agile

Ce chapitre présente les vérifications réellement exécutées en Sprint 0, la décision de revue et la rétrospective. Le détail consigné fait foi dans le [PV de revue du Sprint 0](../../sprints/pv-review-0.md) et la [rétrospective](../../sprints/retrospective-0.md).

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
