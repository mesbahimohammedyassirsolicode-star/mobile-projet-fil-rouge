# Diagramme de classes

```mermaid
classDiagram
    Utilisateur "1" --> "*" Voyage : cree
    Utilisateur "1" --> "*" FavoriLieu : enregistre
    Utilisateur "1" --> "*" FavoriActivite : enregistre
    Utilisateur "1" --> "*" AvisLieu : publie
    Utilisateur "1" --> "*" AvisActivite : publie
    Destination "1" --> "*" LieuTouristique : contient
    Destination "1" --> "*" Activite : contient
    Categorie "1" --> "*" LieuTouristique : classe
    Categorie "1" --> "*" Activite : classe
    LieuTouristique "1" --> "*" FavoriLieu : est favori dans
    LieuTouristique "1" --> "*" AvisLieu : est evalue dans
    LieuTouristique "1" --> "*" EtapeLieu : est etape de
    Activite "1" --> "*" FavoriActivite : est favorite dans
    Activite "1" --> "*" AvisActivite : est evaluee dans
    Activite "1" --> "*" EtapeActivite : est etape de
    Voyage "1" --> "*" EtapeLieu : ordonne
    Voyage "1" --> "*" EtapeActivite : ordonne
```

*Figure : relations du modèle cible (source Mermaid : [diagramme-de-classes.mmd](../assets/diagramme-de-classes.mmd)).*

Les relations décrites forment le modèle cible, implémenté par des migrations versionnées avec leurs contraintes : unicité des favoris et des avis par utilisateur et par élément, note comprise entre 1 et 5, et suppression d'une destination contenant des lieux bloquée. La note moyenne est calculée à partir des avis approuvés, jamais stockée comme valeur de référence. L'état d'implémentation des migrations est précisé au chapitre Réalisation.
