"use client";

import dynamic from "next/dynamic";
import { useCanAnimate } from "@/lib/useCanAnimate";

const Aurora = dynamic(() => import("@/components/reactbits/Aurora/Aurora"), { ssr: false });
const Orb = dynamic(() => import("@/components/reactbits/Orb/Orb"), { ssr: false });

/** Fundo do topo: aurora em WebGL no desktop, manchas de luz em CSS nos demais aparelhos. */
export function HeroAurora({ direction = "top" }: { direction?: "top" | "bottom" }) {
  const { ready, reduced, webgl, dpr } = useCanAnimate();
  const top = direction === "top";
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 ${top ? "top-0" : "bottom-0"} h-[70vh] min-h-[420px]`}
      aria-hidden="true"
    >
      <div className="aurora-css absolute inset-0">
        <span className={`aurora-blob aurora-blob-a ${top ? "" : "aurora-blob-flip"}`} />
        <span className={`aurora-blob aurora-blob-b ${top ? "" : "aurora-blob-flip"}`} />
        <span className={`aurora-blob aurora-blob-c ${top ? "" : "aurora-blob-flip"}`} />
      </div>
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
          dpr={dpr}
          paused={reduced}
          mouseInteraction
          className="absolute inset-0"
        />
      ) : null}
    </div>
  );
}

/** O orbe do topo: shader no desktop, anel em CSS (mesma leitura visual) no celular e tablet. */
export function HeroOrb() {
  const { ready, reduced, webgl, dpr } = useCanAnimate();
  return (
    <div
      className="relative aspect-square w-full [mask-image:radial-gradient(circle_at_center,#000_46%,transparent_66%)]"
      aria-hidden="true"
    >
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(127,168,140,0.38)_0%,rgba(127,168,140,0.12)_45%,rgba(30,58,95,0)_68%)]" />
      {ready && webgl ? (
        <Orb
          colors={["#7fa88c", "#a8c5b8", "#0b1830"]}
          backgroundColor="#0b1830"
          size={1}
          glow={1.1}
          bleed={0.9}
          wobble={0.8}
          highlight={0.9}
          trail={0.8}
          speed={0.7}
          hoverIntensity={0.6}
          followCursor
          clickPulse
          paused={reduced}
          dpr={dpr}
          className="absolute inset-0"
        />
      ) : (
        <div className="orb-css absolute inset-[10%]">
          <span className="orb-ring" />
          <span className="orb-spark" />
        </div>
      )}
    </div>
  );
}
