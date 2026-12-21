import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import boundaries from "eslint-plugin-boundaries";

// Camadas de src/ (architecture-base.md, seções 4 e 5.4; contexto mestre, seção 16).
const elements = [
  { type: "app", pattern: "src/app" },
  { type: "feature", pattern: "src/features/*", capture: ["feature"] },
  // Camadas internas de components/ (architecture-base.md §§4.5 e 5.4, item 6; IM07-40):
  // shared → layout → primitives. Em primitives/, a regra vale por arquivo (categorias abaixo).
  { type: "primitives", pattern: "src/components/primitives" },
  { type: "layout", pattern: "src/components/layout" },
  { type: "shared", pattern: "src/components/shared" },
  // Auxiliares só de teste dos componentes (axe), fora do código de produção (D14).
  { type: "component-fixtures", pattern: "src/components/fixtures" },
  { type: "lib", pattern: "src/lib" },
  // Entrada pública de motion/ (providers), antes de "motion" para casar primeiro (IM07-10, IM07-50).
  { type: "motion-providers", pattern: "src/motion/providers" },
  { type: "motion", pattern: "src/motion" },
  { type: "three", pattern: "src/three" },
  { type: "types", pattern: "src/types" },
  { type: "styles", pattern: "src/styles" },
  { type: "content", pattern: "src/content" },
];

// Categorias de arquivo (IM07-40). Em primitives/, um componente não importa outro: só o mapa de
// classes compartilhado (action-styles.ts); cada teste importa só o componente de mesmo nome.
const files = [
  { category: "three-entry", pattern: "src/three/canvas/method-scene.ts", stopMatching: true },
  {
    category: "primitive-test",
    pattern: "src/components/primitives/*.test.tsx",
    capture: ["component"],
    stopMatching: true,
  },
  { category: "test", pattern: "src/**/*.test.{ts,tsx}", stopMatching: true },
  {
    category: "primitive-styles",
    pattern: "src/components/primitives/action-styles.ts",
    stopMatching: true,
  },
  {
    category: "primitive-component",
    pattern: "src/components/primitives/*.tsx",
    capture: ["component"],
  },
];

// ---------------------------------------------------------------------------------------------
// Plugin local "arch" (IM07-27): sem dependência nova. Aplica a regra da seção 6.4 de
// architecture-base.md: nenhum valor arbitrário nas classes e nenhum primitivo fora de
// src/styles/tokens/. Limitações registradas em implementation-plan.md (07.1).
// ---------------------------------------------------------------------------------------------

// Funções auxiliares de classes, se vierem a existir (cn, clsx e similares).
const CLASS_HELPERS = new Set(["cn", "clsx", "cx", "cva", "twMerge", "twJoin", "tw", "classNames"]);
// Escala space.* aprovada (design-tokens.md §7.1; IM07-23).
const SPACING_SCALE = new Set([
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "8",
  "10",
  "12",
  "16",
  "20",
  "24",
  "32",
]);
const SPACING_FAMILIES = new Set([
  "p",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "ps",
  "pe",
  "m",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "ms",
  "me",
  "gap",
  "gap-x",
  "gap-y",
  "space-x",
  "space-y",
  "inset",
  "inset-x",
  "inset-y",
  "top",
  "right",
  "bottom",
  "left",
  "start",
  "end",
  "w",
  "h",
  "size",
  "min-w",
  "min-h",
  "max-w",
  "max-h",
  "translate-x",
  "translate-y",
  "indent",
  "basis",
  "scroll-m",
  "scroll-mx",
  "scroll-my",
  "scroll-mt",
  "scroll-mr",
  "scroll-mb",
  "scroll-ml",
  "scroll-p",
  "scroll-px",
  "scroll-py",
  "scroll-pt",
  "scroll-pr",
  "scroll-pb",
  "scroll-pl",
]);
// Números estruturais (contagem de colunas ocupadas, ordem), não valores visuais.
const STRUCTURAL_FAMILIES = new Set([
  "col-span",
  "col-start",
  "col-end",
  "row-span",
  "row-start",
  "row-end",
  "order",
  "line-clamp",
  "flex",
  "grow",
  "shrink",
]);
const STATE_CLASSES = new Set(["opacity-0", "opacity-100"]);
// Utilitários que, sem valor, geram largura literal (1px) em vez do token border.width.default.
const LITERAL_DEFAULTS = /^(border(-[xytrblse])?|outline|ring|ring-offset|divide-[xy])$/;

/** Motivo da rejeição de uma classe, ou null se ela só usa tokens. */
function classProblem(cls) {
  if (/[[\]()]/.test(cls)) return "valor arbitrário ([…] ou (…))";
  if (cls.startsWith("!") || cls.endsWith("!")) return "!important";
  const utility = (cls.split(":").at(-1) ?? "").replace(/^-/, "");
  if (LITERAL_DEFAULTS.test(utility))
    return "largura literal padrão (use o token, ex.: border-default)";
  if (/-px$/.test(utility)) return "valor literal em px";
  if (utility.includes("/")) return "fração ou modificador de opacidade (/N)";
  if (STATE_CLASSES.has(utility)) return null;
  const numeric = /^(.+)-(\d+(?:\.\d+)?)$/.exec(utility);
  if (numeric) {
    const [, family, value] = numeric;
    if (SPACING_FAMILIES.has(family) && SPACING_SCALE.has(value)) return null;
    if (STRUCTURAL_FAMILIES.has(family)) return null;
    return "valor numérico fora dos tokens";
  }
  return null;
}

const ARBITRARY_LIKE = /(^|\s)!?-?[a-z][\w:-]*-[[(]|(^|\s)\[[a-z-]+:[^\]]+\]/;

const noArbitraryClasses = {
  meta: {
    type: "problem",
    docs: { description: "Classes só com tokens: sem valor arbitrário, numérico ou dinâmico" },
    schema: [],
  },
  create(context) {
    const checked = new WeakSet();

    const checkText = (node, text) => {
      for (const cls of text.split(/\s+/).filter(Boolean)) {
        const problem = classProblem(cls);
        if (problem) context.report({ node, message: `Classe "${cls}": ${problem}.` });
      }
    };

    const visit = (node) => {
      if (!node || checked.has(node)) return;
      checked.add(node);
      switch (node.type) {
        case "Literal":
          if (typeof node.value === "string") {
            if (/[^\s]-$/.test(node.value)) {
              context.report({ node, message: "Classe montada dinamicamente: não verificável." });
            }
            checkText(node, node.value);
          }
          break;
        case "TemplateLiteral":
          node.quasis.forEach((quasi, index) => {
            checked.add(quasi);
            const text = quasi.value.cooked ?? quasi.value.raw;
            const glued =
              (index < node.expressions.length && /\S$/.test(text)) ||
              (index > 0 && /^\S/.test(text));
            if (glued) {
              context.report({
                node: quasi,
                message: "Classe montada dinamicamente: não verificável.",
              });
            }
            checkText(quasi, text);
          });
          node.expressions.forEach(visit);
          break;
        case "JSXExpressionContainer":
          visit(node.expression);
          break;
        case "ConditionalExpression":
          visit(node.consequent);
          visit(node.alternate);
          break;
        case "LogicalExpression":
          visit(node.left);
          visit(node.right);
          break;
        case "BinaryExpression":
          if (node.operator === "+") {
            visit(node.left);
            visit(node.right);
          }
          break;
        case "ArrayExpression":
          node.elements.forEach(visit);
          break;
        case "ObjectExpression":
          for (const property of node.properties) {
            if (property.type !== "Property") continue;
            if (property.key.type === "Literal") visit(property.key);
            else if (property.key.type === "Identifier" && !property.computed) {
              checkText(property.key, property.key.name);
            }
            visit(property.value);
          }
          break;
        case "CallExpression":
          node.arguments.forEach(visit);
          break;
        default:
          break;
      }
    };

    const isHelper = (callee) => callee?.type === "Identifier" && CLASS_HELPERS.has(callee.name);

    return {
      JSXAttribute(node) {
        const name = node.name.type === "JSXIdentifier" ? node.name.name : "";
        if (name === "className" || name === "class") visit(node.value);
      },
      CallExpression(node) {
        if (isHelper(node.callee)) node.arguments.forEach(visit);
      },
      TaggedTemplateExpression(node) {
        if (isHelper(node.tag)) visit(node.quasi);
      },
      // Fora dos contextos de classe: só o padrão inequívoco de valor arbitrário.
      Literal(node) {
        if (
          typeof node.value === "string" &&
          !checked.has(node) &&
          ARBITRARY_LIKE.test(node.value)
        ) {
          context.report({ node, message: "Texto com valor arbitrário de classe ([…] ou (…))." });
        }
      },
      TemplateElement(node) {
        const text = node.value.cooked ?? node.value.raw;
        if (!checked.has(node) && ARBITRARY_LIKE.test(text)) {
          context.report({ node, message: "Texto com valor arbitrário de classe ([…] ou (…))." });
        }
      },
    };
  },
};

const PRIMITIVE_MESSAGE =
  "Token primitivo fora de src/styles/tokens/: use um token semântico (ADR-015; IM07-27).";

const noPrimitiveTokens = {
  meta: {
    type: "problem",
    docs: { description: "Primitivos só em src/styles/tokens/" },
    schema: [],
  },
  create(context) {
    const check = (node, text) => {
      if (typeof text === "string" && text.includes("--primitive-")) {
        context.report({ node, message: PRIMITIVE_MESSAGE });
      }
    };
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value.cooked ?? node.value.raw),
      JSXText: (node) => check(node, node.value),
    };
  },
};

// Parser mínimo para CSS: entrega o texto do arquivo ao ESLint como um Program vazio; a regra
// css-tokens lê o texto pelo sourceCode. Evita dependência nova (@eslint/css, IM07-27).
const cssTextParser = {
  meta: { name: "arch-css-text" },
  parseForESLint(text) {
    const lines = text.split(/\r\n|\r|\n/);
    return {
      ast: {
        type: "Program",
        body: [],
        sourceType: "module",
        comments: [],
        tokens: [],
        range: [0, text.length],
        loc: {
          start: { line: 1, column: 0 },
          end: { line: lines.length, column: (lines.at(-1) ?? "").length },
        },
      },
      visitorKeys: { Program: [] },
    };
  },
};

const COLOR_LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;

const cssTokens = {
  meta: {
    type: "problem",
    docs: {
      description: "CSS fora de src/styles/tokens/: sem primitivos, cores literais ou arbitrários",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;
    return {
      Program() {
        // Comentários viram espaços, preservando as posições.
        const text = sourceCode.text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
        const report = (index, message) =>
          context.report({ loc: sourceCode.getLocFromIndex(index), message });
        for (const match of text.matchAll(/--primitive-[\w-]*/g)) {
          report(match.index, PRIMITIVE_MESSAGE);
        }
        for (const match of text.matchAll(/([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g)) {
          if (match[1] !== "@apply" && COLOR_LITERAL.test(match[2])) {
            report(match.index, `Cor literal em "${match[1]}": use um token semântico.`);
          }
        }
        for (const match of text.matchAll(/@apply\s+([^;{}]+)/g)) {
          for (const cls of match[1].trim().split(/\s+/)) {
            const problem = classProblem(cls);
            if (problem) report(match.index, `Classe "${cls}" em @apply: ${problem}.`);
          }
        }
      },
    };
  },
};

const arch = {
  meta: { name: "arch" },
  rules: {
    "no-arbitrary-classes": noArbitraryClasses,
    "no-primitive-tokens": noPrimitiveTokens,
    "css-tokens": cssTokens,
  },
};

// Alvos de import dentro de components/ (IM07-40).
const PRIMITIVE = { element: { type: "primitives" }, file: { categories: "primitive-component" } };
const PRIMITIVE_STYLES = {
  element: { type: "primitives" },
  file: { categories: "primitive-styles" },
};
const THREE_ENTRY = { element: { type: "three" }, file: { categories: "three-entry" } };

const allow = (from, to) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: to } } },
});

const gsapImports = {
  packages: ["gsap"],
  message: "Importe GSAP apenas na camada src/motion/gsap/.",
};
const threeImports = {
  packages: ["three", "@react-three/fiber", "@react-three/drei", "@types/three"],
  message: "Importe dependências 3D apenas na camada src/three/.",
};

function restrictImports(...restrictions) {
  const patterns = restrictions.map(({ packages, message }) => ({
    regex: `^(?:${packages.map((name) => name.replaceAll("/", "\\u002f")).join("|")})(?:\\u002f|$)`,
    message,
  }));
  return {
    "no-restricted-imports": ["error", { patterns }],
    "no-restricted-syntax": [
      "error",
      ...patterns.map(({ regex, message }) => ({
        selector: `ImportExpression[source.value=/${regex}/]`,
        message,
      })),
    ],
  };
}

export default defineConfig([
  // O lint roda pela CLI do ESLint (não pelo next lint): ignorar explicitamente.
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts", "docs/**", "claude/**"]),
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/motion/gsap/**", "src/three/**"],
    rules: restrictImports(gsapImports, threeImports),
  },
  {
    files: ["src/motion/gsap/**/*.{ts,tsx}"],
    rules: restrictImports(threeImports),
  },
  {
    files: ["src/three/**/*.{ts,tsx}"],
    rules: restrictImports(gsapImports),
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements": elements,
      "boundaries/files": files,
    },
    rules: {
      // Grafo da seção 5.4 no nível das camadas, com a regra "nenhuma feature importa outra feature"
      // (item 3), as camadas internas de components/ (item 6; IM07-40, 07.2) e as entradas
      // públicas de motion/ e three/ (D5, D17; IM07-10).
      "boundaries/dependencies": [
        2,
        {
          default: "disallow",
          // Também os imports entre arquivos do mesmo elemento (por exemplo, dois arquivos de
          // primitives/): sem isso, a regra por arquivo de primitives/ não seria avaliada.
          checkInternals: true,
          policies: [
            // app/ e features/ importam só componentes (nunca testes, fixtures nem o mapa de classes).
            { from: { element: { types: ["app", "feature"] } }, allow: { to: PRIMITIVE } },
            { from: { element: { types: ["app", "feature"] } }, allow: { to: THREE_ENTRY } },
            allow("app", [
              "app",
              "feature",
              "layout",
              "shared",
              // De motion/, app/ importa só a entrada pública (providers; D17, IM07-50).
              "motion-providers",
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
            allow("feature", [
              "layout",
              "shared",
              "motion",
              "motion-providers",
              "lib",
              "content",
              "types",
            ]),
            // components/: primitives → nada (só o mapa de classes compartilhado); layout →
            // primitives; shared → layout e primitives. Todas podem importar lib/ e types/.
            {
              from: {
                element: { type: "primitives" },
                file: { categories: "primitive-component" },
              },
              allow: { to: [PRIMITIVE_STYLES, { element: { types: ["lib", "types"] } }] },
            },
            {
              from: { element: { type: "primitives" }, file: { categories: "primitive-styles" } },
              allow: { to: { element: { types: ["lib", "types"] } } },
            },
            {
              from: { element: { type: "primitives" }, file: { categories: "primitive-test" } },
              allow: {
                to: [
                  {
                    element: { type: "primitives" },
                    file: {
                      categories: "primitive-component",
                      captured: { component: "{{ from.file.captured.component }}" },
                    },
                  },
                  { element: { types: ["component-fixtures", "lib", "types"] } },
                ],
              },
            },
            {
              from: { element: { type: "layout" } },
              allow: { to: [PRIMITIVE, { element: { types: ["layout", "lib", "types"] } }] },
            },
            {
              from: { element: { type: "layout" }, file: { categories: "test" } },
              allow: { to: { element: { type: "component-fixtures" } } },
            },
            {
              from: { element: { type: "shared" } },
              allow: {
                to: [PRIMITIVE, { element: { types: ["shared", "layout", "lib", "types"] } }],
              },
            },
            {
              from: { element: { type: "shared" }, file: { categories: "test" } },
              allow: { to: { element: { type: "component-fixtures" } } },
            },
            allow("motion", ["motion", "lib", "types"]),
            allow("motion-providers", ["motion-providers", "motion", "lib", "types"]),
            allow("three", ["three", "lib", "types"]),
            allow("lib", ["lib", "types"]),
            allow("content", ["content", "types"]),
            // styles/ só importa a si mesmo e pacotes externos (next/font); só app/ importa styles/.
            allow("styles", ["styles"]),
            allow("types", ["types"]),
          ],
        },
      ],
    },
  },
  // Tokens (IM07-27): classes só com tokens em todo src/; primitivos só em src/styles/tokens/.
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { arch },
    rules: {
      "arch/no-arbitrary-classes": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/styles/tokens/**"],
    rules: {
      "arch/no-primitive-tokens": "error",
    },
  },
  {
    files: ["src/**/*.css"],
    ignores: ["src/styles/tokens/**"],
    plugins: { arch },
    languageOptions: { parser: cssTextParser },
    rules: {
      "arch/css-tokens": "error",
    },
  },
  prettier,
]);
