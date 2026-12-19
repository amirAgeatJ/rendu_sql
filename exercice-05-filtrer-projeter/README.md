# Exercice 1 (agrégation) — Filtrer et projeter

> Énoncé (page 113) : à partir de la collection `commands`, récupérer
> les commandes avec le statut `paid`, créées depuis le `2026-09-01`.
> Le résultat ne doit contenir que :
>
> ```ts
> { commandId: string; customerId: string; linesCount: number }
> ```

## Lancer

```bash
npm run ex5
```

## Solution

```ts
commands.aggregate([
  {
    $match: {
      status: "paid",
      createdAt: { $gte: new Date("2026-09-01T00:00:00Z") },
    },
  },
  {
    $project: {
      _id: 0,
      commandId: "$_id",
      customerId: "$customer.id",
      linesCount: { $size: "$lines" },
    },
  },
]);
```

Avec le jeu de données du projet, `command-1` (payée le 01/09) et
`command-3` (payée le 03/09) correspondent ; `command-2` (pending),
`command-4` (payée mais avant le 01/09) et `command-5` (cancelled) sont
exclues.
