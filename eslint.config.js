import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  { ignores: ["**/dist/**", "**/coverage/**", "**/node_modules/**"] },
  {
    files: ["**/*.js"],
    rules: { ...js.configs.recommended.rules, "no-undef": "off" },
  },
  ...ts.configs.recommended,
];
