import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

type Result = {
  _id: string;
  revenue: number;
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
        $project: {
          categoryId: "$lines.categoryId",
          lineTotal: {
            $multiply: ["$lines.quantity", "$lines.unitPrice"],
          },
        },
      },
      {
        $group: {
          _id: "$categoryId",
          revenue: { $sum: "$lineTotal" },
        },
      },
      { $sort: { revenue: -1 } },
    ])
    .toArray();

  console.log(result);

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
