import { GlideClient } from "@valkey/valkey-glide";

const VALKEY_HOST = process.env.VALKEY_HOST ?? "localhost";

async function main() {
  const valkey = await GlideClient.createClient({
    addresses: [{ host: VALKEY_HOST, port: 6379 }],
  });

  await valkey.del(["stream:events"]);

  const id1 = await valkey.xadd("stream:events", [
    ["type", "product.updated"],
    ["productId", "product:1"],
  ]);
  console.log("Événement 1 ajouté, id =", id1);

  const id2 = await valkey.xadd("stream:events", [
    ["type", "product.updated"],
    ["productId", "product:2"],
  ]);
  console.log("Événement 2 ajouté, id =", id2);

  const result = await valkey.xread({ "stream:events": "0-0" });

  console.log("\nRésultat brut de xread :");
  console.log(JSON.stringify(result, null, 2));

  await valkey.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
