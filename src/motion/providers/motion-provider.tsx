"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getPrefersReducedMotion } from "@/lib/accessibility/reduced-motion";
import { usePrefersReducedMotion } from "@/lib/accessibility/use-prefers-reduced-motion";

import { MotionContext, type MotionRuntime } from "../motion-context";
let runtimePromise: Promise<MotionRuntime> | undefined;

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const [runtime, setRuntime] = useState<MotionRuntime | null>(null);

  useEffect(() => {
    if (reduced || runtime !== null) return;

    let cancelled = false;
    let cancelIdle: (() => void) | undefined;

    function scheduleLoad() {
      const load = () => {
        if (cancelled || getPrefersReducedMotion()) return;
        runtimePromise ??= import("../gsap/reveal-runtime");
        void runtimePromise.then(
          (loaded) => {
            if (!cancelled && !getPrefersReducedMotion()) setRuntime(loaded);
          },
          () => {
            // Sem a camada opcional, o HTML continua no estado final.
          },
        );
      };
      // Tipos DOM podem declarar a API mesmo em navegadores que não a implementam.
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(load);
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(load);
        cancelIdle = () => window.clearTimeout(id);
      }
    }

    if (document.readyState === "complete") scheduleLoad();
    else window.addEventListener("load", scheduleLoad, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleLoad);
      cancelIdle?.();
    };
  }, [reduced, runtime]);

  return (
    <MotionContext.Provider value={reduced ? null : runtime}>{children}</MotionContext.Provider>
  );
}
