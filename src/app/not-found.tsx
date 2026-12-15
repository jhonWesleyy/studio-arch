import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

// Página 404 (UX §§4 e 11.1; D13): H1 com a mensagem e caminho de volta. Status 404 e noindex
// pelo Next (not-found.md, "Good to know").
export default function NotFound() {
  return (
    <Section>
      <Container width="reading">
        <h1 className="font-display text-display-lg">Página não encontrada</h1>
        <p className="mt-6">[CONTEÚDO: mensagem da página 404]</p>
        <p className="mt-8">
          <Link href="/" appearance="standalone">
            Ir para a página principal
          </Link>
        </p>
      </Container>
    </Section>
  );
}
