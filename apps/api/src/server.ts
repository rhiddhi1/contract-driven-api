import express, { type Express } from "express";
import cors from "cors";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "./appRouter.js";

const app: Express = express();

app.use(express.json());
app.use(cors());

app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
  }),
);

app.listen(4000, () => {
  console.log("App running on port 4000");
});

export default app;
