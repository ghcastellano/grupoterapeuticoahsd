"use client";

import dynamic from "next/dynamic";
import { useCanAnimate } from "@/lib/useCanAnimate";

const Aurora = dynamic(() => import("@/components/reactbits/Aurora/Aurora"), { ssr: false });
const Orb = dynamic(() => import("@/components/reactbits/Orb/Orb"), { ssr: false });

export function HeroAurora() {
  const { ready, reduced, dpr } = useCanAnimate();
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] min-h-[420px]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(127,168,140,0.22),transparent_70%)]" />
      {ready ? (
        <Aurora
          colorStops={["#7fa88c", "#2d4a6f", "#a8c5b8"]}
          amplitude={0.9}
          blend={0.55}
          speed={0.55}
          glow={0.5}
          height={0.5}
          opacity={0.85}
          dpr={dpr}
          paused={reduced}
          mouseInteraction={!reduced}
          className="absolute inset-0"
        />
      ) : null}
    </div>
  );
}

export function HeroOrb() {
  const { ready, reduced, dpr } = useCanAnimate();
  return (
    <div
      className="relative aspect-square w-full [mask-image:radial-gradient(circle_at_center,#000_46%,transparent_66%)]"
      aria-hidden="true"
    >
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(127,168,140,0.45),rgba(30,58,95,0)_70%)] blur-2xl" />
      {ready ? (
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
          followCursor={!reduced}
          clickPulse
          paused={reduced}
          dpr={dpr}
          className="absolute inset-0"
        />
      ) : null}
    </div>
  );
}
