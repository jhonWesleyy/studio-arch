import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  REDUCED_MOTION_QUERY,
  getPrefersReducedMotion,
  subscribeReducedMotion,
} from "./reduced-motion";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

type Listener = (event: { matches: boolean }) => void;

/** matchMedia simulado, sem DOM: permite trocar a preferência durante a "visita". */
function stubMatchMedia(initial: boolean) {
  const listeners = new Set<Listener>();
  const mediaQueryList = {
    matches: initial,
    addEventListener: (_: "change", listener: Listener) => listeners.add(listener),
    removeEventListener: (_: "change", listener: Listener) => listeners.delete(listener),
  };
  const matchMedia = vi.fn(() => mediaQueryList);
  vi.stubGlobal("window", { matchMedia });
  return {
    matchMedia,
    listeners,
    change(matches: boolean) {
      mediaQueryList.matches = matches;
      for (const listener of listeners) listener({ matches });
    },
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("reduced motion: detecção (D15; O-2)", () => {
  it("usa a media query do CSS", () => {
    const media = stubMatchMedia(false);
    getPrefersReducedMotion();
    expect(media.matchMedia).toHaveBeenCalledWith(REDUCED_MOTION_QUERY);
    expect(REDUCED_MOTION_QUERY).toBe("(prefers-reduced-motion: reduce)");
  });

  it("lê a preferência atual", () => {
    stubMatchMedia(true);
    expect(getPrefersReducedMotion()).toBe(true);
    stubMatchMedia(false);
    expect(getPrefersReducedMotion()).toBe(false);
  });

  it("sem matchMedia (servidor) assume reduced motion", () => {
    expect(getPrefersReducedMotion()).toBe(true);
    expect(() => subscribeReducedMotion(() => {})()).not.toThrow();
  });

  it("avisa quando a preferência muda durante a visita e para ao cancelar", () => {
    const media = stubMatchMedia(false);
    const seen: boolean[] = [];
    const unsubscribe = subscribeReducedMotion((reduced) => seen.push(reduced));

    media.change(true);
    expect(seen).toEqual([true]);
    expect(getPrefersReducedMotion()).toBe(true);

    media.change(false);
    expect(seen).toEqual([true, false]);

    unsubscribe();
    expect(media.listeners.size).toBe(0);
    media.change(true);
    expect(seen).toEqual([true, false]);
  });
});

describe("usePrefersReducedMotion", () => {
  // Ambiente Node: só o valor do servidor. O hook montado no cliente, com mudança da preferência,
  // está em use-prefers-reduced-motion.test.tsx (jsdom, 07.2).
  it("no servidor devolve true", () => {
    const Probe = () => createElement("output", null, String(usePrefersReducedMotion()));
    expect(renderToString(createElement(Probe))).toBe("<output>true</output>");
  });
});
