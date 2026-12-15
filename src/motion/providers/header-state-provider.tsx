"use client";

// Exceção ao Server First (IM07-46, item c): o estado depende do IntersectionObserver, que só existe
// no navegador, e chega ao cabeçalho por contexto (MO05-03).

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/** Estados do cabeçalho na rolagem (motion-architecture.md §5; MO05-02). */
export type HeaderState = "topo" | "discreto";

// "topo" é também o estado do servidor e o permanente sem JavaScript (§5, "Sem JavaScript").
const HeaderStateContext = createContext<HeaderState>("topo");

export type HeaderStateProviderProps = {
  children: ReactNode;
};

/**
 * Provider público de motion/, montado por app/ (D17; IM07-50). Uma sentinela no topo do documento
 * é observada por IntersectionObserver: o navegador avisa quando ela sai ou volta à tela, sem
 * cálculo a cada quadro nem listener de rolagem (P-2). Sem GSAP. A transição visual é CSS, com a
 * duração do token, que vai a 0 ms sob reduced motion (IM07-29).
 */
export function HeaderStateProvider({ children }: HeaderStateProviderProps) {
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<HeaderState>("topo");

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (sentinel === null || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry !== undefined) setState(entry.isIntersecting ? "topo" : "discreto");
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <HeaderStateContext value={state}>
      <span
        ref={sentinelRef}
        aria-hidden="true"
        data-header-sentinel=""
        className="pointer-events-none absolute inset-x-0 top-0 h-1"
      />
      {children}
    </HeaderStateContext>
  );
}

/** Estado atual do cabeçalho; fora do provider, "topo". */
export function useHeaderState(): HeaderState {
  return useContext(HeaderStateContext);
}
