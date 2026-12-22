import Image from "next/image";
import type { EditorialImage } from "@/types/content";

// O navegador avalia sizes antes do CSS. Espelha o Container e o Grid do Design System
// (conteúdo máximo, duas margens e intervalo). O teste de navegador compara com a grade real.
const content = "min(100vw, 90rem) - 2 * clamp(1.25rem, 5vw, 5rem)";
const gap = "clamp(1rem, 2vw, 2rem)";
const full = `calc(${content})`;
const half = `(min-width: 48rem) calc((${content} - ${gap}) / 2), ${full}`;
const wide = `(min-width: 64rem) calc((2 * (${content}) - ${gap}) / 3)`;
const sizes = {
  full,
  panorama: "100vw",
  sevenColumns: `(min-width: 64rem) calc((7 * (${content}) - 5 * ${gap}) / 12), ${half}`,
  fiveColumns: `(min-width: 64rem) calc((5 * (${content}) - 7 * ${gap}) / 12), ${half}`,
  hero: `(min-width: 64rem) calc((7 * (${content}) - 5 * ${gap}) / 12), ${half}`,
  half,
  twoThirds: `${wide}, ${full}`,
  halfToTwoThirds: `${wide}, ${half}`,
};

export type ImageComposition = keyof typeof sizes;

type ArchitecturalImageProps = {
  image: EditorialImage;
  composition: ImageComposition;
  preload?: boolean;
  fetchPriority?: "high";
};

export function ArchitecturalImage({
  image,
  composition,
  preload = false,
  fetchPriority,
}: ArchitecturalImageProps) {
  // A proporção vem do conteúdo e independe da resposta da rede, inclusive sem JavaScript.
  const aspectRatio = `${image.width} / ${image.height}`;
  if (!("src" in image)) {
    return (
      <div
        className="flex items-center justify-center bg-surface-subtle p-4 text-center text-body-sm text-text-secondary"
        style={{ aspectRatio }}
      >
        {image.text.marker}
      </div>
    );
  }

  return (
    <div className="bg-surface-subtle" style={{ aspectRatio }}>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.text.alt}
        sizes={sizes[composition]}
        className="h-full w-full"
        {...(preload ? { preload: true, fetchPriority } : { loading: "lazy" })}
      />
    </div>
  );
}
