"use client";

import dynamic from "next/dynamic";
import { useCanAnimate } from "@/lib/useCanAnimate";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { schedule, site } from "@/lib/site";

const Aurora = dynamic(() => import("@/components/reactbits/Aurora/Aurora"), { ssr: false });

export function CtaFinal() {
  const { ready, reduced, dpr } = useCanAnimate(300);

  return (
    <section className="grain relative isolate overflow-hidden bg-navy-deep py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" aria-hidden="true">
        {ready ? (
          <Aurora
            colorStops={["#2d4a6f", "#7fa88c", "#d9a3a3"]}
            direction="bottom"
            amplitude={0.8}
            blend={0.6}
            speed={0.45}
            glow={0.5}
            opacity={0.7}
            dpr={dpr}
            paused={reduced}
            mouseInteraction={!reduced}
            className="absolute inset-0"
          />
        ) : null}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0b1830_0%,rgba(11,24,48,0.2)_55%,rgba(11,24,48,0.75)_100%)]" />

      <div className="container-page relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-5 text-sage-light">Ainda temos vagas</p>
            <h2 className="font-display text-balance text-[clamp(2.1rem,5.5vw,4rem)] leading-[1.05] font-medium">
              Você não precisa continuar entendendo tudo sozinho.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-[1.05rem] leading-relaxed text-cream/75 sm:text-lg">
              Entre no grupo do WhatsApp, tire suas dúvidas com a Letícia e participe do próximo encontro, na{" "}
              {schedule.day.toLowerCase().replace("s-feiras", "-feira")} às {schedule.start}.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton place="cta-final" magnet>
                Entrar no grupo do WhatsApp
              </WhatsAppButton>
              <WhatsAppButton place="cta-final-direto" target="direct" variant="ghost">
                Falar direto com a Letícia
              </WhatsAppButton>
            </div>
            <p className="mt-6 text-[0.85rem] text-cream/50">WhatsApp {site.whatsappDisplay}</p>
            <p className="font-display mt-12 text-[1.1rem] text-rose/90 italic">
              Mais do que compreender quem somos, aprender o que fazer com isso. <span aria-hidden="true">🌹</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
