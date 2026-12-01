import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@contract-driven-api/trpc";

export const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: process.env.TRPC_SERVER_URL ?? "http://localhost:4000/trpc",
    }),
  ],
});
