"use client";

// Exceção ao Server First (IM07-46, item a): o Next exige que error.tsx seja Client Component
// (recebe a função reset). Falha inesperada (D13): o layout continua; o conteúdo vira esta página.

import { Button } from "@/components/primitives/button";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <Section>
      {/* Página de erro nunca indexável (IM07-55); o React 19 leva a meta para o <head>. */}
      <meta name="robots" content="noindex" />
      <title>Algo deu errado</title>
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
  );
}
