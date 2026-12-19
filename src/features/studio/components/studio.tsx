import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";
import { Illustration } from "@/components/shared/illustration";

export function Studio() {
  return (
    <Section id="estudio" aria-labelledby="estudio-titulo">
      <Container>
        <Grid>
          <div className="col-span-full self-center md:col-span-4 lg:col-span-5">
            <h2 id="estudio-titulo" className="font-display text-heading-xl">
              Estúdio
            </h2>
            {office.studio.map((text) => (
              <p key={text} className="mt-6 text-body-lg">
                {text}
              </p>
            ))}
          </div>
          <Illustration image={office.model} />
        </Grid>
      </Container>
    </Section>
  );
}
