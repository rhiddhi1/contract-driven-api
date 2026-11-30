import express, { type Express } from "express";
import cors from "cors";
import * as trpcExpress from "@trpc/server/adapters/express";
import {
  generateOpenApiDocument,
  createOpenApiExpressMiddleware,
} from "trpc-to-openapi";
import fs from "fs/promises";

const app: Express = express();

app.use(express.json());
app.use(cors());

app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
);

const openapiDocument = generateOpenApiDocument(appRouter, {
  baseUrl: "http://localhost:8000/api",
  title: "Todo server",
  version: "1.0.0",
});

fs.writeFile("./openapi-specification.json", JSON.stringify(openapiDocument));

app.get("/", (req, res) => {
  return res.json({ message: "Server is up and running" });
});

app.get("/openapi.json", (req, res) => {
  return res.json(openapiDocument);
});

app.get(
  "/api",
  createOpenApiExpressMiddleware({ router: appRouter, createContext }),
);

app.listen(4000, () => {
  console.log("App running on port 4000");
});

export default app;
