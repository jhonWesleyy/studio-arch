import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";
import { Illustration } from "@/components/shared/illustration";
import "./hero-motion.css";

export function Hero() {
  return (
    <Section spacing="opening">
      <Container>
        <Grid>
          <div className="col-span-full self-center md:col-span-4 lg:col-span-5">
            <h1 className="font-display text-display-lg">
              {office.name}
              <span className="sr-only"> — </span>
              <span className="mt-3 block text-heading-md md:mt-4">{office.descriptor}</span>
            </h1>
            <p data-hero-enter="positioning" className="mt-4 text-body-lg text-balance md:mt-6">
              {office.positioning}
            </p>
            <div data-hero-enter="link" className="mt-3 md:mt-6">
              <Link href="#projetos" appearance="standalone">
                <span className="underline hover-fine:decoration-emphasis">Ver projetos</span>
              </Link>
            </div>
          </div>
          <Illustration image={office.hero} hero />
        </Grid>
      </Container>
    </Section>
  );
}
