import { defineConfig, globalIgnores } from "eslint/config"
import next from "@next/eslint-plugin-next"
import reactHooks from "eslint-plugin-react-hooks"
import tseslint from "typescript-eslint"

// The full Next config still has ESLint 10-incompatible peer dependencies.
// Use Next's own rules and compatible TypeScript/React Hooks plugins directly.
export default defineConfig([
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs}"],
    plugins: { "@next/next": next, "react-hooks": reactHooks },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs["core-web-vitals"].rules,
      ...reactHooks.configs.recommended.rules,
    },
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
])
