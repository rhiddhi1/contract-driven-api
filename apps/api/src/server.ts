import express, { type Express } from "express";
import { writeFile } from "node:fs/promises";
import cors from "cors";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter, createContext } from "@contract-driven-api/trpc";
import {
  generateOpenApiDocument,
  createOpenApiExpressMiddleware,
} from "trpc-to-openapi";

export const app: Express = express();
export const port = Number(process.env.PORT ?? 4000);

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
  baseUrl: process.env.API_BASE_URL ?? `http://localhost:${port}/api`,
  title: "Todo server",
  version: "1.0.0",
});

try {
  await writeFile(
    new URL("../openapi-specification.json", import.meta.url),
    JSON.stringify(openapiDocument, null, 2),
  );
} catch (error: unknown) {
  console.error("Unable to write the OpenAPI specification file", error);
}

app.get("/", (_req, res) => {
  return res.json({ message: "Server is up and running" });
});

app.get("/openapi.json", (req, res) => {
  return res.json(openapiDocument);
});

app.get(
  "/api",
  createOpenApiExpressMiddleware({ router: appRouter, createContext }),
);

export default app;
