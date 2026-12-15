"use client";

import { ArrowDown, CalendarDays, Clock3, MonitorSmartphone, Sparkles } from "lucide-react";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import ShinyText from "@/components/reactbits/ShinyText/ShinyText";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { HeroAurora } from "./HeroBackground";
import { NeuralBrain } from "@/components/ui/NeuralBrain";
import { schedule } from "@/lib/site";

const facts = [
  { icon: CalendarDays, label: schedule.day },
  { icon: Clock3, label: `${schedule.start} às ${schedule.end}` },
  { icon: MonitorSmartphone, label: schedule.format },
  { icon: Sparkles, label: `${schedule.perMonth} encontros por mês` },
];

export function Hero() {
  return (
    <section id="inicio" className="grain relative isolate overflow-hidden bg-navy-deep text-cream">
      <HeroAurora />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,24,48,0)_0%,rgba(11,24,48,0.35)_60%,#0b1830_100%)]" />

      <div className="container-page relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[100svh] lg:pt-40 lg:pb-28">
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="order-2 lg:order-1">
            <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pr-3.5 pl-1.5 whitespace-nowrap backdrop-blur sm:gap-3 sm:pr-4">
              <span className="relative inline-flex h-7 items-center rounded-full bg-sage px-2.5 text-[0.66rem] font-bold tracking-[0.12em] text-navy-deep uppercase">
                Vagas abertas
              </span>
              <ShinyText
                text="Grupo terapêutico on-line"
                color="#c9d6d0"
                shineColor="#ffffff"
                speed={3}
                className="text-[0.7rem] font-medium tracking-[0.08em] uppercase sm:text-[0.78rem] sm:tracking-[0.12em]"
              />
            </div>

            <SplitText
              text="Para mentes que nunca desligam."
              tag="h1"
              splitType="words"
              effect="rise"
              mask
              delay={70}
              duration={1.1}
              trigger="load"
              className="font-display text-balance text-[clamp(2.6rem,7.2vw,5.4rem)] leading-[1.02] font-medium tracking-[-0.01em] text-cream"
            />

            <p className="hero-sub mt-6 max-w-xl text-pretty text-[1.05rem] leading-relaxed text-cream/78 sm:text-lg">
              Um grupo terapêutico de fortalecimento emocional para adultos com altas habilidades/superdotação. Um lugar
              para entender como a sua mente funciona e aprender o que fazer com isso.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton place="hero" magnet>
                Quero participar do grupo
              </WhatsAppButton>
              <a
                href="#grupo"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-base font-medium text-cream/80 transition-colors hover:text-cream"
              >
                Conhecer o grupo
                <ArrowDown className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-1" />
              </a>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9rem] text-cream/70 sm:flex sm:flex-wrap sm:gap-x-7">
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-sage-light" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[0.85rem] text-cream/50">
              Conduzido por Letícia Modafari, psicóloga e neuropsicóloga, especialista em superdotação adulta.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto -my-4 aspect-square w-[min(64vw,250px)] sm:my-0 sm:w-[min(50vw,340px)] lg:w-full lg:max-w-[560px]">
              <div
                aria-hidden="true"
                className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(127,168,140,0.28),rgba(127,168,140,0.09)_50%,rgba(11,24,48,0)_100%)]"
              />
              <NeuralBrain className="relative" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
