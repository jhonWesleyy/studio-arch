"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/components/primitives/link";
import { readBreakpointQuery } from "@/lib/design-tokens/read-token";
import { usePrefersReducedMotion } from "@/lib/accessibility/use-prefers-reduced-motion";
import { projectCoverTransitionType } from "./project-cover-transition";

export function ProjectCardLink({
  slug,
  title,
  children,
}: {
  slug: string;
  title: string;
  children: ReactNode;
}) {
  const coverRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [large, setLarge] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const image = coverRef.current?.querySelector("img");
    if (image?.complete && image.naturalWidth > 0) setLoaded(true);

    const query = window.matchMedia(`${readBreakpointQuery("breakpoint.lg")} and (pointer: fine)`);
    const sync = () => setLarge(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <div className="relative prime-project-link">
      <div
        className="prime-project-image"
        ref={coverRef}
        data-reveal-item="cover"
        onLoadCapture={() => setLoaded(true)}
        onErrorCapture={() => setLoaded(false)}
      >
        {children}
      </div>
      <h3 className="prime-project-title font-display text-balance">
        <Link
          appearance="standalone"
          id={`projeto-${slug}`}
          href={`/projetos/${slug}`}
          {...(large && !reduced && loaded
            ? { transitionTypes: [projectCoverTransitionType] }
            : {})}
        >
          {/* A área clicável permanece fora da transformação do texto. */}
          <span aria-hidden="true" className="absolute inset-0" />
          <span data-reveal-item="details">{title}</span>
          <span aria-hidden="true" className="prime-arrow" />
        </Link>
      </h3>
    </div>
  );
}
