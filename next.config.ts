import type { NextConfig } from "next";
import { siteIndexing } from "./src/app/_seo/site-indexing";
import { robotsHeaderRules } from "./src/lib/seo/indexing";

// O next dev não escreve AGENTS.md na raiz, reservada para a aplicação (CLAUDE.md). Opções
// documentadas no Next.js 16.5 (node_modules/next/dist/docs/app/api-reference/config/
// next-config-js/agentRules.md e agentUpgrade.md). Só agentRules: false não basta: o next dev
// cria o AGENTS.md com o bloco de atualização (teste de 2026-12-12). agentUpgrade: false também
// desliga os avisos de atualização e de segurança do Next; compensado pela conferência de
// segurança no começo de cada incremento. Aprovado pelo usuário no Incremento 07.2 (IM07-44).
//
// Ambiente e indexação (IM07-55, IM07-56): importar site-indexing valida NEXT_PUBLIC_SITE_URL com o
// Zod ao carregar a configuração, antes de o build escrever qualquer coisa em .next/; valor ausente
// ou inválido faz o pnpm build falhar. O X-Robots-Tag sai da mesma decisão da meta robots e não é
// enviado quando o site é indexável.
const nextConfig: NextConfig = {
  agentRules: false,
  // IM07-75: apenas arquivos locais, sem consulta na URL de origem.
  images: {
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/brand/**", search: "" },
    ],
    // Mantém os tamanhos padrão e cobre os alvos de ~650 px (mobile) e ~1.215 px (desktop).
    deviceSizes: [640, 656, 750, 828, 1080, 1200, 1280, 1920, 2048, 3840],
  },
  headers: async () => robotsHeaderRules(siteIndexing),
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
