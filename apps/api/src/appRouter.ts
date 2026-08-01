import { publicProcedure, router } from "./trpc.js";
import * as z from "zod";

export const appRouter = router({
  greeting: publicProcedure
    .input(z.object({ name: z.string() }))
    .query(({ input }) => {
      return { message: `Hello, ${input.name}` };
    }),
});

export type AppRouter = typeof appRouter;
