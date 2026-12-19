# Exercice 3 (agrégation) — Top produits vendus

> Énoncé (page 115) : à partir des commandes `paid`, trouver les 5
> produits les plus vendus. Résultat attendu :
> `{ _id: "product-1", totalQuantity: 42 }`.

## Lancer

```bash
npm run ex7
```

## Solution

```ts
commands.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$lines" },
  {
    $group: {
      _id: "$lines.productId",
      totalQuantity: { $sum: "$lines.quantity" },
    },
  },
  { $sort: { totalQuantity: -1 } },
  { $limit: 5 },
]);
```

Contraintes respectées :

- éclater les lignes de commande (`$unwind`)
- regrouper par produit (`$group`)
- trier du plus vendu au moins vendu (`$sort`)
- limiter à 5 résultats (`$limit`)
