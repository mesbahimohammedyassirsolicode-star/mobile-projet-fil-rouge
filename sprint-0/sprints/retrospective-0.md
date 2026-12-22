# Rétrospective de Sprint 0 : Cadrage, Design Macro et Maquette

## 1. Fiche d'Identification de la Cérémonie
- **Sprint évalué :** Sprint 0 — Cadrage, Design Macro et Maquette d'Accueil Smart Tourism
- **Date :** 2026-12-22
- **Participants :** Mohammed Yassir Mesbahi  Scrum Master, Lead Tech et Équipe de Développement
- **Cadre :** Inspection constructive et bienveillante orientée amélioration continue.
- **Base factuelle :** résultats réellement exécutés, consignés dans le [PV de revue](pv-review-0.md). Aucune durée de travail ni aucun avis de participant externe n'est inventé ici.

## 2. Bilan Réflexif (Les 4 Piliers)
- **Ce qui a bien fonctionné :**
  - Le prototype HTML/Tailwind/Alpine.js a permis de valider rapidement l'ergonomie (destinations, lieux, activités, itinéraire) avant d'écrire la logique backend.
  - La maquette a été testée dans un vrai navigateur (Edge headless piloté par CDP) : rendu initial, filtres combinés, recherche et état vide, modale, favoris et menu mobile ont répondu comme attendu.
  - Le `README.md` racine, source complète et cohérente (problème, périmètre, 12 tables, rôles, 25 stories, 99 points), a permis de dériver tout le cadrage sans inventer de contenu métier.
  - Les entretiens d'empathie du **21/12/2026** auprès de Yassir, Hanae et Mohammed ont alimenté la [carte d'empathie](../docs/analyse/empathie.md) et les [personas](../docs/analyse/personas.md).
- **Ce qui a ralenti ou posé problème :**
  - Des skills d'assistance présents dans l'environnement visaient un autre projet (Blog des Lauréats) : il a fallu les écarter explicitement pour ne pas transférer de noms, citations ou contraintes étrangères à Smart Tourism.
  - Le lancement du navigateur de test a produit deux erreurs d'environnement (conflit de « pipe » nommé, port 9223 déjà utilisé) ; le premier script n'attendait pas les promesses JavaScript asynchrones, donnant deux résultats vides avant correction.
  - Des documents affirmaient un socle Laravel livré dans `src/` alors qu'aucun code n'existe dans ce snapshot : ces références ont dû être nettoyées.
  - Le périmètre livré du Sprint 0 se limite aux documents et à la maquette : socle, migrations des 12 tables, authentification/rôles et layout Blade restent à faire (US-01 à US-05).
- **Ce qu'on a appris :**
  - Tester une maquette dans un navigateur réel coûte moins cher que déboguer des interactions supposées « OK » sans les avoir réellement déclenchées.
  - Un code de sortie de terminal ne suffit pas comme preuve : chaque affirmation du PV s'appuie sur une sortie relue (résultats du navigateur, nombre de résultats affichés).
  - Marquer clairement ce qui est déduit de ce qui doit encore être confirmé par des utilisateurs réels, et vérifier liens relatifs et périmètre dès la création d'un document.
- **Opportunités d'amélioration :**
  - Mener des entretiens complémentaires pour consolider les personas avant de s'appuyer sur eux dans les sprints de découverte.
  - Systématiser l'écriture de tests Feature et Unit dès la création du socle, pour chaque fonctionnalité ajoutée ensuite.

## 3. Plan d'Actions d'Amélioration Continue (Pour le Sprint 1)
- **Action 1 — Contrôle des liens, de la compacité et du périmètre :**
  - **Responsable :** Mohammed Yassir Mesbahi.
  - **Critère de mesure :** 0 lien cassé, 0 document affirmant un code absent du dépôt, et snapshot des livrables validés conservé dans `sprint-0/sprints/` après chaque Review.
- **Action 2 — Création des fondations en TDD (US-01 à US-05) :**
  - **Responsable :** Mohammed Yassir Mesbahi, avec relecture de l'assistant IA.
  - **Critère de mesure :** socle Laravel et bases créés, `php artisan migrate` crée les 12 tables, `php artisan test` au vert après chaque story, zéro logique métier dans les contrôleurs (validation en FormRequests, autorisations en Policies).
- **Action 3 — Validation des personas par des entretiens complémentaires :**
  - **Responsable :** Mohammed Yassir Mesbahi.
  - **Critère de mesure :** chaque persona s'appuie sur au moins un entretien réel daté consigné dans `docs/analyse/`, ou reste explicitement marqué comme hypothèse à confirmer.

## 4. Règles d'Équipe Actées
- Respecter l'ordre chronologique Scrum (Delivery + Discovery S+1 en fin de sprint).
- Sprint 0 = documents et maquettes uniquement : ne jamais présenter comme livré un code absent du dépôt.
- Dès que le socle US-01 existe, exécuter `php artisan test` (et `npm run build` pour le frontend) avant toute validation de User Story.
- Tester les interfaces dans un navigateur réel avant de les déclarer fonctionnelles.
