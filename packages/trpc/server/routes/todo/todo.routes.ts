import z from "zod";
import { router, publicProcedure } from "../../trpc.js";
import { getAllTodosOutputModel, type Todo } from "./models.js";

const Todos: Todo[] = [{ id: "3432", title: "title", isCompleted: false }];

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
        todos: Todos,
      };
    }),
});
