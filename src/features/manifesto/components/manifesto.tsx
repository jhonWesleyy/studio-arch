import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Reveal } from "@/motion/scroll-trigger/reveal";

export function Manifesto() {
  return (
    <Section surface="inverse" spacing="compact" aria-labelledby="manifesto-titulo">
      <Container>
        <Reveal as="div" className="prime-manifesto">
          <h2 id="manifesto-titulo" className="prime-section-label text-body-sm">
            Manifesto
          </h2>
          {office.manifesto.map((text) => (
            <p key={text} className="prime-manifesto-text font-display text-pretty">
              {text}
            </p>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
