import { publicProcedure, router } from "./trpc.js";

export const appRouter = router({
  greeting: publicProcedure.query(({ input }) => {
    return { message: `Hello, ${input}` };
  }),
});

export type appRouter = typeof appRouter;
