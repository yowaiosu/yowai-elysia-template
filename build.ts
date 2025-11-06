#!/usr/bin/env bun
import tailwind from "bun-plugin-tailwind";

await Bun.build({
  root: "./",
  entrypoints: ["server/index.ts"],
  outdir: "dist/",
  plugins: [tailwind],
  minify: true,
  target: "bun",
  bytecode: true,
  define: {
    "process.env.NODE_ENV": `"production"`
  }
});