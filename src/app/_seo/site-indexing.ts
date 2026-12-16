import { hasProvisionalContent } from "../../content/status";
import { isProvisionalSiteUrl } from "../../lib/env/public-env-schema";
import { publicEnv } from "../../lib/env/public-env";
import { resolveIndexing } from "../../lib/seo/indexing";

// Fonte única da decisão de indexação do site (IM07-55), usada pelo layout (meta robots) e pelo
// next.config.ts (X-Robots-Tag). Caminhos relativos: o next.config.ts importa este arquivo e fica
// fora da resolução do alias "@/".
export const siteIndexing = resolveIndexing({
  provisionalUrl: isProvisionalSiteUrl(publicEnv.siteUrl),
  provisionalContent: hasProvisionalContent,
});
