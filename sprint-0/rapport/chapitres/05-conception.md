# Chapitre 5 : Conception

## Modèle métier

Les 12 tables prévues se répartissent en trois groupes :

- **Catalogue :** `utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`.
- **Contributions :** `favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`.
- **Planification :** `voyage`, `etape_lieu`, `etape_activite`.

Les relations décrites sont un modèle cible. Les migrations métier correspondantes ne sont pas encore implémentées ; le [Product Backlog](../../scrum/product-backlog.md) et la [note de cadrage](../../docs/cadrage/note-cadrage.md) détaillent les contraintes attendues.

## Maquette

La maquette interactive du [parcours de découverte](../../docs/conception/maquettes/index.html) présente des contenus illustratifs. Elle démontre des interactions de recherche, de filtrage, de favoris et de consultation de fiches ; elle ne constitue pas l'application métier Laravel.
