# Exercice 2 — Attention aux tableaux

> Énoncé (pages 78-79) : trouver les produits possédant **une variante**
> coûtant moins de 1600 € **et** ayant du stock disponible.

## Lancer

```bash
npm run ex2
```

## Le piège

```ts
// Requête naïve (incorrecte)
products.find({
  "variants.price": { $lt: 1600 },
  "variants.stock": { $gt: 0 },
});
```

Cette requête vérifie les deux conditions **indépendamment** sur le
tableau `variants` : une variante peut satisfaire la condition de prix
pendant qu'une **autre** variante du même produit satisfait la condition
de stock. `product-1` en est un bon exemple : sa variante `black` coûte
1499 € mais a un stock de 0 ; sa variante `silver` a du stock mais coûte
1899 €. Aucune variante ne remplit les deux critères à la fois, pourtant
la requête naïve le retourne quand même.

## La correction

```ts
products.find({
  variants: {
    $elemMatch: {
      price: { $lt: 1600 },
      stock: { $gt: 0 },
    },
  },
});
```

`$elemMatch` impose que **le même élément** du tableau satisfasse toutes
les conditions. `product-1` est alors exclu à juste titre, contrairement
à `product-2`, `product-3`, `product-4` et `product-5`.
