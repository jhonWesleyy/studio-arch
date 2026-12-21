import { ViewTransition, type ReactNode } from "react";
import "./project-cover-transition.css";

export const projectCoverTransitionType = "project-cover";

export function ProjectCoverTransition({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition
      name={`project-cover-${slug}`}
      default="none"
      share={{ [projectCoverTransitionType]: "project-cover", default: "none" }}
    >
      {children}
    </ViewTransition>
  );
}

export function ProjectHeading({ title }: { title: string }) {
  return (
    <ViewTransition
      default="none"
      enter={{ [projectCoverTransitionType]: "project-heading", default: "none" }}
    >
      <h1 className="font-display text-heading-xl md:text-display-lg">{title}</h1>
    </ViewTransition>
  );
}
