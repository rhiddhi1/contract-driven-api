import { getAllTodosOutputModel, listTodos } from "@contract-driven-api/services";
import { z } from "zod";
import { publicProcedure, router } from "../../trpc.js";

export const todoRouter = router({
  getAllTodos: publicProcedure
    .meta({
      openapi: {
        method: "GET",
        path: "/todos",
        tags: ["Todo"],
        description: "Returns all the todos",
      },
    })
    .input(z.undefined())
    .output(getAllTodosOutputModel)
    .query(() => {
      return {
        todos: listTodos(),
      };
    }),
});
