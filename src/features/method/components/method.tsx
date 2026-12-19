import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";

export function Method() {
  return (
    <Section surface="subtle" spacing="compact" id="metodo" aria-labelledby="metodo-titulo">
      <Container>
        <h2 id="metodo-titulo" className="font-display text-heading-xl">
          Método
        </h2>
        <ol role="list" className="mt-8 flex flex-col gap-10 md:mt-12 md:gap-12">
          {office.steps.map(({ title, description }, index) => (
            <li key={title}>
              <Grid>
                <h3 className="col-span-full flex items-baseline gap-2 font-display text-heading-md md:col-span-4">
                  <span aria-hidden="true" className="whitespace-nowrap text-text-secondary">
                    {String(index + 1).padStart(2, "0")} —
                  </span>
                  <span>{title}</span>
                </h3>
                <p className="col-span-full text-pretty text-body-md md:col-span-4 md:text-body-lg lg:col-span-6">
                  {description}
                </p>
              </Grid>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
