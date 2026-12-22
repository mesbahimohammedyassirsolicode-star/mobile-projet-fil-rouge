# Spécification de la Maquette d'Accueil : Smart Tourism

## 1. Prototype Concret en HTML et CSS

La maquette interactive de la page d'accueil utilise **HTML5, Tailwind CSS et Alpine.js**. C'est un prototype autonome testable dans un navigateur web, sans backend ni base de données : les contenus affichés sont des exemples.

- **Accès direct au prototype interactif :**
  👉 [Consulter la Maquette HTML (maquettes/index.html)](./maquettes/index.html)
- **Stack de la Maquette :**
  - Balisage : HTML5 sémantique.
  - Styles : Tailwind CSS (CDN, configuration des tokens reprise du design : terracotta `#B84A27`, primaire `#0F4C5C`, sable, Libre Bodoni/Poppins).
  - Dynamisme client : Alpine.js (CDN) pour la recherche et les filtres en temps réel, les favoris, le menu mobile et la modale de fiche.
  - Icônes et photos : Material Symbols (Google Fonts) et photos des lieux hébergées sur Wikimedia Commons.
  - Preline UI n'est pas intégré à ce prototype : il est prévu pour les futures vues Blade (voir l'[UI kit](ui-kit.md), §6).

---

## 2. Découpage Structurel & Architecture Zonale de l'Écran

La page d'accueil est découpée en 6 zones fonctionnelles coordonnées :

### Zone 1 : En-tête de Navigation (Navbar)
- **Position :** Fixe en haut de l'écran (`sticky top-0`), fond clair avec bordure inférieure.
- **Contenu :**
  - Logo boussole-épingle et intitulé « Smart Tourism ».
  - Liens de navigation directe (Accueil, Destinations, Lieux, Activités, Mes voyages, Favoris).
  - Boutons d'accès « Connexion » et « S'inscrire » (espace public sans compte / espace touriste avec compte).
  - Déclencheur de menu hamburger pour les écrans mobiles (navigation bureau remplacée sous `lg`).

### Zone 2 : Hero Section, Proposition de Valeur & Recherche
- **Objectif :** Capter l'attention du visiteur et déclencher une recherche en moins de quelques secondes.
- **Contenu :**
  - Photo plein écran de la côte de Tanger avec voile sombre.
  - Titre d'accroche « Découvre le Maroc, prépare ton voyage. » et paragraphe d'orientation (explorer, sauvegarder ses lieux préférés, construire son itinéraire).
  - Panneau de recherche : mot-clé, destination (Tanger, Chefchaouen, Marrakech), catégorie et bouton « Rechercher ».
  - Pastilles de catégories rapides : Culture, Histoire, Nature, Plage, Gastronomie, Aventure — synchronisées avec le filtre catégorie (un second clic désactive).

### Zone 3 : Grilles de Contenu — Destinations, Lieux & Activités
- **Filtres combinables (ET logique) :** mot-clé insensible aux accents + destination + catégorie, compteur de résultats visible, et état vide avec bouton « Réinitialiser les filtres ». Au chargement : 8 cartes filtrables (3 destinations, lieux et activités d'exemple).
- **Cartes destinations :** photo, région, nom, description, nombre d'exemples de lieux/activités, lien « Explorer » qui filtre aussi par destination.
- **Cartes lieux & activités :**
  - Badge destination · catégorie et badge prix.
  - Titre-bouton ouvrant la fiche détaillée.
  - Note moyenne et nombre d'avis d'exemple, cœur de favori basculant sans rechargement.
  - Effet d'élévation au survol (`hover:-translate-y-1`).

### Zone 4 : Itinéraire en 3 Étapes & Avis Récents
- **Étapes d'itinéraire :** trois cartes numérotées (Découvre, Sauvegarde, Organise) et un aperçu « Jour 1 » en trois étapes ordonnées.
- **Avis récents :** trois cartes d'exemple (auteur, lieu ou activité, note, texte, mention « Avis vérifié » conforme au sujet de modération).

### Zone 5 : Modale Interactive de Fiche Détaillée
- **Objectif :** Offrir une expérience d'exploration fluide sans quitter la page d'accueil.
- **Déclenchement :** Clic sur le titre d'une carte lieu ou activité.
- **Contenu :** Photo, destination/catégorie, note, description, adresse, horaires, prix et durée conseillée (données d'exemple signalées dans la maquette).
- **Fermeture :** Bouton de fermeture, touche Échap, ou clic sur le fond.

### Zone 6 : Appel à l'Action & Pied de Page (Footer)
- **Bandeau d'appel à l'action :** fond primaire, invitation à préparer son prochain voyage.
- **Footer :** fond clair avec bordure haute, en quatre colonnes de liens et d'informations.
- **Mentions :** Smart Tourism — découvrir, évaluer et organiser un séjour au Maroc ; les contenus de la maquette sont des exemples, pas un catalogue publié.

---

## 3. Grille Responsive & Breakpoints

- **Mobile (< 768px) :**
  - Destinations, lieux et activités en 1 colonne ; cartes lieux/activités photo au-dessus du texte (rangée horizontale dès `sm`).
  - Navigation repliée sous bouton hamburger, panneau mobile ouvert/fermé avec `aria-expanded`.
  - Panneau de recherche empilé sur une colonne, pastilles de catégories défilables.
- **Tablette / bureau intermédiaire (`md`, ≥ 768px) :**
  - Destinations et activités en grille à 3 colonnes.
  - Hero en deux colonnes et panneau de recherche sur grille 12 colonnes.
- **Desktop (`lg`, ≥ 1024px) :**
  - Lieux les mieux notés en 2 colonnes (la 5e carte « Place Jemaa el-Fna » occupe les 2 colonnes).
  - Navigation complète déployée, focus visible sur tous les éléments interactifs, modale fermable à Échap.

---

## 4. Protocole de Test Utilisateur pour la Sprint Review 0

Pour la démonstration contradictoire lors de la Sprint Review 0, le protocole suivant est appliqué sur le fichier [maquettes/index.html](./maquettes/index.html) (résultats consignés dans le [PV de revue](../../sprints/pv-review-0.md)) :

1. **Test 1 — Navigation et Découverte :**
   - Ouvrir `docs/conception/maquettes/index.html` dans Chrome ou Edge.
   - Constater l'affichage immédiat du hero, de la recherche et des 8 cartes filtrables ; vérifier le chargement des 12 images (0 cassée).
2. **Test 2 — Filtrage Réactif :**
   - Sélectionner destination = Tanger et catégorie = Nature, puis cliquer les pastilles de catégories (« Culture », « Nature »…) et les désactiver.
   - Vérifier que les grilles se mettent à jour instantanément sans rechargement (attendu : 2 résultats pour Tanger + Nature).
3. **Test 3 — Recherche Textuelle :**
   - Taper « souks » dans le champ de recherche, puis un mot sans correspondance.
   - Vérifier le filtrage instantané des cartes (« souks » = 1 résultat), l'état vide, puis le retour à 8 résultats après « Réinitialiser les filtres ».
4. **Test 4 — Lecture Rapide (Modale) & Favoris :**
   - Cliquer sur le titre d'une carte pour afficher la modale complète ; la refermer par Échap puis par le fond.
   - Basculer le cœur de favori d'une carte et vérifier le compteur suivi dans le store Alpine (3 → 4 au test du 17/12/2026).
5. **Test 5 — Responsive Design :**
   - Réduire la largeur de la fenêtre à 375px (format smartphone).
   - Constater le passage en 1 colonne, puis tester l'ouverture et la fermeture du menu hamburger.
