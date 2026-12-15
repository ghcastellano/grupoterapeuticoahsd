"use client";

import dynamic from "next/dynamic";
import { useCanAnimate } from "@/lib/useCanAnimate";

const Aurora = dynamic(() => import("@/components/reactbits/Aurora/Aurora"), { ssr: false });

/** Fundo do topo: aurora em WebGL no desktop, manchas de luz em CSS nos demais aparelhos. */
export function HeroAurora({ direction = "top" }: { direction?: "top" | "bottom" }) {
  const { ready, reduced, webgl, dpr } = useCanAnimate();
  const top = direction === "top";
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 ${top ? "top-0" : "bottom-0"} h-[70vh] min-h-[420px]`}
      aria-hidden="true"
    >
      {ready && webgl ? null : (
      <div className="aurora-css absolute inset-0">
        <span className={`aurora-blob aurora-blob-a ${top ? "" : "aurora-blob-flip"}`} />
        <span className={`aurora-blob aurora-blob-b ${top ? "" : "aurora-blob-flip"}`} />
        <span className={`aurora-blob aurora-blob-c ${top ? "" : "aurora-blob-flip"}`} />
      </div>
      )}
      {ready && webgl ? (
        <Aurora
          colorStops={top ? ["#7fa88c", "#2d4a6f", "#a8c5b8"] : ["#2d4a6f", "#7fa88c", "#d9a3a3"]}
          direction={direction}
          amplitude={0.9}
          blend={0.55}
          speed={0.5}
          glow={0.5}
          height={0.5}
          opacity={0.85}
          // Aurora é um degradê suave: meia resolução é visualmente igual e custa 1/4 dos pixels.
          dpr={Math.min(dpr, 1) * 0.5}
          paused={reduced}
          mouseInteraction
          className="absolute inset-0"
        />
      ) : null}
    </div>
  );
}
