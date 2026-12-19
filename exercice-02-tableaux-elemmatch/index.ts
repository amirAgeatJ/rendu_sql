import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const products = client.db("marketplace").collection("products");

  const naive = await products
    .find({
      "variants.price": { $lt: 1600 },
      "variants.stock": { $gt: 0 },
    })
    .toArray();

  const correct = await products
    .find({
      variants: {
        $elemMatch: {
          price: { $lt: 1600 },
          stock: { $gt: 0 },
        },
      },
    })
    .toArray();

  console.log(
    "Requête naïve (sans $elemMatch)  :",
    naive.map((p) => p.name),
  );
  console.log(
    "Requête correcte ($elemMatch)    :",
    correct.map((p) => p.name),
  );
  console.log(
    "\n=> product-1 apparaît dans la requête naïve mais pas dans la bonne :\n" +
      "   sa variante 'black' est < 1600 € mais a un stock de 0, et sa\n" +
      "   variante 'silver' a du stock mais coûte 1899 €. Aucune variante\n" +
      "   ne remplit les deux conditions à la fois.",
  );

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
