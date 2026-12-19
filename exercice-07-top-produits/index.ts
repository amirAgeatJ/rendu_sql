import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

type Result = {
  _id: string;
  totalQuantity: number;
};

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const commands = client.db("marketplace").collection("commands");

  const result = await commands
    .aggregate<Result>([
      { $match: { status: "paid" } },
      { $unwind: "$lines" },
      {
        $group: {
          _id: "$lines.productId",
          totalQuantity: { $sum: "$lines.quantity" },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 5 },
    ])
    .toArray();

  console.log(result);

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
