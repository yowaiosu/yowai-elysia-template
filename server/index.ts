import { serve } from "bun";
import { api } from "./api";
import index from "../src/index.html";

const server = serve({
  routes: {
    "/api/*": api.handle,
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);

