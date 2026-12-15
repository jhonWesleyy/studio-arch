import type { ReactNode } from "react";
import { SkipLink, SKIP_LINK_TARGET_ID } from "@/components/primitives/skip-link";
import { HeaderStateProvider } from "@/motion/providers/header-state-provider";
import { fontVariables } from "@/styles/tokens/fonts";
import { AnchorFocus } from "./_components/anchor-focus";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import "./globals.css";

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
            {children}
          </main>
          <SiteFooter />
        </HeaderStateProvider>
        <AnchorFocus />
      </body>
    </html>
  );
}
