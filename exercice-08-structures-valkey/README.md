# Exercice — Choisir une structure Valkey

> Énoncé (page 158) : choisir une structure Valkey pour chaque besoin.

## Lancer

```bash
npm run ex8
```

## Réponses

| # | Besoin                                         | Structure choisie     | Pourquoi |
|---|-------------------------------------------------|------------------------|----------|
| 1 | Nombre de vues d'un produit                     | **String**             | une valeur numérique simple, incrémentée avec `INCR` / `INCRBY` |
| 2 | Champs d'une session utilisateur                | **Hash**                | plusieurs champs sous une même clé, lecture/écriture champ par champ |
| 3 | 20 derniers produits consultés                  | **List**                | l'ordre d'insertion compte ; `LPUSH` + une taille bornée |
| 4 | Savoir si un utilisateur est connecté            | **Set**                 | question d'appartenance sans doublon (`SADD` / `SISMEMBER`) |
| 5 | Classer les produits les plus consultés          | **Sorted Set**          | valeurs uniques triées par score (`ZADD` / `ZINCRBY` / `ZRANGE`) |
| 6 | Mettre en cache une fiche produit complète       | **String (JSON) + TTL** | lecture complète en un accès, avec expiration du cache |

`index.ts` démontre chacun de ces choix avec le client Valkey.
