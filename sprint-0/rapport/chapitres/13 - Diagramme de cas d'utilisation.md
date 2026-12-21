# Diagramme de cas d'utilisation

```mermaid
flowchart LR
    Visiteur[Visiteur]
    Touriste[Touriste]
    Admin[Administrateur]

    UC1[Consulter les destinations actives]
    UC2[Rechercher et filtrer le catalogue]
    UC3[Consulter la fiche d'un lieu ou d'une activité]
    UC4[Gérer ses favoris]
    UC5[Publier un avis noté]
    UC6[Gérer ses voyages et ses étapes]
    UC7[Gérer le catalogue]
    UC8[Modérer les avis]
    UC9[Gérer les comptes et les rôles]

    Visiteur --> UC1
    Visiteur --> UC2
    Visiteur --> UC3
    Touriste --> UC1
    Touriste --> UC2
    Touriste --> UC3
    Touriste --> UC4
    Touriste --> UC5
    Touriste --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
```
