import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { publicEnv } from "@/lib/env/public-env";

// Sitemap (ADR-009; UX §11.3): as páginas indexáveis com URL absoluta da origem validada
// (IM07-56). Enquanto o site não for indexável, o sitemap também sai com X-Robots-Tag: noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...projects.map((project) => `/projetos/${project.slug}`), "/privacidade"];
  return paths.map((path) => ({ url: `${publicEnv.siteUrl}${path}` }));
}
