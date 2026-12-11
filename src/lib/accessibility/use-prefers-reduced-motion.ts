import { useSyncExternalStore } from "react";

import { getPrefersReducedMotion, subscribeReducedMotion } from "./reduced-motion";

const subscribe = (onStoreChange: () => void) => subscribeReducedMotion(() => onStoreChange());

// No servidor e na hidratação vale `true`: nada de movimento até o cliente conhecer a preferência.
const getServerSnapshot = () => true;

/** Preferência de reduced motion para componentes cliente; reage a mudanças durante a visita. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getPrefersReducedMotion, getServerSnapshot);
}
