import { MongoClient } from "mongodb";

const MONGO_URL = process.env.MONGO_URL ?? "mongodb://localhost:27017/marketplace";

type Result = {
  commandId: string;
  customerId: string;
  linesCount: number;
};

async function main() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();

  const commands = client.db("marketplace").collection("commands");

  const result = await commands
    .aggregate<Result>([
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
    ])
    .toArray();

  console.log(result);

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
