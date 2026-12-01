import { router } from "./trpc.js";
import { todoRouter } from "./routes/todo/todo.routes.js";
import { greetingProcedure } from "./routes/greeting/greeting.routes.js";
import { createContext } from "./context.js";

export const appRouter = router({
  greeting: greetingProcedure,
  todos: todoRouter,
});

export type AppRouter = typeof appRouter;
export { createContext };
