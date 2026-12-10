import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import boundaries from "eslint-plugin-boundaries";

// Camadas de src/ (architecture-base.md, seções 4 e 5.4; contexto mestre, seção 16).
const elements = [
  { type: "app", pattern: "src/app" },
  { type: "feature", pattern: "src/features/*", capture: ["feature"] },
  { type: "components", pattern: "src/components" },
  { type: "lib", pattern: "src/lib" },
  { type: "motion", pattern: "src/motion" },
  { type: "three", pattern: "src/three" },
  { type: "types", pattern: "src/types" },
  { type: "styles", pattern: "src/styles" },
  { type: "content", pattern: "src/content" },
];

const allow = (from, to) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: to } } },
});

export default defineConfig([
  // O lint roda pela CLI do ESLint (não pelo next lint): ignorar explicitamente.
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts", "docs/**", "claude/**"]),
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements": elements,
    },
    rules: {
      // Grafo da seção 5.4 no nível das camadas, com a regra "nenhuma feature importa outra feature"
      // (item 3). A completar nos incrementos seguintes: entradas públicas de motion/ (providers) e
      // three/ (entrada lazy), camadas internas de components/ e imports de GSAP e Three.js
      // (D5, D16, D17; IM07-10).
      "boundaries/dependencies": [
        2,
        {
          default: "disallow",
          policies: [
            allow("app", [
              "app",
              "feature",
              "components",
              "motion",
              "three",
              "lib",
              "content",
              "types",
              "styles",
            ]),
            // Uma feature só importa arquivos dela mesma (mesmo valor capturado em src/features/*).
            {
              from: { element: { type: "feature" } },
              allow: {
                to: {
                  element: {
                    type: "feature",
                    captured: { feature: "{{ from.element.captured.feature }}" },
                  },
                },
              },
            },
            allow("feature", ["components", "motion", "three", "lib", "content", "types"]),
            allow("components", ["components", "lib", "types"]),
            allow("motion", ["motion", "lib", "types"]),
            allow("three", ["three", "lib", "types"]),
            allow("lib", ["lib", "types"]),
            allow("content", ["content", "types"]),
            allow("types", ["types"]),
          ],
        },
      ],
    },
  },
  prettier,
]);
