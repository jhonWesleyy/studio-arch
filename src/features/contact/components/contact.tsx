import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";

export function Contact() {
  return (
    <Section spacing="compact" surface="subtle" id="contato" aria-labelledby="contato-titulo">
      <Container>
        <Grid>
          <h2
            id="contato-titulo"
            className="col-span-full font-display text-heading-xl md:col-span-4 lg:col-span-6"
          >
            Contato
          </h2>
          <div className="col-span-full md:col-span-4 lg:col-span-6">
            <p className="text-pretty text-body-md md:text-body-lg">{office.contactInvitation}</p>
            <p className="mt-6">{office.contact}</p>
            <p className="mt-4 text-pretty">{office.demonstration}</p>
            <Link href="/privacidade" appearance="standalone">
              Política de privacidade
            </Link>
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
