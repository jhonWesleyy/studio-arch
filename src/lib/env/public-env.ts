import { parsePublicEnv, type PublicEnv } from "./public-env-schema";

// Módulo único de ambiente (architecture-base.md §5.5; IM07-56). Só build e servidor: importado pelo
// next.config.ts (o build falha ao carregar a configuração se o valor faltar ou for inválido) e por
// Server Components. Nenhum Client Component importa este módulo nem o schema; o cliente recebe só
// valores já validados, no HTML (teste em public-env.test.ts e busca do Zod no bundle do cliente).

export const publicEnv: PublicEnv = parsePublicEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
