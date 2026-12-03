import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "node_modules/**",
    ".skill-reference/**",
    ".source-assets/**",
    ".taste-skill/**",
    "next-env.d.ts",
  ]),
]);
