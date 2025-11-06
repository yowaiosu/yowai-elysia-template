import { Elysia } from "elysia";
import { openapi } from "@elysiajs/openapi";

export const api = new Elysia({ prefix: "/api" })
  .use(openapi())
  .get("/test", () => ({
    test: "dummy"
  }));

export type Api = typeof api;
