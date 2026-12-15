"use client";

import ScrollReveal from "@/components/reactbits/ScrollReveal/ScrollReveal";
import TrueFocus from "@/components/reactbits/TrueFocus/TrueFocus";
import { Reveal } from "@/components/ui/Reveal";

export function Diferencial() {
  return (
    <section className="grain relative isolate overflow-hidden bg-navy-deep py-24 text-cream sm:py-32">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(127,168,140,0.22),transparent)]"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <Reveal>
          <p className="eyebrow mb-8 text-center text-sage-light">O diferencial</p>
          <div className="true-focus font-display mb-12 flex justify-center text-[clamp(1.6rem,4.2vw,3.2rem)] font-medium text-cream">
            <TrueFocus
              sentence="Compreender Construir Conduzir"
              focusStyle="brackets"
              borderColor="#7fa88c"
              glowColor="rgba(127, 168, 140, 0.6)"
              blurAmount={3}
              animationDuration={0.6}
              pauseBetweenAnimations={1.4}
              unfocusedOpacity={0.35}
            />
          </div>
        </Reveal>

        <ScrollReveal
          enableBlur={false}
          baseOpacity={0.12}
          baseRotation={1.5}
          splitBy="words"
          effect="fade"
          containerClassName="mx-auto max-w-4xl"
          textClassName="font-display text-center text-balance text-[clamp(1.5rem,3.4vw,2.6rem)] leading-[1.3] font-normal text-cream"
        >
          O grupo não se limita a compartilhar experiências ou acolher as dificuldades da superdotação. Existe um
          percurso de desenvolvimento progressivo, em que cada pessoa é incentivada a compreender o próprio funcionamento
          e construir recursos internos para conduzir a vida com mais autonomia, equilíbrio, consciência e plenitude.
        </ScrollReveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 flex max-w-xl flex-col items-center text-center">
            <span className="mb-5 h-px w-16 bg-sage/60" aria-hidden="true" />
            <p className="font-display text-pretty text-[1.25rem] leading-relaxed text-sage-light italic sm:text-[1.4rem]">
              “Mais do que compreender quem somos, buscamos aprender o que podemos fazer com essa compreensão.”
            </p>
            <p className="mt-4 text-[0.8rem] tracking-[0.18em] text-cream/50 uppercase">Letícia Modafari</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
