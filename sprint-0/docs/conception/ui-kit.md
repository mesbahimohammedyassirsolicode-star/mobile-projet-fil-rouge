# UI Kit — Smart Tourism

Ce kit décrit la maquette actuelle de la page d'accueil
(`docs/conception/maquettes/index.html`), refaite le 17/12/2026 à
partir du design fourni par l'auteur, et adaptée à la stack du
projet : Tailwind CSS (config des tokens reprise du design),
Alpine.js pour les interactions, et — dans les futures vues Blade
de `src/` — Tailwind v4 via Vite avec la même couche Alpine.
Preline UI reste prévu pour les classes de composants côté Blade.

## 1. Principes

- Une page se lit du haut vers le bas : en-tête fixe, hero avec
  recherche, destinations, lieux, activités, itinéraire en
  3 étapes, avis récents, appel à l'action, pied de page.
- Sur demande expresse de l'auteur (17/12/2026) pour un rendu
  visuel exact du design fourni, il n'y a plus de bandeau ni de
  mention « exemple » en dur dans la page : le contenu reste
  néanmoins une maquette (aucune donnée réelle n'est branchée,
  les textes de fiche de la modale sont signalés « (exemple) »).
- Photos réelles des lieux, hébergées publiquement sur Wikimedia
  Commons (URLs `thumb.wikimedia.org`, crédit en commentaire
  HTML au-dessus de chaque image) : les images du fichier
  Stitch d'origine (lh3.googleusercontent.com/aida/...) ont été
  vérifiées inaccessibles publiquement le 17/12/2026 (Google
  redirige vers sa page de connexion). Deux photos sont réutilisées
  faute de seconde vue libre du même lieu dans la limite des
  appels Commons : « Tangier Medina 4 » (carte destination Tanger
  et carte Médina de Tanger) et « 2018 01 (Blue) - Chaouen »
  (destination Chefchaouen et Médina bleue). Test navigateur du
  17/12/2026 : 12 images sur 12 chargées.

## 2. Tokens du design repris

- Couleurs : terracotta `#B84A27` (accent, favoris, boutons
  principaux), primaire `#0F4C5C`, sable `#E8DFD1` et variantes,
  surfaces claires `#FBF9F6` / `#FFFFFF` (palette sombre définie
  dans la config, non utilisée par la maquette actuelle).
- Typographie : Libre Bodoni (titres display/headline), Poppins
  (texte, labels), Spline Sans Mono (numéros d'étapes).
- Espacements : grille de gouttières 4 à 32 px, sections 64/80 px,
  marges de page 24/32 px ; rayons 8 à 24 px ; durées de transition
  « state-change » 150 ms et « card-lift » 220 ms.
- Icônes : Material Symbols Outlined (chargement CDN Google Fonts).

## 3. Composants

- En-tête collant : logo boussole-épingle SVG, navigation
  (Accueil, Destinations, Lieux, Activités, Mes voyages, Favoris
  avec compteur), boutons Connexion et S'inscrire.
- Menu mobile : bouton hamburger basculant un panneau
  (`aria-expanded`, fermeture au clic sur un lien).
- Hero : titre display sur fond dégradé profond, panneau de
  recherche (mot-clé, destination, catégorie, bouton Rechercher).
- Pastilles de catégories rapides : Culture, Histoire, Nature,
  Plage, Gastronomie, Aventure — synchronisées avec le filtre
  catégorie (une re-clique désactive).
- Cartes destinations : photo du lieu, région, nom, description,
  lien « Explorer » qui filtre aussi par destination.
- Cartes lieux et activités : photo du lieu, cœur de favori,
  destination/catégorie, titre-bouton ouvrant la fiche, note
  moyenne et nombre d'avis d'exemple, badge prix.
- Modale de fiche : photo, destination/catégorie, note, texte,
  adresse, horaires, prix, durée conseillée ; fermeture par le
  bouton, par le fond ou par la touche Échap.
- Étapes d'itinéraire : trois cartes numérotées (Découvre,
  Sauvegarde, Organise) et aperçu « Jour 1 » en trois étapes.
- Avis récents : trois cartes d'exemple (auteur, lieu, note,
  texte, mention « Avis vérifié » conforme au sujet de modération).
- Bandeau d'appel à l'action et pied de page en quatre colonnes.

## 4. Interactions Alpine de la maquette

- Recherche en temps réel (mot-clé insensible aux accents),
  filtres destination et catégorie combinables (ET logique).
- Compteur de résultats visible sous les pastilles.
- État vide avec bouton « Réinitialiser les filtres ».
- Favoris via un store Alpine : état initial repris du design
  fourni (3 favoris pré-cochés) ; le nombre est suivi dans le
  store mais non affiché dans la navigation, pour rester fidèle
  au design fourni.
- Ouverture de la modale au clic sur le titre d'une carte.
- Le favori de la maquette ne persiste pas : il illustre
  l'interaction, la vraie persistance est celle du Sprint 3
  côté Laravel/MySQL.

## 5. Responsive et accessibilité

- Cartes destinations et activités : 1 colonne mobile,
  3 colonnes bureau ; lieux : 1 colonne puis 2 (la 5e carte
  « Place Jemaa el-Fna » occupe les 2 colonnes).
- Navigation bureau remplacée par le menu mobile sous `lg`.
- Focus visible sur tous les éléments interactifs, libellés
  `aria-label`/`aria-pressed` sur les cœurs et le menu,
  modale fermable à Échap.

## 6. Correspondance avec la stack Laravel cible (à implémenter)

- Aujourd'hui : aucun code dans `src/` — la maquette utilise
  Tailwind (CDN, config des tokens) et Alpine.js (CDN) ; aucun
  paquet Tailwind/Alpine/Preline n'est installé côté npm.
- Demain dans Blade : les tokens ci-dessus deviendront des
  variables `@theme` Tailwind v4, Alpine sera chargé via npm
  avec les mêmes `x-data`/`$store` que la maquette, et Preline
  fournira les classes de composants — la maquette sert alors
  de gabarit visuel, pas de code à copier tel quel.
