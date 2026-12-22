import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getPrefersReducedMotion } from "@/lib/accessibility/reduced-motion";
import {
  readBreakpointQuery,
  readDurationMs,
  readEase,
  readToken,
} from "@/lib/design-tokens/read-token";
import type { DurationToken } from "@/lib/design-tokens/tokens";

/** IN-01 permite progresso contínuo apenas para a cena, sem prender a rolagem. */
export function observeSceneProgress(area: HTMLElement, onProgress: (progress: number) => void) {
  gsap.registerPlugin(ScrollTrigger);
  const current = { progress: 0 };
  const animation = gsap.to(current, {
    progress: 1,
    duration: 1,
    ease: "none",
    paused: true,
    onUpdate: () => onProgress(current.progress),
  });
  const trigger = ScrollTrigger.create({
    trigger: area,
    start: "top bottom",
    end: "bottom 33.333%",
    scrub: readDurationMs("motion.duration.fast") / 1000,
    animation,
  });
  return {
    current: () => trigger.progress,
    dispose: () => {
      trigger.kill();
      animation.kill();
    },
  };
}

export function armReveal(
  scope: HTMLElement,
  groups: HTMLElement[][],
  duration: DurationToken,
  stagger: boolean,
  togetherOnSmall: boolean,
  markSeen: () => void,
): () => void {
  if (getPrefersReducedMotion()) return () => {};

  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const large = window.matchMedia(`${readBreakpointQuery("breakpoint.lg")} and (pointer: fine)`);
  const seconds = readDurationMs(duration) / 1000;
  const interval = stagger ? readDurationMs("motion.duration.instant") / 1000 : 0;
  const distance = readToken("motion.distance.subtle");
  const ease = CustomEase.create("", readEase("motion.ease.enter").join(","));
  const context = gsap.context(() => {});
  const targets = groups.flat();

  function cleanUp() {
    context.revert();
    scope.removeEventListener("focusin", finish);
    large.removeEventListener("change", finish);
  }

  function finish() {
    markSeen();
    cleanUp();
  }

  try {
    context.add(() => {
      gsap.set(targets, { opacity: 0, ...(large.matches ? { y: distance } : {}) });
      const timeline = gsap.timeline({ paused: true, onComplete: finish });
      groups.forEach((group, index) => {
        const start = large.matches || !togetherOnSmall ? index * interval : 0;
        timeline.set(
          group,
          { willChange: large.matches ? "opacity, transform" : "opacity" },
          start,
        );
        const covers = large.matches
          ? group.filter((target) => target.classList.contains("prime-project-image"))
          : [];
        if (covers.length) {
          timeline.fromTo(
            covers,
            { clipPath: "inset(4% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: seconds, ease },
            start,
          );
        }
        timeline.to(
          group,
          {
            opacity: 1,
            ...(large.matches ? { y: 0 } : {}),
            duration: seconds,
            ease,
          },
          start,
        );
      });

      ScrollTrigger.create({
        trigger: scope,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => {
          markSeen();
          timeline.play();
        },
        onLeave: finish,
        onLeaveBack: finish,
      });
    });
    scope.addEventListener("focusin", finish);
    large.addEventListener("change", finish);
  } catch (error) {
    cleanUp();
    throw error;
  }

  return cleanUp;
}
