import Image from "next/image";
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
 * único destaque, continuando Link. Marca = logo principal (IM07-60), por next/image (SVG sem
 * otimização), com width/height explícitos (sem deslocamento de layout) e alt = nome do escritório,
 * que é o nome acessível do link. A 320 px, 32 px de altura não cabem com o "Menu" (a logo era
 * espremida para 22 px): 24 px abaixo de breakpoint.sm (162 px de largura, acima do mínimo de 140).
 */
export function SiteHeader() {
  return (
    <HeaderFrame>
      <Container>
        <div className="flex h-20 items-center justify-between gap-8">
          <Link href="/" appearance="standalone">
            <Image
              src="/brand/studio-arch-principal.svg"
              alt={office.name}
              width={216}
              height={32}
              loading="eager"
              className="h-6 w-auto sm:h-8"
            />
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
