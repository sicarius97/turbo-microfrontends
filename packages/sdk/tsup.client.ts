import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    "next/client/index": "src/next/client/index.ts",
  },
  outDir: "dist",
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  external: ["next", "react", "react-dom", "next/link", "next/server"],
  banner: {
    js: '"use client";',
  },
});
