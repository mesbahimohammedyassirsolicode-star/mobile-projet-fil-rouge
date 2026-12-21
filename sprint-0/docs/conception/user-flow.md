# User Flow — Smart Tourism

Source : fonctionnalités et rôles du `README.md` racine (sections 2 et 6).
Les parcours ci-dessous décrivent le comportement du MVP,
prototypé dans la maquette interactive (`docs/conception/maquettes/index.html`).

## 1. Découverte publique (Visiteur, sans compte)

1. Arriver sur la page d'accueil : destinations actives en avant.
2. Chercher par mot-clé, ou filtrer par destination et par catégorie.
3. Lire la grille de résultats : seuls les contenus actifs apparaissent.
4. Ouvrir la fiche d'un lieu ou d'une activité : description, adresse,
   horaires, prix, durée, note moyenne calculée sur les avis approuvés.
5. Si aucun résultat : état vide clair avec bouton de réinitialisation
   des filtres.
6. Pour aller plus loin (favori, avis), créer un compte ou se connecter.

## 2. Favori et avis (Touriste connecté)

1. Se connecter (session Laravel) ; un compte désactivé est refusé.
2. Depuis une fiche, ajouter le lieu ou l'activité en favori :
   un seul favori par utilisateur et par élément.
3. Publier une note de 1 à 5 et un commentaire :
   un seul avis par utilisateur et par élément.
4. L'avis naît en statut « en attente » et n'est pas visible publiquement.
5. L'administrateur approuve ou rejette l'avis (voir parcours 4).
6. Une fois approuvé, l'avis compte dans la note moyenne affichée.

## 3. Voyage et itinéraire (Touriste connecté)

1. Créer un voyage, avec ses dates et ses notes personnelles.
2. Ajouter des lieux et des activités comme étapes, dans l'ordre souhaité.
3. Réordonner les étapes, modifier leurs dates et leurs notes.
4. Afficher l'itinéraire jour par jour, puis l'imprimer.
5. Chaque voyage reste privé : un touriste ne voit que les siens
   (Policies), même en connaissant son adresse.

## 4. Administration et modération (Administrateur)

1. Se connecter avec le rôle admin.
2. Gérer le catalogue : catégories, destinations, lieux, activités.
3. Tenter de supprimer une destination encore pourvue de lieux :
   la suppression est bloquée par les règles d'intégrité.
4. Ouvrir la file des avis en attente, approuver ou rejeter chaque avis.
5. Gérer les comptes : activer ou désactiver, changer les rôles.
6. Consulter les statistiques et les voyages créés en lecture seule.

## 5. Recommandations (Touriste connecté, Sprint 5)

1. Sans favori : les lieux et activités les mieux notés sont proposés.
2. Avec des favoris : les éléments des catégories favorites sont
   proposés, triés par note moyenne.
3. La règle est explicite et testable, sans boîte noire (README, §11).

## 6. États et cas limites à prévoir dans les écrans

- Aucun résultat après recherche ou filtres : message + réinitialisation.
- Contenu inactif : invisible dans l'espace public.
- Avis en attente : visible par son auteur et l'admin, pas publiquement.
- Doublon de favori ou d'avis : refus clair, pas de second enregistrement.
- Note hors intervalle 1 à 5 : refus de validation côté serveur.
- Compte désactivé : connexion refusée.
- Voyage d'un autre utilisateur : accès refusé par les Policies.
