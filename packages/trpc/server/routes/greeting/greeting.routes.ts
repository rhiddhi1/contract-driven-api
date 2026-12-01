import { z } from "zod";
import { publicProcedure } from "../../trpc.js";

export const greetingProcedure = publicProcedure
  .meta({
    openapi: {
      method: "GET",
      path: "/greeting",
      tags: ["Greeting"],
      description: "Returns a greeting for the supplied name",
    },
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ message: z.string() }))
  .query(({ input }) => ({ message: `Hello, ${input.name}` }));
