// ESLint flat config, taken from gestiona-calc's (typescript-eslint strict + import-x + Svelte, with its house
// rules) and fitted to this project, which is plain JavaScript for now:
// - the type-aware TypeScript rules apply to .ts files only (there are none yet);
// - the house rules, the Svelte rules and the import ordering apply to everything;
// - gestiona-calc's own boundaries (index.ts re-exports, src/lib vs src/app) and `<script lang="ts">` are left out.
// Formatting is Prettier's job (.prettierrc.json); eslint-config-prettier turns off the rules that would clash.
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import prettier from "eslint-config-prettier";
import { flatConfigs as importXConfigs, importX } from "eslint-plugin-import-x";
import svelte from "eslint-plugin-svelte";
import globals from "globals";
import { configs as tsConfigs } from "typescript-eslint";

// No default values: every caller says what it passes.
const NO_DEFAULT_VALUES = [
  { selector: ":function > AssignmentPattern", message: "No default parameters: make the caller pass the value." },
  {
    selector: ":function > ObjectPattern AssignmentPattern",
    message: "No defaults in destructured parameters: make the caller pass the value.",
  },
  {
    // (`x = $bindable()` isn't a default: it's how a prop is made two-way)
    selector:
      "VariableDeclarator[init.callee.name='$props'] AssignmentPattern:not([right.callee.name='$bindable'][right.arguments.length=0])",
    message: "No default props: make the parent pass the value.",
  },
];

// The house rules that don't need types: for every file. (Naming needs types: it's with the .ts rules.)
const GENERAL_RULES = {
  "no-restricted-syntax": ["error", ...NO_DEFAULT_VALUES],
  "no-ternary": "error",
  "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
  eqeqeq: ["error", "always"],
  "prefer-const": "error",
  "no-var": "error",
  "object-shorthand": "error",
  "prefer-template": "error",
  "no-param-reassign": "error",
};

// The rest of gestiona-calc's TypeScript rules: they need types, so .ts only.
const TS_RULES = {
  "@typescript-eslint/naming-convention": [
    "error",
    { selector: "typeLike", format: ["PascalCase"] },
    { selector: "variable", modifiers: ["const"], format: ["camelCase", "UPPER_CASE", "PascalCase"] },
    { selector: "variable", format: ["camelCase"] },
    { selector: "function", format: ["camelCase"] },
    { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
    { selector: "classMethod", format: ["camelCase"] },
    { selector: "classProperty", format: ["camelCase", "UPPER_CASE"] },
  ],
  "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
  "@typescript-eslint/no-import-type-side-effects": "error",
  "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/no-non-null-assertion": "off",
  "@typescript-eslint/explicit-module-boundary-types": "error",
  "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true, allowBoolean: true }],
  "@typescript-eslint/no-floating-promises": "error",
  "@typescript-eslint/no-misused-promises": "error",
  "@typescript-eslint/return-await": ["error", "in-try-catch"],
  "@typescript-eslint/require-await": "error",
  "@typescript-eslint/switch-exhaustiveness-check": ["error", { considerDefaultExhaustiveForUnions: true }],
  "@typescript-eslint/prefer-readonly": "error",
  "no-unused-vars": "off",
  "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
  "no-throw-literal": "off",
  "@typescript-eslint/only-throw-error": "error",
};

const IMPORT_ORDER = ["error", { groups: ["builtin", "external", "parent", "sibling", "index"], "newlines-between": "never" }];

export default defineConfig(
  { ignores: ["node_modules/", "public/"] },
  { linterOptions: { reportUnusedDisableDirectives: "error" } },

  js.configs.recommended,

  // ── House rules, everywhere ────────────────────────────────────────────────────────────────
  { files: ["**/*.js", "**/*.ts", "**/*.svelte"], rules: GENERAL_RULES },

  // ── TypeScript (type-aware) ───────────────────────────────────────────────────────────────
  {
    files: ["**/*.ts"],
    extends: [tsConfigs.strictTypeChecked, tsConfigs.stylisticTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: TS_RULES,
  },

  // ── Imports (.js/.ts; .svelte files get the ordering rules below) ─────────────────────────────
  {
    files: ["**/*.js", "**/*.ts"],
    extends: [importXConfigs.recommended],
    // Resolve to the code that runs, not to type files (every `svelte/*` would be `svelte/types/index.d.ts`)
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver({ conditionNames: ["browser", "import", "default"] })],
      // Packages' own code isn't ours to analyse (and .svelte.js files' parser can't read it)
      "import-x/ignore": ["node_modules"],
    },
    rules: {
      "import-x/no-cycle": "error",
      "import-x/no-duplicates": ["error", { "prefer-inline": true }],
      "import-x/no-self-import": "error",
      "import-x/no-useless-path-segments": "error",
      "import-x/first": "error",
      "import-x/newline-after-import": "error",
      "import-x/order": IMPORT_ORDER,
    },
  },

  // ── Svelte components ────────────────────────────────────────────────────────────────────────
  svelte.configs.recommended,
  {
    files: ["**/*.svelte"],
    plugins: { "import-x": importX },
    rules: {
      // A block that outgrows these is doing two things: split it into child components.
      "svelte/max-lines-per-block": ["error", { script: 60, template: 40, style: 60, skipBlankLines: true, skipComments: true }],
      // Callback props are onX (onSelect), like DOM events.
      "svelte/require-event-prefix": "error",
      // Runes-aware prefer-const: `let x = $state()` that is reassigned stays let.
      "prefer-const": "off",
      "svelte/prefer-const": "error",
      // The compiler's own warnings (accessibility, unused CSS, …) are errors.
      "svelte/valid-compile": "error",
      // Markup
      "svelte/button-has-type": "error",
      "svelte/no-target-blank": "error",
      // Styles live in <style>, and every class used is styled there…
      "svelte/no-inline-styles": "error",
      // …except the global ones from app.css
      "svelte/no-unused-class-name": ["error", { allowedClassNames: ["btn", "primary", "soft"] }],
      "svelte/prefer-class-directive": "error",
      "svelte/shorthand-attribute": "error",
      "svelte/shorthand-directive": "error",
      // Listen with Svelte's `on` (svelte/events), which keeps handler order with the template's events.
      "svelte/no-add-event-listener": "error",
      // Imports: the ordering rules that don't need to resolve .svelte modules
      "import-x/first": "error",
      "import-x/newline-after-import": "error",
      "import-x/no-duplicates": ["error", { "prefer-inline": true }],
      "import-x/order": IMPORT_ORDER,
    },
  },

  // ── Where the code runs: src/ in the browser; configs in Node ─────────────────────────────────
  { files: ["src/**"], languageOptions: { globals: globals.browser } },
  { files: ["*.config.js"], languageOptions: { globals: globals.node } },

  // Formatting belongs to Prettier (after everything else)…
  prettier,
  svelte.configs.prettier,
  // …except `curly`, which eslint-config-prettier turns off: "multi-line" is compatible with Prettier.
  { rules: { curly: ["error", "multi-line"] } },
);
