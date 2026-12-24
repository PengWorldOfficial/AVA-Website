import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Published GitHub Pages files copied to the repo root.
    "_next/**",
    "_not-found/**",
    "404/**",
    "about/**",
    "contact/**",
    "enquiry/**",
    "products/**",
    "*.html",
  ]),
]);

export default eslintConfig;
