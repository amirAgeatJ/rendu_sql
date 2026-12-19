import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const products = client.db("marketplace").collection("products");

  const result = await products
    .find({
      "categories.id": "accessories",
      "stock.quantity": { $gte: 20 },
    })
    .toArray();

  console.log(`${result.length} produit(s) trouvé(s) :`);
  for (const product of result) {
    console.log(`- ${product.name} (stock: ${product.stock.quantity})`);
  }

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
