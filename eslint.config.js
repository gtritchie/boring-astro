import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      ".astro/**",
      ".wrangler/**",
      "public/**",
      "src/snaker/**",
    ],
  },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  // Needs eslint-plugin-jsx-a11y-x installed: eslint-plugin-astro loads its rules from there.
  ...astro.configs["jsx-a11y-strict"],
];
