import { trpc } from "./utils/trpc";

async function main() {
  const data = await trpc.greeting.query({ name: "Jane" });
  console.log(data);
}

main();
