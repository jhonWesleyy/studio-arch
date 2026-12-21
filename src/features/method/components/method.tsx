import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { Grid } from "@/components/layout/grid";
import { Reveal } from "@/motion/scroll-trigger/reveal";
import { MethodSceneColumn } from "./method-scene-column";

const headingId = "metodo-titulo";

export function Method() {
  return (
    <Section surface="subtle" spacing="compact" id="metodo" aria-labelledby={headingId}>
      <Container>
        <h2 id={headingId} tabIndex={-1} className="font-display text-heading-xl">
          Método
        </h2>
        <div className="mt-8 md:mt-12">
          <Grid>
            <Reveal
              as="ol"
              role="list"
              duration="motion.duration.normal"
              sequence="stagger"
              className="col-span-full flex flex-col gap-10 md:gap-12 lg:col-span-7"
            >
              {office.steps.map(({ title, description }, index) => (
                <li key={title} data-reveal-item="">
                  <Grid>
                    <h3 className="col-span-full flex items-baseline gap-2 font-display text-heading-md md:col-span-4 lg:col-span-full">
                      <span aria-hidden="true" className="whitespace-nowrap text-text-secondary">
                        {String(index + 1).padStart(2, "0")} —
                      </span>
                      <span>{title}</span>
                    </h3>
                    <p className="col-span-full text-pretty text-body-md md:col-span-4 md:text-body-lg lg:col-span-full">
                      {description}
                    </p>
                  </Grid>
                </li>
              ))}
            </Reveal>
            <MethodSceneColumn
              steps={office.steps.length}
              headingId={headingId}
              poster={
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/images/metodo/volume-360.webp 360w, /images/metodo/volume-640.webp 640w"
                    sizes="(min-width: 64rem) 40vw, 90vw"
                  />
                  <Image
                    unoptimized
                    src="/images/metodo/volume-640.jpg"
                    alt=""
                    width={640}
                    height={800}
                    loading="lazy"
                    className="h-full w-full"
                  />
                </picture>
              }
            />
          </Grid>
        </div>
      </Container>
    </Section>
  );
}
