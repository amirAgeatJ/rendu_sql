# Exercices — Bases de données NoSQL

Solutions aux exercices du support de cours *« Bases de données NoSQL »*,
un dossier par exercice.

## Sommaire

| Dossier | Exercice |
|---|---|
| `exercice-01-recherche-document` | Rechercher dans un document (MongoDB `find`) |
| `exercice-02-tableaux-elemmatch` | Attention aux tableaux (`$elemMatch`) |
| `exercice-03-update-imbrique` | Modifier un document imbriqué (`$set` par point) |
| `exercice-04-index` | Créer et utiliser un index (`createIndex` / `explain`) |
| `exercice-05-filtrer-projeter` | Agrégation : filtrer et projeter |
| `exercice-06-ca-categorie` | Agrégation : chiffre d'affaires par catégorie |
| `exercice-07-top-produits` | Agrégation : top produits vendus |
| `exercice-08-structures-valkey` | Choisir une structure Valkey |
| `exercice-09-pubsub` | Notification simple (Pub/Sub) |
| `exercice-10-stream` | Écrire et lire un Stream |

## Prérequis

- Docker (pour MongoDB et Valkey)
- Node.js 22+

## Mise en route

```bash
# 1. Démarrer MongoDB (avec le jeu de données seedé) et Valkey
docker compose up -d

# 2. Installer les dépendances
npm install

# 3. Lancer un exercice
npm run ex1    # ... jusqu'à npm run ex10
```

Chaque exercice se lit et s'exécute indépendamment des autres : il se
connecte à la même base `marketplace` (MongoDB) ou au même keyspace
(Valkey) démarrés par `docker compose up -d`, mais son code ne dépend
d'aucun autre dossier.

## Arrêter / réinitialiser

```bash
docker compose down -v   # supprime aussi les volumes (données)
docker compose up -d     # relance avec le seed propre
```
