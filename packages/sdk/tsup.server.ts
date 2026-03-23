import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    "config/index": "src/config/index.ts",
    "next/config/index": "src/next/config/index.ts",
    "next/middleware/index": "src/next/middleware/index.ts",
  },
  outDir: "dist",
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  clean: true,
  external: ["next", "react", "react-dom", "next/link", "next/server"],
});
