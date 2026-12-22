# Procès-Verbal de Sprint Review 0 : Validation Cadrage & Maquette

## 1. Fiche d'Identification de la Séance
- **Sprint évalué :** Sprint 0 — Cadrage, Design Macro et Maquette d'Accueil Smart Tourism
- **Date & Modalité :** 2026-12-22 — Revue des livrables documentaires et de la maquette interactive (tests navigateur exécutés le 17/12/2026)
- **Participants :** Mohammed Yassir Mesbahi (auteur du projet) et assistant IA exécutant. Aucun encadrant ni Product Owner externe n'a participé à cette revue : aucun GO n'est attribué en leur nom.
- **Sprint Goal rappelé :** Valider le cadrage, la stack cible Laravel 13 / MySQL, le backlog, l'empathie/personas, l'UI Kit et la maquette d'accueil — le Sprint 0 se limite aux documents et à la maquette (aucun code Laravel).

## 2. Démonstration & Tests d'Utilisabilité de la Maquette
La démonstration porte sur le prototype [maquettes/index.html](../docs/conception/maquettes/index.html) selon le protocole de [maquettes-sprint-1.md](../docs/conception/maquettes-sprint-1.md), testé dans Edge headless piloté par CDP le 17/12/2026 :
- **Scénario 1 — Navigation et Hero Section :** Rendu initial complet, 8 cartes filtrables visibles sur 8, hero, destinations, lieux et activités affichés (succès 100%).
- **Scénario 2 — Filtrage réactif par destination et catégorie :** Filtre combiné Tanger + Nature = 2 résultats, pastilles de catégories synchronisées sans rechargement de page (succès 100%).
- **Scénario 3 — Recherche textuelle :** Recherche « souks » = 1 résultat ; recherche sans correspondance = état vide visible, puis retour à 8 résultats après réinitialisation (succès 100%).
- **Scénario 4 — Modale de fiche :** Ouverture au clic sur un titre de carte, fermeture par la touche Échap puis par le fond (succès 100%).
- **Scénario 5 — Favoris et ergonomie mobile :** Compteur de favoris passé de 3 à 4 au clic ; menu mobile ouvert (`aria-expanded=true`) puis refermé ; 12 images sur 12 chargées, 0 cassée (succès 100%).
- **Observation de revue :** L'espace public (sans compte) et l'espace touriste (favoris, avis, voyages) sont bien distingués dans la maquette. La modale actuelle ne remplace ni une page de détail complète ni une page 404 : celles-ci relèvent des fondations (US-05) et des sprints suivants.

## 3. Audit de Conformité à la Definition of Done (DoD)
- **Qualité documentaire :** Documents de cadrage, d'analyse, de conception et backlog présents ; liens relatifs vers la maquette, le PV et la rétrospective valides ; aucun code présenté comme livré alors qu'il est absent du dépôt.
- **Compacité :** Le présent PV et la rétrospective du Sprint 0 respectent la limite de 150 lignes.
- **Maquette & UI Kit :** Charte Tailwind CSS / Alpine.js reprise du design fourni, photos Wikimedia Commons des lieux réels, interactions vérifiées sur navigateur (voir §2) ; le contenu affiché reste un exemple, pas un catalogue publié.
- **Socle technique :** Aucun code Laravel dans ce snapshot (pas de dossier `src/`, 0 fichier `*.php`) : le socle Laravel 13 / MySQL, la route `/hello` et les tests PHPUnit restent à implémenter (US-01/US-02) — il n'y a donc aucun `php artisan test` à valider au Sprint 0.

## 4. Bilan du Périmètre Sprint 0
- **Cadrage & Stack :** `note-cadrage.md` et `stack-technique.md` — **Accepté**.
- **Empathie, Personas & Vision :** `empathie.md` (entretiens datés du 21/12/2026), `personas.md` et `vision-produit.md` — **Accepté**, avec réserve : des entretiens complémentaires confirmeront les personas.
- **Product Backlog :** `scrum/product-backlog.md` (25 User Stories, 99 points, 6 sprints, priorisées MoSCoW) — **Accepté** ; US-01 à US-05 restent à implémenter en prérequis avant le Sprint 1.
- **UI Kit, User Flow & Maquette :** `ui-kit.md`, `user-flow.md`, `maquettes-sprint-1.md` et `maquettes/index.html` — **Accepté**.

## 5. Décision Collégiale : GO
- **Arbitrage :** **GO technique sur le périmètre réellement livré** — documents de cadrage/conception et maquette testée en navigateur (§2) ; les critères vérifiables de ce périmètre sont satisfaits.
- **Réserve attachée au GO :** démarrer le Sprint 1 métier suppose d'implémenter d'abord les fondations US-01 à US-05 (socle Laravel, bases MySQL, migrations des 12 tables, authentification/rôles, layout Blade), puis le contenu administrateur prévu au backlog.
