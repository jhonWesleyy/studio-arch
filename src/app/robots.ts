import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env/public-env";

// robots.txt (IM07-55): rastreamento sempre liberado, sem Disallow. Com Disallow, o buscador não
// leria o noindex das páginas e poderia indexar a URL sem conteúdo. O noindex vai pela meta robots
// e pelo X-Robots-Tag, da fonte única (app/_seo/site-indexing.ts).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${publicEnv.siteUrl}/sitemap.xml`,
  };
}
