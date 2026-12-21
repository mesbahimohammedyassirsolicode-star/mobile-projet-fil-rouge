# Conception

La conception rapproche les besoins et l'architecture à travers les parcours utilisateur, le modèle métier et la maquette. Elle distingue la branche fonctionnelle — acteurs, parcours et règles métier — de la branche technique — application Laravel monolithique rendue côté serveur, base MySQL, vues Blade et interactions légères en Alpine.js.

Le modèle cible compte 12 tables réparties en catalogue (`utilisateur`, `destination`, `categorie`, `lieu_touristique`, `activite`), contributions (`favori_lieu`, `favori_activite`, `avis_lieu`, `avis_activite`) et planification (`voyage`, `etape_lieu`, `etape_activite`). La stack cible et le socle actuellement installé sont détaillés dans la [Branche technique](../Branch_Technique/branch_tecnique.md) et l'[Architecture du système](../architecture_du_system/architecture_du_system.md) ; les parcours figurent dans le document [user flow](../../docs/conception/user-flow.md).
