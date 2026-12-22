"use client";

// Exceção ao Server First (IM07-46, item e): showModal(), aria-expanded, o fechamento ao escolher
// um link e ao cruzar breakpoint.md dependem de script.

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { Button } from "@/components/primitives/button";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { readBreakpointQuery } from "@/lib/design-tokens/read-token";
import { FOOTER_NAV_ID, type NavItem } from "./navigation";

export type MobileMenuProps = {
  items: readonly NavItem[];
  /** Contato profissional abaixo dos links (IM07-95). */
  contact: string;
};

const DIALOG_ID = "menu-principal";

// "Estamos no cliente, já hidratados?" sem efeito nem setState (IM07-48): useSyncExternalStore
// usa o valor do servidor (false) no servidor e durante a hidratação, e o do cliente (true) logo
// depois, numa renderização à parte, sem divergência de hidratação. Nada a assinar: o valor não
// muda durante a visita.
const subscribeToNothing = () => () => {};
const isClient = () => true;
const isServer = () => false;

/**
 * Menu de telas pequenas (UX §7.2; UX04-06; IM07-48), abaixo de breakpoint.md.
 *
 * Melhoria progressiva: a primeira renderização (servidor e hidratação) é um Link "Menu" para a
 * navegação do rodapé, que funciona sem JavaScript. Só depois da hidratação ele vira o Button que
 * abre o <dialog>; trocar na primeira renderização causaria erro de hidratação (IM07-48).
 *
 * <dialog> modal: fundo inerte, Esc e devolução do foco ao "Menu" são do navegador. Limitação
 * aceita: o Tab dentro do modal inclui a interface do navegador no ciclo.
 */
export function MobileMenu({ items, contact }: MobileMenuProps) {
  const enhanced = useSyncExternalStore(subscribeToNothing, isClient, isServer);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Ao cruzar para breakpoint.md ou mais, o menu deixa de existir: fecha se estiver aberto.
  useEffect(() => {
    if (!enhanced) return;
    const query = window.matchMedia(readBreakpointQuery("breakpoint.md"));
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [enhanced]);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (dialog === null) return;
    dialog.showModal();
    setOpen(true);
    // Foco no primeiro link, não no "Fechar" que vem antes na ordem (UX §7.2).
    dialog.querySelector<HTMLAnchorElement>("nav a")?.focus();
  };

  const closeMenu = () => dialogRef.current?.close();

  // Ao escolher um link, o menu fecha; o foco no heading de destino é do AnchorFocus (IM07-51).
  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest("a") !== null) closeMenu();
  };

  if (!enhanced) {
    return (
      <div className="md:hidden">
        <Link href={`#${FOOTER_NAV_ID}`} appearance="standalone">
          Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="quiet"
        aria-expanded={open}
        aria-controls={DIALOG_ID}
        onClick={openMenu}
      >
        Menu
      </Button>
      <dialog
        ref={dialogRef}
        id={DIALOG_ID}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={onDialogClick}
        className={[
          "m-0 h-full max-h-none w-full max-w-none border-none p-0",
          // Trava da rolagem: o próprio diálogo é o contêiner de rolagem e não repassa a rolagem
          // à página (overscroll-contain). A barra da página não some: sem deslocamento lateral.
          "overflow-y-auto overscroll-contain",
          "bg-surface-canvas text-text-primary",
        ].join(" ")}
      >
        <Container>
          <div className="flex h-20 items-center justify-end">
            <Button type="button" variant="quiet" onClick={closeMenu}>
              Fechar
            </Button>
          </div>
          <nav aria-label="Principal">
            <ul className="prime-mobile-nav flex flex-col gap-4 py-8">
              {items.map((item) => (
                <li key={item.href} className="font-display text-display-lg">
                  <Link href={item.href} appearance="standalone">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {!contact.startsWith("[") && (
            <p className="text-body-md text-text-secondary">{contact}</p>
          )}
        </Container>
      </dialog>
    </div>
  );
}
