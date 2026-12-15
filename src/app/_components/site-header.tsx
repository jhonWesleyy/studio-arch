import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { office } from "@/content/office";
import { HeaderFrame } from "./header-frame";
import { MobileMenu } from "./mobile-menu";
import { MAIN_NAV } from "./navigation";

/**
 * Cabeçalho (UX §7.1; UX04-05; IM07-47). Server Component: só a moldura (estado) e o menu de telas
 * pequenas são client. Marca à esquerda, navegação "Principal" à direita a partir de
 * breakpoint.md; abaixo dele, o "Menu" (UX §7.2). "Contato" com a aparência secondary de Button,
 * único destaque, continuando Link.
 */
export function SiteHeader() {
  return (
    <HeaderFrame>
      <Container>
        <div className="flex h-20 items-center justify-between gap-8">
          <Link href="/" appearance="standalone">
            {office.name}
          </Link>
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    appearance={item.href === "/#contato" ? "secondary" : "standalone"}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <MobileMenu items={MAIN_NAV} contact={office.contact} />
        </div>
      </Container>
    </HeaderFrame>
  );
}
