import { z } from "zod";

// Schema do ambiente público (architecture-base.md §5.5; IM07-56). Funções puras, testáveis sem
// variáveis definidas; a leitura de process.env fica em public-env.ts.

/** Domínio de URL provisória (TLD reservado, RFC 6761): define "URL provisória" (IM07-05). */
export const PROVISIONAL_TLD = ".invalid";

const siteUrl = z
  .url({
    protocol: /^https?$/,
    error:
      "NEXT_PUBLIC_SITE_URL precisa ser uma URL absoluta http(s), por exemplo https://exemplo.com.br",
  })
  .refine(
    (value) => {
      // O Zod roda este refine mesmo quando o formato já falhou; o erro de formato já foi apontado.
      if (!URL.canParse(value)) return true;
      const url = new URL(value);
      return url.pathname === "/" && url.search === "" && url.hash === "" && url.username === "";
    },
    { error: "NEXT_PUBLIC_SITE_URL não pode ter caminho, query, fragmento nem credenciais" },
  )
  .transform((value) => new URL(value).origin);

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: siteUrl,
});

export type PublicEnv = {
  /** Origem do site, sem barra final (ex.: https://studio-arch.invalid). */
  siteUrl: string;
};

/** Valida as variáveis públicas; lança erro com a mensagem do Zod se algo faltar ou for inválido. */
export function parsePublicEnv(source: Record<string, string | undefined>): PublicEnv {
  const result = publicEnvSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Ambiente inválido (IM07-56):\n${z.prettifyError(result.error)}`);
  }
  return { siteUrl: result.data.NEXT_PUBLIC_SITE_URL };
}

/** A URL é provisória enquanto o domínio for reservado (.invalid). */
export function isProvisionalSiteUrl(siteUrl: string): boolean {
  return new URL(siteUrl).hostname.endsWith(PROVISIONAL_TLD);
}
