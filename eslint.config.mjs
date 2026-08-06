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
  // Lesson content renders code-like text and passes JSX data arrays to the
  // DataTable component, which supplies its own row/cell keys. These two rules
  // only create noise for educational prose, so relax them for content only.
  {
    files: ["src/content/**/*.{ts,tsx}"],
    rules: {
      "react/jsx-key": "off",
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default eslintConfig;
