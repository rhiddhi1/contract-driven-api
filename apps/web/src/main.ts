import { trpc } from "./utils/trpc.js";

async function main() {
  const greeting = await trpc.greeting.query({ name: "Jane" });
  const todos = await trpc.todos.getAllTodos.query(undefined);

  console.log(greeting);
  console.log(todos);
}

main().catch((error: unknown) => {
  console.error("Unable to call the API. Is apps/api running?", error);
  process.exitCode = 1;
});
