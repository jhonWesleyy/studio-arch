// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { REDUCED_MOTION_QUERY } from "./reduced-motion";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

// Pendência do 07.1: o hook montado no cliente, com mudança da preferência durante a visita (O-2).

type Listener = (event: { matches: boolean }) => void;

function stubMatchMedia(initial: boolean) {
  const listeners = new Set<Listener>();
  const mediaQueryList = {
    matches: initial,
    media: REDUCED_MOTION_QUERY,
    addEventListener: (_: "change", listener: Listener) => listeners.add(listener),
    removeEventListener: (_: "change", listener: Listener) => listeners.delete(listener),
  };
  const matchMedia = vi.fn(() => mediaQueryList);
  vi.stubGlobal("matchMedia", matchMedia);
  return {
    matchMedia,
    listeners,
    change(matches: boolean) {
      mediaQueryList.matches = matches;
      for (const listener of listeners) listener({ matches });
    },
  };
}

function Probe() {
  return <output>{usePrefersReducedMotion() ? "reduzido" : "normal"}</output>;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("usePrefersReducedMotion no cliente (D15; IM07-29; O-2)", () => {
  it("lê a preferência atual e reage à mudança durante a visita", () => {
    const media = stubMatchMedia(false);
    render(<Probe />);
    expect(media.matchMedia).toHaveBeenCalledWith(REDUCED_MOTION_QUERY);
    expect(screen.getByRole("status").textContent).toBe("normal");

    act(() => media.change(true));
    expect(screen.getByRole("status").textContent).toBe("reduzido");

    act(() => media.change(false));
    expect(screen.getByRole("status").textContent).toBe("normal");
  });

  it("cancela a inscrição ao desmontar", () => {
    const media = stubMatchMedia(true);
    const { unmount } = render(<Probe />);
    expect(screen.getByRole("status").textContent).toBe("reduzido");
    expect(media.listeners.size).toBe(1);
    unmount();
    expect(media.listeners.size).toBe(0);
  });

  it("hidrata com o valor do servidor (reduzido) e passa ao valor do cliente", async () => {
    const media = stubMatchMedia(false);
    const html = renderToString(<Probe />);
    expect(html).toBe("<output>reduzido</output>");

    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.append(host);
    const root = await act(async () => hydrateRoot(host, <Probe />));
    expect(host.textContent).toBe("normal");

    act(() => media.change(true));
    expect(host.textContent).toBe("reduzido");

    act(() => root.unmount());
    host.remove();
    expect(media.listeners.size).toBe(0);
  });
});
