"use client";

// Exceção ao Server First (IM07-46, item b): o Next exige Client Component. Substitui o layout raiz
// quando ele falha, por isso tem <html> e <body> próprios e importa o CSS e as fontes.

import { Button } from "@/components/primitives/button";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { fontVariables } from "@/styles/tokens/fonts";
import "./globals.css";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <head>
        {/* Substitui o layout raiz: sem a Metadata API, título e noindex vêm daqui (IM07-55). */}
        <meta name="robots" content="noindex" />
        <title>Algo deu errado</title>
      </head>
      <body>
        <main id="conteudo" tabIndex={-1}>
          <Section>
            <Container width="reading">
              <h1 className="font-display text-display-lg">Algo deu errado</h1>
              <p className="mt-6">[CONTEÚDO: mensagem da página de erro]</p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Button type="button" variant="secondary" onClick={reset}>
                  Tentar novamente
                </Button>
                <Link href="/" appearance="standalone">
                  Ir para a página principal
                </Link>
              </div>
            </Container>
          </Section>
        </main>
      </body>
    </html>
  );
}
