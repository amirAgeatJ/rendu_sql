# Exercice 1 — Rechercher dans un document

> Énoncé (page 77 du support) : écrire une requête permettant de récupérer
> les produits de la catégorie `accessories` ayant au moins 20 unités en stock.

## Lancer

```bash
docker compose up -d
npm install
npm run ex1
```

## Solution

```ts
products.find({
  "categories.id": "accessories",
  "stock.quantity": { $gte: 20 },
});
```

- `categories.id` cible le champ `id` à l'intérieur du tableau `categories`
  (MongoDB parcourt les éléments du tableau).
- `stock.quantity` cible le champ imbriqué dans le sous-document `stock`.

Avec le jeu de données du projet, les produits attendus sont `product-2`
(50), `product-3` (30) et `product-4` (20).
