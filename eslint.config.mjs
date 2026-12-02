import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Pages still rely on public/js/main.js, which binds once per full page load.
      // Switch to <Link> once those features are React components.
      "@next/next/no-html-link-for-pages": "off",
      // Images are pre-optimised WebP with -sm copies served via media queries/CSS.
      "@next/next/no-img-element": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Compiled Cloud Functions and the legacy site script (not our TS source)
    "functions/lib/**",
    "public/js/**",
  ]),
]);

export default eslintConfig;
