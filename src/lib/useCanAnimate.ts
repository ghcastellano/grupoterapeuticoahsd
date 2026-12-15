"use client";

import { useEffect, useState } from "react";

type Animate = { ready: boolean; reduced: boolean; dpr: number };

/** Espera o navegador ficar ocioso antes de ligar os fundos em WebGL e respeita "reduzir movimento". */
export function useCanAnimate(delayMs = 0): Animate {
  const [state, setState] = useState<Animate>({ ready: false, reduced: false, dpr: 1 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5);
    const run = () => setState({ ready: true, reduced, dpr });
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
