import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

type ProductDocument = {
  _id: string;
  stock: {
    quantity: number;
    reserved: number;
    warehouse: string;
  };
};

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const products = client.db("marketplace").collection<ProductDocument>("products");

  console.log("Document avant modification :");
  console.log(await products.findOne({ _id: "product-1" }));

  console.log(
    "\n[Non exécuté] La requête buggy du support de cours :\n" +
      '  $set: { stock: { quantity: 8 } }\n' +
      "remplace tout le sous-document 'stock'. Le document obtenu aurait été :\n" +
      '  { stock: { quantity: 8 } }   <- reserved et warehouse perdus',
  );

  await products.updateOne(
    { _id: "product-1" },
    {
      $set: {
        "stock.quantity": 8,
      },
    },
  );

  console.log("\nDocument après la correction ($set sur 'stock.quantity') :");
  console.log(await products.findOne({ _id: "product-1" }));

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
