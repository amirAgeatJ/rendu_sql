# Exercice 3 — Modifier un document imbriqué

> Énoncé (page 80) : le document `product-1` contient
> `stock: { quantity: 12, reserved: 3, warehouse: "PAR" }`. On veut
> uniquement passer `quantity` à `8`, sans perdre `reserved` et
> `warehouse`.

## Lancer

```bash
npm run ex3
```

## La requête proposée (buggy)

```ts
await products.updateOne(
  { _id: "product-1" },
  { $set: { stock: { quantity: 8 } } },
);
```

`$set` sur le champ `stock` **remplace tout le sous-document**. Le
document obtenu serait :

```json
{ "_id": "product-1", "stock": { "quantity": 8 } }
```

`reserved` et `warehouse` disparaîtraient. Cette requête n'est pas
exécutée dans `index.ts` pour ne pas corrompre les données du jeu de
test — le script se contente d'expliquer le résultat qu'elle aurait
produit.

## La correction

```ts
await products.updateOne(
  { _id: "product-1" },
  { $set: { "stock.quantity": 8 } },
);
```

La notation par point cible uniquement le champ imbriqué
`stock.quantity` et laisse `reserved` et `warehouse` intacts.
