import type { NextConfig } from "next";

// O next dev não escreve AGENTS.md na raiz, reservada para a aplicação (CLAUDE.md). Opções
// documentadas no Next.js 16.5 (node_modules/next/dist/docs/app/api-reference/config/
// next-config-js/agentRules.md e agentUpgrade.md). Só agentRules: false não basta: o next dev
// cria o AGENTS.md com o bloco de atualização (teste de 2026-12-12). agentUpgrade: false também
// desliga os avisos de atualização e de segurança do Next; compensado pela conferência de
// segurança no começo de cada incremento. Aprovado pelo usuário no Incremento 07.2 (IM07-44).
const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
