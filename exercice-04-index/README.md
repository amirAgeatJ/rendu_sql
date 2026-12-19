# Exercice — Créer et utiliser un index

> Énoncé (page 93) : rechercher les produits d'une catégorie
> (`categories.id = "accessories"`), créer un index sur le champ
> utilisé par le filtre, relancer la recherche, puis vérifier avec
> `explain()` que MongoDB utilise bien l'index.

## Lancer

```bash
npm run ex4
```

## Étapes

1. `products.find({ "categories.id": "accessories" }).explain(...)`
   **avant** la création de l'index : MongoDB doit scanner la
   collection (`COLLSCAN`).
2. `products.createIndex({ "categories.id": 1 })`.
3. On relance la même recherche.
4. On observe à nouveau le plan d'exécution : le `stage` devient
   `IXSCAN` (dans un `FETCH`), et `totalKeysExamined` / 
   `totalDocsExamined` chutent.

Avec seulement 5 documents la différence de performance est
négligeable, mais le script affiche les mêmes indicateurs
(`stage`, `totalDocsExamined`, `totalKeysExamined`) que ceux utilisés
dans le support de cours pour raisonner sur une collection de plusieurs
millions de documents.
