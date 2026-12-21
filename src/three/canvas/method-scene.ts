"use client";

import type { mountMethodScene } from "./method-scene-runtime";

export type MethodScene = Awaited<ReturnType<typeof mountMethodScene>>;

/** Entrada pública de G-08. O renderizador só é pedido depois da detecção de WebGL. */
export async function loadMethodScene(canvas: HTMLCanvasElement, steps: number) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;

  try {
    const runtime = await import("./method-scene-runtime");
    return await runtime.mountMethodScene(canvas, context, steps);
  } catch (error) {
    context.getExtension("WEBGL_lose_context")?.loseContext();
    throw error;
  }
}
