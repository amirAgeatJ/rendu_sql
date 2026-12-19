import { GlideClient, TimeUnit } from "@valkey/valkey-glide";

const VALKEY_HOST = process.env.VALKEY_HOST ?? "localhost";

async function main() {
  const valkey = await GlideClient.createClient({
    addresses: [{ host: VALKEY_HOST, port: 6379 }],
  });

  await valkey.del([
    "counter:product:1:views",
    "session:abc",
    "recent:products",
    "online:users",
    "leaderboard:products",
    "cache:product:1",
  ]);

  await valkey.set("counter:product:1:views", "0");
  await valkey.incr("counter:product:1:views");
  await valkey.incrBy("counter:product:1:views", 5);
  console.log(
    "1. Vues produit (String)         :",
    await valkey.get("counter:product:1:views"),
  );

  await valkey.hset("session:abc", {
    userId: "user:1",
    country: "FR",
  });
  await valkey.expire("session:abc", 1800);
  console.log(
    "2. Session (Hash)                :",
    await valkey.hgetall("session:abc"),
  );

  await valkey.lpush("recent:products", ["product:3"]);
  await valkey.lpush("recent:products", ["product:2"]);
  await valkey.lpush("recent:products", ["product:1"]);
  console.log(
    "3. Produits récents (List)       :",
    await valkey.lrange("recent:products", 0, -1),
  );

  await valkey.sadd("online:users", ["user:1", "user:2"]);
  console.log(
    "4. user:1 est-il connecté ? (Set):",
    await valkey.sismember("online:users", "user:1"),
  );

  await valkey.zadd("leaderboard:products", [
    { element: "product:1", score: 120 },
    { element: "product:2", score: 42 },
    { element: "product:3", score: 980 },
  ]);
  console.log(
    "5. Classement (Sorted Set)       :",
    await valkey.zrange("leaderboard:products", { start: 0, end: -1 }),
  );

  await valkey.set(
    "cache:product:1",
    JSON.stringify({ id: "product:1", name: "Laptop Pro 14", price: 1499 }),
    {
      expiry: {
        type: TimeUnit.Seconds,
        count: 60,
      },
    },
  );
  console.log(
    "6. Fiche produit en cache (String + TTL) :",
    await valkey.get("cache:product:1"),
  );

  await valkey.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
