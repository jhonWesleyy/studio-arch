import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

// Testes unitários ao lado do arquivo (D14). Ambiente Node: o 07.1 não usa DOM (IM07-26).
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
