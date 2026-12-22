import Image from "next/image";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { FOOTER_NAV_ID, MAIN_NAV } from "./navigation";

/**
 * Rodapé (UX §7.3; UX04-07, UX04-11; IM07-47): landmark contentinfo em superfície inversa. O
 * Section sem nome não cria landmark próprio. A navegação "Rodapé" é também o destino do "Menu"
 * sem JavaScript (IM07-48). Crédito profissional conforme IM07-99. Marca = logo secundária inversa (IM07-60) a 64 px, sem link, em bloco
 * próprio: o gap-10 até o texto cobre a área de proteção (altura do símbolo ÷ φ ≈ 39 px).
 */
export function SiteFooter() {
  return (
    <footer>
      <Section surface="inverse">
        <Container>
          <div className="prime-footer flex flex-col gap-8 lg:flex-row lg:justify-between">
            <div className="flex flex-col gap-10">
              <Image
                src="/brand/studio-arch-secundaria-inverso.svg"
                alt={office.name}
                width={242}
                height={64}
                className="h-16 w-auto"
              />
              <div className="flex flex-col gap-2">
                <p>Projeto conceitual de arquitetura.</p>
                {!office.author.startsWith("[") && (
                  <p className="text-body-sm">
                    Design e desenvolvimento front-end por {office.author}.
                  </p>
                )}
                <div className="flex flex-wrap gap-x-6">
                  <Link href={office.contact} appearance="standalone">
                    <span className="underline">LinkedIn</span>
                  </Link>
                  {office.creditUrl && (
                    <Link href={office.creditUrl} appearance="standalone">
                      <span className="underline">GitHub</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
            <nav aria-label="Rodapé" id={FOOTER_NAV_ID}>
              <ul className="flex flex-col gap-2">
                {MAIN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} appearance="standalone">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacidade" appearance="standalone">
                    <span className="underline">Política de privacidade</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </Container>
      </Section>
    </footer>
  );
}
