# Exercice 2 (agrégation) — Chiffre d'affaires par catégorie

> Énoncé (page 114) : calculer le chiffre d'affaires par catégorie pour
> les commandes `paid`. Résultat attendu : `{ _id: "computers", revenue: 1499 }`.

## Lancer

```bash
npm run ex6
```

## Solution

```ts
commands.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$lines" },
  {
    $project: {
      categoryId: "$lines.categoryId",
      lineTotal: { $multiply: ["$lines.quantity", "$lines.unitPrice"] },
    },
  },
  {
    $group: {
      _id: "$categoryId",
      revenue: { $sum: "$lineTotal" },
    },
  },
  { $sort: { revenue: -1 } },
]);
```

Avec le jeu de données du projet (commandes `paid` : command-1,
command-3, command-4) :

- `computers` : 1499 (command-1) + 1499 (command-4) = **2998**
- `accessories` : 129 (command-1) + 897 + 258 (command-3) = **1284**
