import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { pageMetadata, titleWithSiteName } from "@/lib/seo/metadata";

// Política de privacidade (UX §4; UX04-02). Texto real e revisado é o C-09; até lá, marcador.

export const metadata: Metadata = pageMetadata({
  title: titleWithSiteName("Política de privacidade", office.name),
  description: "[CONTEÚDO: descrição curta da política de privacidade]",
  path: "/privacidade",
  siteName: office.name,
  ...(office.sharingImage && { image: office.sharingImage }),
});

export default function PrivacyPage() {
  return (
    <Section>
      <Container width="reading">
        <h1 className="font-display text-display-lg">Política de privacidade</h1>
        <p className="mt-6">[CONTEÚDO: política de privacidade revisada (C-09)]</p>
      </Container>
    </Section>
  );
}
