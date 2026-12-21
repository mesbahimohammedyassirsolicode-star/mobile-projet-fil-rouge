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
  .logos { position: absolute; top: 44px; right: 65px; display: flex; gap: 18px; align-items: center; }
  .logos img { height: 46px; max-width: 130px; object-fit: contain; }
  .screens { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: start; }
  .screens img { width: 100%; height: 390px; object-fit: cover; object-position: top; border-radius: 12px; box-shadow: 0 8px 24px rgba(16,36,62,.16); }
  .screens p { grid-column: 1 / -1; margin: 0; color: var(--muted); font-size: 17px; }
---

<!-- _class: title -->

<div class="logos">
  <img src="images/ofppt-logo.png" alt="Logo OFPPT">
  <img src="images/solicode-logo.png" alt="Logo SoliCode">
</div>

# Bilan du Sprint 0
## Smart Tourism

**Cadrer le produit, tester l'expérience et poser le socle technique**

Mohammed Yassir Mesbahi · 17 décembre 2026

Encadrant : **ES-SARRAJ Fouad**

---

## Plan de la présentation

1. La vision Smart Tourism et les objectifs du sprint
2. Le cadrage produit et la conception UX
3. La maquette et le socle Laravel vérifiés
4. Le bilan honnête et les prochaines étapes

---

## Smart Tourism en bref

- Une plateforme pour **découvrir** des destinations, lieux et activités.
- Les voyageurs pourront **enregistrer leurs favoris** et partager des avis.
- Ils pourront ensuite **organiser un voyage** en étapes.
- Le Sprint 0 prépare le produit et valide les premières fondations : ce n'est pas encore le MVP complet.

---

## Objectif du Sprint 0

- Clarifier le besoin, le périmètre et la vision produit.
- Préparer backlog, parcours utilisateur et direction visuelle.
- Valider une maquette interactive dans un navigateur.
- Initialiser Laravel, les bases de test et un premier test automatisé.

**Backlog Sprint 0 : 5 User Stories · 18 points**

---

## Le périmètre produit cadré

### Inclus dans la vision du MVP

- Découverte de destinations, lieux et activités.
- Favoris et avis de voyageurs.
- Création de voyages et organisation d'itinéraires.
- Administration du contenu.

### Hors périmètre initial

Réservation d'hébergements, restaurants ou transports, et paiement en ligne.

---

## Les livrables de cadrage

- Note de cadrage et vision produit.
- Stack technique et architecture cible documentées.
- Backlog de **25 User Stories**, **99 points**, réparties sur 6 sprints.
- Parcours utilisateur, UI kit, personas et carte d'empathie.

Les personas et la carte d'empathie sont issus des **entretiens menés auprès de Yassir, Hanae et Mohammed**.

---

## Conception de l'expérience

- Parcours préparés : découverte, favoris et avis, voyages, administration.
- Maquette responsive avec destinations, lieux, activités et itinéraire.
- Interactions prévues : recherche, filtres, fiche détaillée, favoris et menu mobile.
- Les contenus de la maquette sont des exemples, pas un catalogue validé.

---

## Maquette testée dans le navigateur

- **8 cartes** visibles au chargement.
- Filtre combiné Tanger + Nature : **2 résultats**.
- Recherche « souks » : **1 résultat** ; recherche vide puis réinitialisation vérifiées.
- Modale, favoris et menu mobile testés.
- **12 images sur 12** chargées lors de la vérification.

---

## Aperçu de la maquette

<div class="screens">
  <img src="images/smart-tourism-accueil.png" alt="Accueil et recherche Smart Tourism">
  <img src="images/smart-tourism-catalogue.png" alt="Carte de lieu dans la maquette Smart Tourism">
  <p>Captures de la maquette HTML interactive — les contenus affichés sont des exemples, pas des données publiées.</p>
</div>

---

## Stack : cible et socle réalisé

| Sujet | Cible du projet | Réalisé en Sprint 0 |
|---|---|---|
| Application | Laravel, Blade, Alpine.js | Socle Laravel 13 |
| Données | MySQL, schéma Smart Tourism | Bases dev et test initialisées |
| Qualité | Tests automatisés, TDD | PHPUnit : test de `/hello` |
| Interface | Responsive, Tailwind / Preline | Maquette interactive testée |

Le socle ne comprend pas encore l'application métier complète.

---

## Premier incrément Laravel

- Route `GET /hello` reliée à un contrôleur et une vue Blade.
- Cycle TDD observé : test en échec **404**, puis réussite après implémentation.
- Environnements de développement et de test configurés avec deux bases MySQL.
- Route et suite PHPUnit vérifiées ; Pint exécuté.

---

## Résultats de validation

- Suite complète : **3 tests réussis · 5 assertions · 0 échec**.
- Route `/hello` présente dans la liste des routes Laravel.
- Maquette : recherche, filtres, état vide, modale, favoris et menu mobile vérifiés.
- Revue : **GO technique sur le périmètre réellement livré**.

Ce GO ne signifie pas que toutes les stories du Sprint 0 sont terminées.

---

## Avancement des User Stories

| Story | Objectif | État à la revue |
|---|---|---|
| US-01 | Socle Laravel et route `/hello` | Terminé |
| US-02 | Bases MySQL dev et test | Vérifiées |
| US-03 | Migrations des 12 tables métier | À faire |
| US-04 | Authentification et rôles | À faire |
| US-05 | Layout Blade responsive complet | À faire |

La maquette UX est réalisée, mais elle ne remplace pas le layout applicatif US-05.

---

<!-- _class: dark -->

## Limites à garder visibles

- Les 12 tables métier ne sont pas encore créées : seules les migrations par défaut de Laravel sont présentes.
- L'authentification, les rôles et les écrans métier restent à développer.
- Les besoins utilisateurs sont issus des entretiens d'empathie avec Yassir, Hanae et Mohammed ; la maquette reste à faire tester sur l'application.
- La maquette utilise des contenus d'exemple.

---

## Rétrospective : apprentissages

- Le README a permis de cadrer le produit sans inventer de règles métier.
- Les affirmations du bilan sont appuyées par des vérifications exécutées.
- Tester les interactions dans un vrai navigateur a révélé les détails à corriger.
- Il faut distinguer clairement les entretiens d'empathie, les objectifs et ce qui est livré.

---

## Prochaines étapes

1. **US-03** · Créer les migrations des 12 tables et leurs contraintes.
2. **US-04** · Mettre en place l'authentification et les rôles admin / touriste.
3. **US-05** · Construire le layout Blade responsive.
4. Mener des entretiens et confirmer les personas avant de s'appuyer sur eux.

Développer en TDD et garder la suite de tests au vert à chaque étape.

---

<!-- _class: dark -->

## Conclusion

- Le Sprint 0 a livré le **cadrage**, la **conception UX**, une **maquette testée** et un **socle Laravel vérifié**.
- La revue donne un GO technique sur ce périmètre précis.
- Les migrations métier, l'authentification et le layout restent des objectifs à terminer.

### Une base claire pour construire le MVP sprint après sprint.
