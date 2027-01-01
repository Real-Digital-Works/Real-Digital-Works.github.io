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
  ]),
  {
    files: ["scripts/**/*.js"],
    rules: {
      // Build helper is CommonJS and runs under node, not the Next bundler.
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  {
    rules: {
      // Existing mount/hydration effects predate this rule; keep them visible as warnings.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
