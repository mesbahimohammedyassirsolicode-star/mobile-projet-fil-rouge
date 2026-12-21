# Chapitre 4 : Conception et Maquette Interactive

Ce chapitre décrit la démarche de design thinking, le modèle métier cible et la maquette interactive livrée à l'issue du Sprint 0.

---

## 1. Design Thinking

![Les cinq étapes du Design Thinking](../assets/design_thinking.jpg)

*Figure : les cinq étapes du Design Thinking (empathie, définition, idéation, prototype, test).*

Pour Smart Tourism, le problème de départ est la dispersion des informations nécessaires pour découvrir des lieux, lire des avis et organiser un voyage. L'empathie et la définition s'appuient sur les documents de cadrage : aucune interview réelle n'est consignée, et les personas restent des hypothèses à valider. L'idéation réunit la découverte, les favoris, les avis modérés et la planification de voyage dans un seul produit. Le prototype est la maquette interactive ; son test réalisé au Sprint 0 est une vérification technique dans un navigateur, pas un test utilisateur. Voir aussi le document [Design Thinking — Smart Tourism](../design_thinking/design_thinking.md).

---

## 2. Modèle Métier et Diagramme de Classes

Les 12 tables prévues se répartissent en trois groupes :

- **Catalogue :** `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`.
- **Contributions :** `favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`.
- **Planification :** `voyage`, `etape_lieu`, `etape_activite`.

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

Les relations décrites sont un modèle cible. Les migrations métier correspondantes ne sont pas encore implémentées ; le [Product Backlog](../../scrum/product-backlog.md) et la [note de cadrage](../../docs/cadrage/note-cadrage.md) détaillent les contraintes attendues.

---

## 3. Maquette Interactive

La maquette interactive du [parcours de découverte](../../docs/conception/maquettes/index.html) présente des contenus illustratifs. Elle démontre des interactions de recherche, de filtrage, de favoris et de consultation de fiches ; elle ne constitue pas l'application métier Laravel. La direction visuelle est définie dans l'[UI kit](../../docs/conception/ui-kit.md).

---

## 4. Organisation en Branches (2TUP)

La conception rapproche les besoins et l'architecture à travers les parcours, le modèle métier et la maquette, en distinguant la branche fonctionnelle de la branche technique. Voir le document [Organisation de l'analyse en branches](../2TUP/rapport-methode-agile-template.md).
