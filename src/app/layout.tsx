import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SkipLink, SKIP_LINK_TARGET_ID } from "@/components/primitives/skip-link";
import { office } from "@/content/office";
import { publicEnv } from "@/lib/env/public-env";
import { robotsMetadata } from "@/lib/seo/indexing";
import { HeaderStateProvider } from "@/motion/providers/header-state-provider";
import { MotionProvider } from "@/motion/providers/motion-provider";
import { fontVariables } from "@/styles/tokens/fonts";
import { AnchorFocus } from "./_components/anchor-focus";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { siteIndexing } from "./_seo/site-indexing";
import "./globals.css";

// Metadados comuns (ADR-009; IM07-55, IM07-56): origem validada para resolver canônicas e URLs do
// OpenGraph; robots da fonte única de indexação. Sem canônica aqui: cada página declara a sua, e
// 404 e erro ficam sem nenhuma.
export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: { default: office.name, template: `%s — ${office.name}` },
  robots: robotsMetadata(siteIndexing),
};

type RootLayoutProps = {
  children: ReactNode;
};

/**
 * Raiz de composição (D17; IM07-47): SkipLink como primeiro elemento focável (UX §7.4), provider
 * do cabeçalho (motion/providers), landmarks banner → main → contentinfo (UX §11.2).
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <body>
        <SkipLink />
        <HeaderStateProvider>
          <SiteHeader />
          <main id={SKIP_LINK_TARGET_ID} tabIndex={-1}>
            <MotionProvider>{children}</MotionProvider>
          </main>
          <SiteFooter />
        </HeaderStateProvider>
        <AnchorFocus />
      </body>
    </html>
  );
}
