"use client";

// Exceção ao Server First (IM07-46, item f): mover o foco depende de script. Sem JavaScript vale o
// comportamento nativo da âncora (rolagem e ponto de partida da navegação sequencial).

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const HEADINGS = "h1, h2, h3, h4, h5, h6";

/**
 * Leva o foco ao heading da seção de destino quando a pessoa escolhe um link com âncora
 * (UX §§7.2 e 11.6; IM07-51). Só reage a cliques (delegação no documento): a volta pelo histórico
 * não move o foco. preventScroll: a rolagem continua com o navegador e o Next, já descontando o
 * cabeçalho (scroll-padding-top). Um destino que já é focável (main#conteudo) recebe o foco.
 */
export function AnchorFocus() {
  const pathname = usePathname();
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash.length < 2) return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (url.pathname === window.location.pathname) {
        requestAnimationFrame(() => focusDestination(id));
      } else {
        pending.current = id;
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Navegação para outra página: o destino existe depois que a nova página é montada.
  useEffect(() => {
    const id = pending.current;
    if (id === null) return;
    pending.current = null;
    requestAnimationFrame(() => focusDestination(id));
  }, [pathname]);

  return null;
}

function focusDestination(id: string) {
  const target = document.getElementById(id);
  if (target === null) return;
  const destination = target.hasAttribute("tabindex")
    ? target
    : (target.querySelector<HTMLElement>(HEADINGS) ?? target);
  if (!destination.matches("a[href], [tabindex]")) destination.setAttribute("tabindex", "-1");
  destination.focus({ preventScroll: true });
}
