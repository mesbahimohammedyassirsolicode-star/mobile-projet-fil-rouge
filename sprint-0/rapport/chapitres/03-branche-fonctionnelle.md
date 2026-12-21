# Chapitre 3 : Branche fonctionnelle

## Acteurs

- **Visiteur :** consulte les destinations, lieux et activités actifs, recherche et filtre le catalogue.
- **Touriste :** gère ses favoris et avis, crée ses voyages et organise ses itinéraires.
- **Administrateur :** gère le catalogue et les comptes, modère les avis et consulte les statistiques.

## Parcours principaux

1. **Découverte :** rechercher ou filtrer → consulter les résultats actifs → ouvrir une fiche détaillée.
2. **Contribution :** se connecter → ajouter un favori ou publier un avis en attente de modération.
3. **Planification :** créer un voyage → ajouter et ordonner des étapes → consulter ou imprimer l'itinéraire jour par jour.
4. **Administration :** gérer les contenus et comptes → approuver ou rejeter les avis.

## Règles métier

- Un avis et un favori au maximum par utilisateur et par élément.
- Une note comprise entre 1 et 5 ; seuls les avis approuvés contribuent à la moyenne.
- Un touriste ne peut consulter et modifier que ses propres voyages.
- Un contenu inactif n'est pas visible dans le catalogue public.
- La suppression d'une destination contenant des lieux est bloquée.

Les détails sont dans le [cahier des charges](../Cahier%20des%20Charges/Cahier%20des%20Charges.md) et les [parcours utilisateur](../../docs/conception/user-flow.md).
