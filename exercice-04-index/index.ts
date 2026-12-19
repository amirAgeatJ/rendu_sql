import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

function describePlan(explain: any) {
  const stages = explain.executionStats.executionStages;
  const stage = stages.stage;
  const inputStage = stages.inputStage?.stage ?? null;
  return {
    stage: inputStage ? `${stage} > ${inputStage}` : stage,
    totalDocsExamined: explain.executionStats.totalDocsExamined,
    totalKeysExamined: explain.executionStats.totalKeysExamined,
    nReturned: explain.executionStats.nReturned,
  };
}

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const products = client.db("marketplace").collection("products");

  await products.dropIndex("categories.id_1").catch(() => {});

  const filter = { "categories.id": "accessories" };

  const before = await products.find(filter).explain("executionStats");
  console.log("Avant création de l'index :");
  console.log(" ", describePlan(before));

  const indexName = await products.createIndex({ "categories.id": 1 });
  console.log(`\nIndex créé : ${indexName}`);

  const result = await products.find(filter).toArray();
  console.log(
    `\n${result.length} produit(s) trouvé(s) :`,
    result.map((p) => p.name),
  );

  const after = await products.find(filter).explain("executionStats");
  console.log("\nAprès création de l'index :");
  console.log(" ", describePlan(after));

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
