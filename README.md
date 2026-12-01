# contract-driven-api

This repository is a pnpm monorepo with two independently runnable applications in `apps/` and shared code in `packages/`. `apps/web` is currently a Node client example that logs results; it does not render a browser UI.

## Run the applications

Install dependencies once at the repository root:

```sh
pnpm install
```

Start the API and the example client in separate terminals:

```sh
pnpm dev:api
pnpm dev:web
```

The API listens on port `4000` by default. Set `PORT` to change it. Set `API_BASE_URL` if the OpenAPI document needs to advertise a public URL. The client defaults to `http://localhost:4000/trpc`; set `TRPC_SERVER_URL` when it should call a different API deployment.

Build the workspace or one deployable app and its package dependencies:

```sh
pnpm build
pnpm --filter @contract-driven-api/api... build
pnpm --filter @contract-driven-api/web... build
```

After building, start either app with `pnpm --filter @contract-driven-api/api start` or `pnpm --filter @contract-driven-api/web start`.

## How the procedure signature flows

- `packages/services` owns the todo schema and the current in-memory todo data.
- `packages/trpc` composes the greeting and todo procedures into `appRouter`. Its `AppRouter` type is inferred from that router, so procedure names, inputs, and outputs stay connected to their implementations.
- `apps/api` imports the router at runtime and mounts it at `/trpc`. It exposes the generated OpenAPI document at `/openapi.json`, writes `openapi-specification.json` in its working directory, and serves OpenAPI-compatible routes under `/api`.
- `apps/web` imports `AppRouter` with `import type`, then passes it to `createTRPCClient`. That import gives the client compile-time procedure signatures and is erased from the emitted JavaScript. Calls still go over HTTP to the separately deployed API.

The example client calls `greeting` with `{ name: "Jane" }` and `todos.getAllTodos` with no input. The service data is currently an in-memory example, so it resets when the API process restarts.
