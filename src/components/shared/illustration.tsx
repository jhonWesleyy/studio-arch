import { ArchitecturalImage } from "@/components/primitives/architectural-image";
import type { EditorialImage } from "@/types/content";

export function Illustration({ image, hero = false }: { image: EditorialImage; hero?: boolean }) {
  return (
    <figure
      className={
        hero
          ? "col-span-full self-center md:col-span-4 lg:col-span-7"
          : "col-span-full self-center md:col-span-4 lg:col-span-6"
      }
    >
      <ArchitecturalImage image={image} composition={hero ? "hero" : "half"} preload={hero} />
      <figcaption className="mt-2 text-body-sm text-text-secondary">
        Visualização conceitual gerada com IA.
        {"src" in image && image.provisorio && " [CONTEÚDO: publicação da imagem pendente]"}
        {"src" in image && image.text.credit && <p>{image.text.credit}</p>}
      </figcaption>
    </figure>
  );
}
