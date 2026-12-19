import { GlideClient, type PubSubMsg } from "@valkey/valkey-glide";

const VALKEY_HOST = process.env.VALKEY_HOST ?? "localhost";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const callback = (message: PubSubMsg) => {
    console.log(message.channel);
    console.log(message.message);
  };

  const subscriber = await GlideClient.createClient({
    addresses: [{ host: VALKEY_HOST, port: 6379 }],
    pubsubSubscriptions: {
      channelsAndPatterns: {},
      callback,
      context: null,
    },
  });

  await subscriber.subscribe(new Set(["notifications"]), 5000);

  await wait(500);

  const publisher = await GlideClient.createClient({
    addresses: [{ host: VALKEY_HOST, port: 6379 }],
  });

  await publisher.publish("hello", "notifications");

  await wait(500);

  await subscriber.close();
  await publisher.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
