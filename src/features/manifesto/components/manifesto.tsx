import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Reveal } from "@/motion/scroll-trigger/reveal";

export function Manifesto() {
  return (
    <Section surface="inverse" spacing="compact" aria-labelledby="manifesto-titulo">
      <Container>
        <Reveal as="div" className="mx-auto max-w-reading-max">
          <h2 id="manifesto-titulo" className="text-body-sm">
            Manifesto
          </h2>
          {office.manifesto.map((text) => (
            <p
              key={text}
              className="mt-8 text-pretty font-display text-heading-md last:text-balance sm:text-balance sm:text-heading-lg"
            >
              {text}
            </p>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
