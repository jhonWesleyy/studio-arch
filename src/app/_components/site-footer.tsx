import Image from "next/image";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { FOOTER_NAV_ID, MAIN_NAV } from "./navigation";

/**
 * Rodapé (UX §7.3; UX04-07, UX04-11; IM07-47): landmark contentinfo em superfície inversa. O
 * Section sem nome não cria landmark próprio. A navegação "Rodapé" é também o destino do "Menu"
 * sem JavaScript (IM07-48). Conteúdo provisório marcado (IM07-02, IM07-52); o restante da §7.3
 * entra com o conteúdo real. Marca = logo secundária inversa (IM07-60) a 64 px, sem link, em bloco
 * próprio: o gap-10 até o texto cobre a área de proteção (altura do símbolo ÷ φ ≈ 39 px).
 */
export function SiteFooter() {
  return (
    <footer>
      <Section surface="inverse">
        <Container>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-10">
              <Image
                src="/brand/studio-arch-secundaria-inverso.svg"
                alt={office.name}
                width={242}
                height={64}
                className="h-16 w-auto"
              />
              <div className="flex flex-col gap-2">
                <p>[CONTEÚDO: frase curta institucional, opcional]</p>
                <p>{office.contact}</p>
                <p className="text-body-sm">
                  Projeto conceitual de arquitetura desenvolvido para fins de portfólio.
                </p>
              </div>
            </div>
            <nav aria-label="Rodapé" id={FOOTER_NAV_ID}>
              <ul className="flex flex-col gap-2 md:flex-row md:gap-8">
                {MAIN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} appearance="standalone">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacidade" appearance="standalone">
                    Política de privacidade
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
