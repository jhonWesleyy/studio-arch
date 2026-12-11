// Detecção da preferência de reduced motion (D15; IM07-29). Consumida por motion/ e three/.
// A mesma media query é usada em src/styles/tokens/semantic.css; tokens.test.ts confere.

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getMediaQueryList(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY);
}

/**
 * Preferência atual. Sem `matchMedia` (servidor ou navegador sem suporte) devolve `true`:
 * nenhum movimento é armado enquanto a preferência não é conhecida.
 */
export function getPrefersReducedMotion(): boolean {
  return getMediaQueryList()?.matches ?? true;
}

/**
 * Avisa a cada mudança da preferência durante a visita (O-2). Devolve a função que cancela.
 */
export function subscribeReducedMotion(onChange: (reduced: boolean) => void): () => void {
  const mediaQueryList = getMediaQueryList();
  if (mediaQueryList === null) {
    return () => {};
  }
  const listener = (event: MediaQueryListEvent) => {
    onChange(event.matches);
  };
  mediaQueryList.addEventListener("change", listener);
  return () => {
    mediaQueryList.removeEventListener("change", listener);
  };
}
