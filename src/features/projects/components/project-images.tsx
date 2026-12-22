import { Grid } from "@/components/layout/grid";
import {
  ArchitecturalImage,
  type ImageComposition,
} from "@/components/primitives/architectural-image";
import type { EditorialImage } from "@/types/content";
import { Reveal } from "@/motion/scroll-trigger/reveal";
import { ProjectCoverTransition } from "../motion/project-cover-transition";

// As meias larguras formam pares. A abertura e as imagens deslocadas ocupam uma linha.
const spans: Record<Extract<ImageComposition, "full" | "half" | "twoThirds">, string> = {
  full: "col-span-full",
  twoThirds: "col-span-full lg:col-span-8 lg:col-start-3",
  half: "col-span-full md:col-span-4 lg:col-span-6",
};

function ProjectFigure({
  image,
  composition,
  cover = false,
  coverSlug,
}: {
  image: EditorialImage;
  composition: keyof typeof spans;
  cover?: boolean;
  coverSlug?: string | undefined;
}) {
  const caption = "src" in image && !image.decorative && image.text.caption;
  const credit = "src" in image && image.text.credit;
  const provisional = "src" in image && image.provisorio;
  const picture = (
    <ArchitecturalImage
      image={image}
      composition={composition}
      {...(cover ? { preload: true, fetchPriority: "high" } : {})}
    />
  );
  const contents = (
    <>
      {coverSlug && "src" in image ? (
        <ProjectCoverTransition slug={coverSlug}>{picture}</ProjectCoverTransition>
      ) : (
        picture
      )}
      {(caption || credit || provisional) && (
        <figcaption className="mt-2 text-body-sm text-text-secondary">
          {provisional && <p>[CONTEÚDO: publicação da imagem pendente]</p>}
          {caption && <p>{caption}</p>}
          {credit && <p>{credit}</p>}
        </figcaption>
      )}
    </>
  );
  return cover ? (
    <figure className={spans[composition]}>{contents}</figure>
  ) : (
    <Reveal as="figure" className={spans[composition]}>
      {contents}
    </Reveal>
  );
}

export function ProjectCover({ image, slug }: { image: EditorialImage; slug?: string }) {
  return (
    <div className="mt-8">
      <ProjectFigure image={image} composition="full" cover coverSlug={slug} />
    </div>
  );
}

export function ProjectGallery({ images }: { images: readonly EditorialImage[] }) {
  return (
    <div className="mt-10 prime-detail-gallery">
      <Grid>
        {images.map((image, index) => (
          <ProjectFigure
            key={"src" in image ? image.src : image.text.marker}
            image={image}
            composition={
              index === images.length - 1 && index % 3 === 1
                ? "full"
                : index % 3 === 0
                  ? "twoThirds"
                  : "half"
            }
          />
        ))}
      </Grid>
    </div>
  );
}
