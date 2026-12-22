---
marp: true
theme: default
size: 16:9
paginate: true
style: |
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap');
  :root { --ink: #10243e; --blue: #0866c6; --aqua: #00a9b7; --lime: #c8e93a; --paper: #f6f9fc; --muted: #64748b; }
  section { font-family: 'DM Sans', Arial, sans-serif; color: var(--ink); background: var(--paper); padding: 54px 70px 50px; font-size: 24px; line-height: 1.35; }
  h1, h2, h3 { font-family: 'Space Grotesk', Arial, sans-serif; color: var(--ink); }
  h1 { font-size: 54px; letter-spacing: -1.8px; margin: 0 0 12px; }
  h2 { font-size: 36px; letter-spacing: -1px; margin: 0 0 25px; }
  h3 { font-size: 23px; margin: 0 0 9px; color: var(--blue); }
  h2::after { content: ''; display: block; width: 56px; height: 5px; margin-top: 11px; background: var(--lime); border-radius: 4px; }
  p, li { font-size: 23px; }
  ul { padding-left: 1.15em; }
  li { margin: 9px 0; }
  strong { color: var(--blue); }
  table { width: 100%; border-collapse: separate; border-spacing: 0; overflow: hidden; border-radius: 12px; font-size: 20px; }
  th { background: var(--blue); color: white; padding: 12px 16px; text-align: left; }
  td { padding: 13px 16px; background: white; border-bottom: 2px solid var(--paper); }
  tr:last-child td { border-bottom: 0; }
  code { font-size: 17px; }
  a { color: var(--blue); }
  section::after { color: var(--blue); font-weight: 700; }
  section.title { color: white; background: linear-gradient(125deg, #06264a 0%, #0866c6 62%, #00a9b7 100%); }
  section.title h1, section.title h2, section.title strong { color: white; }
  section.title h2::after { background: var(--lime); }
  section.title::before { content: ''; position: absolute; width: 520px; height: 520px; border: 70px solid rgba(200,233,58,.22); border-radius: 50%; right: -210px; top: -260px; }
  section.title::after { color: white; }
  section.dark { color: #eef7ff; background: #10243e; }
  section.dark h1, section.dark h2, section.dark h3, section.dark strong { color: white; }
  section.dark h2::after { background: var(--lime); }
  section.dark td { color: var(--ink); }
  section.dark::after { color: var(--lime); }
  .logos { position: absolute; top: 42px; right: 65px; display: flex; gap: 18px; align-items: center; }
  .logos img { height: 48px; max-width: 130px; object-fit: contain; }
  .school-label { position: absolute; top: 42px; left: 70px; margin: 0; color: white; font-size: 17px; line-height: 1.3; }
  .school-label strong { color: white; }
  .identity { margin-top: 28px; }
  .identity p { margin: 5px 0; font-size: 20px; }
  .agenda { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .agenda div { padding: 17px 20px; border-radius: 12px; background: white; font-size: 22px; }
  .agenda strong { margin-right: 12px; color: var(--aqua); font-size: 25px; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 34px; align-items: center; }
  .two-col img { width: 100%; max-height: 390px; object-fit: contain; border-radius: 12px; }
  .screens { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: start; }
  .screens img { width: 100%; height: 390px; object-fit: cover; object-position: top; border-radius: 12px; box-shadow: 0 8px 24px rgba(16,36,62,.16); }
  .screens p { grid-column: 1 / -1; margin: 0; color: var(--muted); font-size: 17px; }
  .uml-grid { display: grid; grid-template-columns: 1fr 1.35fr 1.35fr; gap: 14px; align-items: stretch; }
  .uml-panel { padding: 14px; border-radius: 12px; background: white; border-top: 5px solid var(--aqua); }
  .uml-panel h3 { font-size: 19px; }
  .uml-chain { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px; margin: 12px 0; font-size: 14px; }
  .uml-node { padding: 4px 6px; border: 1px solid #9eb4c9; border-radius: 5px; background: #f6f9fc; font-weight: 700; }
  .uml-link { color: var(--blue); white-space: nowrap; }
  .uml-note { margin-top: 14px; font-size: 17px; color: var(--muted); }
  .compact p, .compact li { font-size: 20px; }
---

<!-- _class: title -->


<div class="logos">
  <img src="images/ofppt-logo.png" alt="Logo OFPPT">
  <img src="images/solicode-logo.png" alt="Logo SoliCode">
</div>

# SMART TOURISM
## Présentation finale du projet

**Découvrir · Évaluer · Organiser**

<div class="identity">
  <p><strong>Réalisée par :</strong> Mohammed Yassir Mesbahi</p>
  <p><strong>Encadré par :</strong> M. ESSARRAJ Fouad</p>
  <p><strong>Filière :</strong> Développement Mobile</p>
</div>

21 décembre 2026

---

## SOMMAIRE

<div class="agenda">
  <div><strong>01</strong> INTRODUCTION</div>
  <div><strong>02</strong> MÉTHODOLOGIE DE TRAVAIL</div>
  <div><strong>03</strong> BRANCHE FONCTIONNELLE</div>
  <div><strong>04</strong> BRANCHE TECHNIQUE</div>
  <div><strong>05</strong> CONCEPTION</div>
  <div><strong>06</strong> RÉALISATION</div>
  <div><strong>07</strong> CONCLUSION</div>
</div>

---

## 01 · INTRODUCTION

### Le constat

Préparer un séjour oblige le voyageur à utiliser plusieurs outils pour trouver des lieux, comparer des avis, garder ses favoris et bâtir son itinéraire.

### La réponse

**Smart Tourism** centralise la découverte des destinations, l'évaluation des lieux et des activités, et l'organisation du voyage dans une plateforme web.

---

## SMART TOURISM · Objectifs du projet

- Faciliter la découverte de destinations et de lieux touristiques.
- Aider les voyageurs à choisir grâce aux informations et aux avis.
- Permettre de garder des favoris et de planifier un itinéraire.
- Donner à l'administration les outils de gestion du catalogue et de modération.

Le projet vise un **MVP web de découverte et d'organisation**. La réservation et le paiement ne font pas partie de cette première version.

---

## Périmètre du MVP

### Fonctionnalités prévues

- Catalogue public, recherche, filtres et fiches détaillées.
- Comptes touristes et administrateur, rôles et autorisations.
- Favoris, avis modérés, voyages et étapes ordonnées.
- Recommandations, tableau de bord d'administration et API Sanctum.

### Hors périmètre initial

Réservation d'hôtels, restaurants ou transports, paiement en ligne, application mobile native, carte interactive et géolocalisation.

---

## 02 · MÉTHODOLOGIE DE TRAVAIL

### Scrum · organiser le développement

- Product Backlog : **25 User Stories · 99 points**.
- Planification en **6 sprints**, du socle jusqu'aux tests et au polish.
- Revue de sprint pour vérifier le travail livré ; rétrospective pour améliorer la suite.
- Chaque story doit satisfaire ses critères d'acceptation et ses tests.

Le Sprint 0 a livré documents et maquette (**aucun code**) ; les fondations puis les sprints suivants livreront le catalogue, les favoris et avis, les voyages, puis le dashboard, les recommandations et l'API.

---

## DESIGN THINKING · SMART TOURISM

<div class="two-col">
  <div>
    <img src="../rapport/assets/design_thinking.jpg" alt="Les cinq étapes du Design Thinking">
  </div>
  <div>
    <ol>
      <li><strong>Empathize</strong> · comprendre les voyageurs</li>
      <li><strong>Define</strong> · formuler le problème</li>
      <li><strong>Ideate</strong> · explorer les solutions</li>
      <li><strong>Prototype</strong> · matérialiser une première expérience</li>
      <li><strong>Test</strong> · observer et améliorer</li>
    </ol>
    <p>Empathie et personas issus des entretiens avec Yassir, Hanae et Mohammed.</p>
  </div>
</div>

---

## 03 · BRANCHE FONCTIONNELLE

### Acteurs et responsabilités

| Acteur | Besoins couverts par le MVP |
|---|---|
| Visiteur | Parcourir, rechercher, filtrer et consulter les fiches |
| Touriste connecté | Gérer ses favoris, publier des avis et organiser ses voyages |
| Administrateur | Gérer les contenus et comptes, modérer les avis, consulter les statistiques |

---

## Parcours fonctionnels principaux

### Découvrir

Chercher un lieu ou une activité → filtrer par destination/catégorie → consulter la fiche → lire les avis approuvés.

### Préparer son voyage

Ajouter des favoris → créer un voyage → ordonner les étapes → afficher ou imprimer l'itinéraire jour par jour.

### Administrer

Gérer destinations, catégories, lieux et activités → traiter les avis en attente → gérer les comptes.

---

## Règles métier importantes

- Seuls les contenus actifs apparaissent dans le catalogue public.
- Un touriste ne voit et ne modifie que ses propres voyages.
- Un avis reste privé tant que l'administrateur ne l'a pas approuvé.
- Un utilisateur ne peut avoir qu'un favori et qu'un avis par élément.
- La note est comprise entre 1 et 5 ; la moyenne utilise les avis approuvés.

---

## 04 · BRANCHE TECHNIQUE

### Architecture cible

```text
Navigateur : Blade + Tailwind / Preline + Alpine.js
                         ↓
              Routes et contrôleurs Laravel
                         ↓
          Form Requests · Services · Policies
                         ↓
                 Modèles Eloquent
                         ↓
                       MySQL
```

Une application web monolithique rendue côté serveur. Une API Sanctum est prévue pour un futur client mobile.

---

## Choix technologiques

| Domaine | Technologies prévues |
|---|---|
| Backend | PHP, Laravel, Blade |
| Données | MySQL, migrations versionnées |
| Interface | Tailwind CSS, Preline UI, Alpine.js |
| Authentification et accès | Laravel, rôles, Policies, Sanctum |
| Qualité | TDD, PHPUnit / Pest |

Les contrôleurs restent minces, la validation est côté serveur et les autorisations sont définies dans les Policies.

---

## Modèle de données cible · 12 tables

- **Catalogue :** `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`.
- **Favoris et avis :** `favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`.
- **Planification :** `voyage`, `etape_lieu`, `etape_activite`.

Les notes moyennes sont calculées à partir des avis approuvés, pas stockées comme valeur de référence.

---

## 05 · CONCEPTION · DIAGRAMME DE CLASSE

<div class="uml-grid">
  <div class="uml-panel">
    <h3>Catalogue</h3>
    <div class="uml-chain"><span class="uml-node">Destination</span><span class="uml-link">1 → *</span><span class="uml-node">LieuTouristique</span></div>
    <div class="uml-chain"><span class="uml-node">Categorie</span><span class="uml-link">1 → *</span><span class="uml-node">LieuTouristique</span></div>
    <div class="uml-chain"><span class="uml-node">Destination</span><span class="uml-link">1 → *</span><span class="uml-node">Activite</span></div>
    <div class="uml-chain"><span class="uml-node">Categorie</span><span class="uml-link">1 → *</span><span class="uml-node">Activite</span></div>
  </div>
  <div class="uml-panel">
    <h3>Favoris et avis</h3>
    <div class="uml-chain"><span class="uml-node">Utilisateur</span><span class="uml-link">1—*</span><span class="uml-node">FavoriLieu</span><span class="uml-link">*—1</span><span class="uml-node">LieuTouristique</span></div>
    <div class="uml-chain"><span class="uml-node">Utilisateur</span><span class="uml-link">1—*</span><span class="uml-node">AvisLieu</span><span class="uml-link">*—1</span><span class="uml-node">LieuTouristique</span></div>
    <div class="uml-chain"><span class="uml-node">Utilisateur</span><span class="uml-link">1—*</span><span class="uml-node">FavoriActivite</span><span class="uml-link">*—1</span><span class="uml-node">Activite</span></div>
    <div class="uml-chain"><span class="uml-node">Utilisateur</span><span class="uml-link">1—*</span><span class="uml-node">AvisActivite</span><span class="uml-link">*—1</span><span class="uml-node">Activite</span></div>
  </div>
  <div class="uml-panel">
    <h3>Voyages et étapes</h3>
    <div class="uml-chain"><span class="uml-node">Utilisateur</span><span class="uml-link">1 → *</span><span class="uml-node">Voyage</span></div>
    <div class="uml-chain"><span class="uml-node">Voyage</span><span class="uml-link">1—*</span><span class="uml-node">EtapeLieu</span><span class="uml-link">*—1</span><span class="uml-node">LieuTouristique</span></div>
    <div class="uml-chain"><span class="uml-node">Voyage</span><span class="uml-link">1—*</span><span class="uml-node">EtapeActivite</span><span class="uml-link">*—1</span><span class="uml-node">Activite</span></div>
  </div>
</div>

<p class="uml-note">Schéma logique du modèle métier. Les migrations versionnées portent les 12 tables et leurs contraintes (US-03).</p>

---

## Maquette interactive · aperçu de l'interface

<div class="screens">
  <img src="images/smart-tourism-accueil.png" alt="Accueil et recherche Smart Tourism">
  <img src="images/smart-tourism-catalogue.png" alt="Carte de lieu dans la maquette Smart Tourism">
  <p>Captures de la maquette HTML interactive : prototype de référence des vues de l'application.</p>
</div>

---

## 06 · RÉALISATION

### Ce qui a réellement été vérifié au Sprint 0

- Dossier de cadrage, conception et Product Backlog documenté.
- Maquette HTML interactive testée dans un navigateur.
- Aucun code Laravel dans le snapshot Sprint 0 : socle, bases MySQL
  et tests restent à implémenter (US-01 / US-02).

---

## État d'avancement honnête

| Domaine | Couverture |
|---|---|
| Cadrage, empathie (Yassir, Hanae, Mohammed), parcours, UI kit et maquette | Réalisés / vérifiés |
| Socle Laravel, route `/hello`, tests | À implémenter (US-01/US-02) — absents du snapshot Sprint 0 |
| Migrations métier des 12 tables | US-03 — chapitre Réalisation |
| Authentification et rôles | US-04 — chapitre Réalisation |
| Layout Blade complet | US-05 — chapitre Réalisation |
| Sprints 1 à 5 | Catalogue, favoris/avis, voyages, dashboard, recommandations, API, tests |

Aucun test automatisé au Sprint 0 : seule la maquette a été vérifiée en navigateur ; les fonctionnalités métier sont décrites sprint par sprint au chapitre Réalisation du rapport.

---

## Suite des travaux

1. Créer le socle Laravel et les bases MySQL (US-01 / US-02).
2. Terminer US-03 : migrations et contraintes des 12 tables.
3. Terminer US-04 : authentification et rôles admin/touriste.
4. Terminer US-05 : layout Blade responsive.
5. Construire ensuite le catalogue, les favoris, les avis, les itinéraires et les fonctions d'administration sprint par sprint.

---

## 07 · CONCLUSION

- Smart Tourism répond au besoin de **découvrir, évaluer et organiser** un séjour.
- Le périmètre complet du MVP est planifié en **25 User Stories, 99 points et 6 sprints**.
- Le Sprint 0 a livré les fondations documentaires et une maquette testée (aucun code Laravel).
- **Le projet avance sprint par sprint** : le socle reste à créer et les fonctionnalités principales suivent le backlog décrit au chapitre Réalisation.

### Une vision complète, construite progressivement et présentée avec transparence.
