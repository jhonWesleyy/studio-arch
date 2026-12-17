import type { ContentImage, EditorialImage } from "@/types/content";

// IM07-80: só conteúdo informativo aprovado pode representar a obra fora da página.
export function isShareableImage(
  image?: EditorialImage,
): image is ContentImage & { decorative: false } {
  return (
    image !== undefined &&
    !image.provisorio &&
    !image.decorative &&
    image.text.alt.trim() !== "" &&
    Number.isSafeInteger(image.width) &&
    image.width > 0 &&
    Number.isSafeInteger(image.height) &&
    image.height > 0
  );
}
