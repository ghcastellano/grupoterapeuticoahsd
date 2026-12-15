"use client";

import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCanAnimate } from "@/lib/useCanAnimate";
import { recognitions } from "@/lib/site";

const DotGrid = dynamic(() => import("@/components/reactbits/DotGrid/DotGrid"), { ssr: false });

export function Reconhece() {
  const { ready, webgl, reduced, dpr } = useCanAnimate(600);
  return (
    <section id="para-quem" className="relative isolate overflow-hidden bg-cream py-20 sm:py-28">
      {ready && webgl ? (
        <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" aria-hidden="true">
          <DotGrid
            dotSize={3}
            gap={26}
            baseColor="#c9d6cf"
            activeColor="#7fa88c"
            proximity={160}
            strength={0.7}
            shockRadius={220}
            shockStrength={4}
            glow={0.5}
            opacity={0.8}
            dpr={dpr}
            paused={reduced}
            clickShock
            mouseInteraction
            className="h-full w-full"
          />
        </div>
      ) : null}
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Para quem é"
              title={
                <>
                  Você se reconhece em <em className="font-normal text-sage not-italic">algumas</em> destas frases?
                </>
              }
              text="Altas habilidades em adultos raramente aparecem como se imagina. Costumam vir como intensidade, exaustão mental e a sensação persistente de estar fora de sintonia com o mundo."
            />
            <p className="mt-8 max-w-md border-l-2 border-sage pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
              O grupo é para adultos com altas habilidades/superdotação. Se você ainda não passou por avaliação mas se
              reconhece aqui, vale a conversa.
            </p>
          </Reveal>

          <Reveal stagger={0.08} distance={28}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {recognitions.map((item, i) => (
                <li
                  key={item}
                  className="group relative flex gap-4 rounded-2xl border border-navy/8 bg-white/85 p-5 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-sage/50 hover:shadow-[0_24px_50px_-28px_rgba(30,58,95,0.35)]"
                >
                  <span className="font-display mt-0.5 text-[1.4rem] leading-none text-sage/80 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-pretty text-[0.98rem] leading-relaxed text-ink">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
