"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import type { DurationToken } from "@/lib/design-tokens/tokens";
import { MotionContext } from "../motion-context";

type RevealProps = {
  as: "div" | "article" | "figure" | "ol";
  className?: string;
  role?: "list";
  duration?: DurationToken;
  sequence?: "stagger" | "stagger-on-large";
  children: ReactNode;
};

/** Mantém a marcação de servidor legível até a camada de motion estar pronta. */
export function Reveal({
  as: Tag,
  className,
  role,
  duration = "motion.duration.slow",
  sequence,
  children,
}: RevealProps) {
  const scopeRef = useRef<HTMLElement>(null);
  const seen = useRef(false);
  const runtime = useContext(MotionContext);

  useEffect(() => {
    const scope = scopeRef.current;
    if (scope === null || seen.current) return;

    function markSeen() {
      seen.current = true;
    }

    if (scope.getBoundingClientRect().top <= window.innerHeight || scope.matches(":focus-within")) {
      markSeen();
      return;
    }

    if (runtime === null) {
      if (typeof IntersectionObserver !== "function") return;
      const record = (entries: IntersectionObserverEntry[]) => {
        if (entries.some((entry) => entry.isIntersecting)) markSeen();
      };
      const observer = new IntersectionObserver(record);
      observer.observe(scope);
      scope.addEventListener("focusin", markSeen);
      return () => {
        record(observer.takeRecords());
        observer.disconnect();
        scope.removeEventListener("focusin", markSeen);
      };
    }

    const groups = new Map<string | HTMLElement, HTMLElement[]>();
    const items = sequence ? scope.querySelectorAll<HTMLElement>("[data-reveal-item]") : [scope];
    for (const item of items) {
      const key = item.dataset.revealItem || item;
      const group = groups.get(key);
      if (group) group.push(item);
      else groups.set(key, [item]);
    }
    if (!groups.size) return;
    try {
      return runtime.armReveal(
        scope,
        [...groups.values()],
        duration,
        !!sequence,
        sequence === "stagger-on-large",
        markSeen,
      );
    } catch {
      // O conteúdo permanece disponível se o runtime ou o CSS falhar.
      markSeen();
    }
  }, [duration, runtime, sequence]);

  return (
    <Tag
      className={className}
      ref={(element: HTMLElement | null) => {
        scopeRef.current = element;
      }}
      role={role}
    >
      {children}
    </Tag>
  );
}
