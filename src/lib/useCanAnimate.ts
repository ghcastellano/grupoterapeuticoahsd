"use client";

import { useEffect, useState } from "react";

type Animate = {
  /** O navegador já ficou ocioso depois da hidratação. */
  ready: boolean;
  /** O sistema pediu para reduzir movimento. */
  reduced: boolean;
  /** Vale a pena ligar os fundos em WebGL: desktop com mouse, pelo menos 4 núcleos e sem modo economia. */
  webgl: boolean;
  dpr: number;
};

export function useCanAnimate(delayMs = 0): Animate {
  const [state, setState] = useState<Animate>({ ready: false, reduced: false, webgl: false, dpr: 1 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const webgl = desktop && !reduced && cores >= 4 && !saveData;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const run = () => setState({ ready: true, reduced, webgl, dpr });
    let timer = 0;
    let idle = 0;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(run, { timeout: 800 });
      } else {
        timer = window.setTimeout(run, 120);
      }
    };
    if (delayMs > 0) timer = window.setTimeout(schedule, delayMs);
    else schedule();
    return () => {
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, [delayMs]);

  return state;
}
