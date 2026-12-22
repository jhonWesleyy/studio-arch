"use client";

import {
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Button } from "@/components/primitives/button";
import {
  getPrefersReducedMotion,
  subscribeReducedMotion,
} from "@/lib/accessibility/reduced-motion";
import { readBreakpointQuery } from "@/lib/design-tokens/read-token";
import { MotionContext } from "@/motion/motion-context";
import { loadMethodScene, type MethodScene } from "@/three/canvas/method-scene";
import "./method-scene.css";

type Status = "initial" | "running" | "paused" | "lost";
type DataConnection = EventTarget & { saveData?: boolean };

// O módulo vive no documento durante a navegação interna (3D06-09). Recarregar restaura o padrão.
let status: Status = "initial";
const listeners = new Set<() => void>();
const getStatus = () => status;
const serverStatus = (): Status => "initial";

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function changeStatus(next: Status) {
  status = next;
  listeners.forEach((listener) => listener());
}

export function MethodSceneColumn({
  steps,
  headingId,
  poster,
}: {
  steps: number;
  headingId: string;
  poster: ReactNode;
}) {
  const runtime = useContext(MotionContext);
  const phase = useSyncExternalStore(subscribe, getStatus, serverStatus);
  const areaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resumeRef = useRef<(() => void) | null>(null);
  const [displayScene, setDisplayScene] = useState(false);

  useEffect(() => {
    const area = areaRef.current;
    const canvas = canvasRef.current;
    if (!area || !canvas || steps < 3 || getStatus() === "lost") return;

    const media = window.matchMedia(`${readBreakpointQuery("breakpoint.lg")} and (pointer: fine)`);
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const permitted = () =>
      media.matches && !getPrefersReducedMotion() && connection?.saveData !== true;
    const dialog = document.querySelector<HTMLDialogElement>("dialog#menu-principal");
    let scene: MethodScene | null = null;
    let disposed = false;
    let outstanding = false;
    let visible = false;
    let near = false;
    let presented = false;
    let progress = 0;
    let cancelIdle: (() => void) | undefined;

    function lose() {
      if (disposed || getStatus() === "lost") return;
      presented = false;
      scene?.dispose();
      scene = null;
      setDisplayScene(false);
      const hadFocus = document.activeElement?.id === `${headingId}-animation`;
      changeStatus("lost");
      if (hadFocus) {
        const heading = document.getElementById(headingId);
        heading?.scrollIntoView({ block: "start" });
        heading?.focus({ preventScroll: true });
      }
    }

    function draw() {
      if (
        scene &&
        presented &&
        visible &&
        getStatus() === "running" &&
        !document.hidden &&
        !dialog?.open
      ) {
        try {
          scene.draw(progress);
        } catch {
          lose();
        }
      }
    }

    const progressArea = area.closest<HTMLElement>(".prime-method-layout") ?? area;
    const scroll = runtime?.observeSceneProgress(progressArea, (value) => {
      progress = value;
      draw();
    });

    function present(userInitiated = false) {
      if (
        !scene ||
        presented ||
        !scroll ||
        !canvas ||
        !permitted() ||
        document.hidden ||
        dialog?.open ||
        getStatus() === "lost"
      )
        return;
      const rect = canvas.getBoundingClientRect();
      if (!userInitiated && rect.top < window.innerHeight && rect.bottom > 0) return;
      progress = scroll.current();
      try {
        scene.draw(progress);
      } catch {
        lose();
        return;
      }
      presented = true;
      setDisplayScene(true);
      changeStatus("running");
    }

    async function prepare(userInitiated = false) {
      if (
        disposed ||
        !canvas ||
        !scroll ||
        !permitted() ||
        document.hidden ||
        getStatus() === "lost"
      )
        return;
      if (scene) {
        present(userInitiated);
        return;
      }
      if (outstanding) return;
      outstanding = true;
      try {
        const loaded = await loadMethodScene(canvas, steps);
        if (disposed || getStatus() === "lost" || !permitted()) {
          loaded?.dispose();
          return;
        }
        if (!loaded) {
          lose();
          return;
        }
        scene = loaded;
        if (getStatus() !== "paused") present(userInitiated);
      } catch {
        lose();
      } finally {
        outstanding = false;
      }
    }

    function schedule() {
      if (
        !near ||
        !scroll ||
        !permitted() ||
        cancelIdle ||
        outstanding ||
        scene ||
        document.hidden ||
        getStatus() === "paused" ||
        getStatus() === "lost"
      )
        return;
      const load = () => {
        cancelIdle = undefined;
        if (near) void prepare();
      };
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(load);
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(load);
        cancelIdle = () => window.clearTimeout(id);
      }
    }

    function checkEligibility() {
      if (permitted()) schedule();
      else if (getStatus() !== "initial") lose();
    }

    function onVisibility() {
      schedule();
      if (getStatus() !== "paused") present();
      draw();
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      lose();
    }

    // A troca só acontece fora da tela. O observador também impede quadros fora do viewport.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) draw();
      else if (getStatus() !== "paused") present();
    });
    const proximity = new IntersectionObserver(
      ([entry]) => {
        near = entry?.isIntersecting ?? false;
        schedule();
      },
      { rootMargin: `${window.innerHeight}px 0px` },
    );
    const resize = new ResizeObserver(draw);
    const menu = new MutationObserver(onVisibility);

    checkEligibility();
    resumeRef.current = () => {
      if (!permitted()) {
        lose();
        return;
      }
      changeStatus("running");
      if (presented && scroll) {
        progress = scroll.current();
        draw();
      } else void prepare(true);
    };

    media.addEventListener("change", checkEligibility);
    const unsubscribe = subscribeReducedMotion(checkEligibility);
    connection?.addEventListener("change", checkEligibility);
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);
    intersection.observe(area);
    proximity.observe(area);
    resize.observe(area);
    if (dialog) menu.observe(dialog, { attributeFilter: ["open"] });

    return () => {
      disposed = true;
      cancelIdle?.();
      scroll?.dispose();
      intersection.disconnect();
      proximity.disconnect();
      resize.disconnect();
      menu.disconnect();
      media.removeEventListener("change", checkEligibility);
      unsubscribe();
      connection?.removeEventListener("change", checkEligibility);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      resumeRef.current = null;
      scene?.dispose();
    };
  }, [headingId, runtime, steps]);

  const hasControl = phase === "running" || phase === "paused";
  const show = phase === "running" && displayScene;

  return (
    <div className="prime-method-visual col-span-full lg:col-span-5">
      <div className="method-scene-controls">
        <div className="method-scene-reserve" aria-hidden="true" inert>
          <Button type="button" variant="quiet" tabIndex={-1}>
            Parar animação
          </Button>
          <Button type="button" variant="quiet" tabIndex={-1}>
            Retomar animação
          </Button>
        </div>
        {hasControl && (
          <Button
            type="button"
            variant="quiet"
            id={`${headingId}-animation`}
            onClick={() => {
              if (phase === "paused") resumeRef.current?.();
              else changeStatus("paused");
            }}
          >
            {phase === "paused" ? "Retomar animação" : "Parar animação"}
          </Button>
        )}
      </div>
      <div ref={areaRef} className="method-scene-area" aria-hidden="true">
        <div className={show ? "invisible" : undefined}>{poster}</div>
        <canvas
          ref={canvasRef}
          data-method-scene={show ? "live" : "poster"}
          className={show ? undefined : "invisible"}
        />
      </div>
    </div>
  );
}
