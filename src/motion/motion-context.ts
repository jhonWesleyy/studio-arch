import { createContext } from "react";

export type MotionRuntime = typeof import("./gsap/reveal-runtime");
export const MotionContext = createContext<MotionRuntime | null>(null);
