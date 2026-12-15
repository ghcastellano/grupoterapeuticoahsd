"use client";

import {
  Brain,
  Compass,
  Eye,
  Gauge,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/lib/site";

const icons: Record<(typeof benefits)[number]["icon"], LucideIcon> = {
  brain: Brain,
  waves: Waves,
  gauge: Gauge,
  shield: ShieldCheck,
  compass: Compass,
  users: Users,
  sparkles: Sparkles,
  eye: Eye,
  heart: HeartHandshake,
  layers: Layers,
};

const spans: Record<number, string> = {
  0: "lg:col-span-2",
  9: "lg:col-span-2",
};

export function Beneficios() {
  return (
    <section id="grupo" className="relative bg-cream-deep py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="O que o grupo agrega"
            title="Compreender quem você é, e depois saber o que fazer com isso."
            text="O propósito do grupo é promover fortalecimento emocional, autoconhecimento e autonomia a partir da compreensão do seu funcionamento cognitivo, emocional e comportamental."
          />
        </Reveal>

        <Reveal stagger={0.06} distance={30} className="mt-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = icons[b.icon];
              const wide = Boolean(spans[i]);
              return (
                <SpotlightCard
                  key={b.title}
                  theme="light"
                  spotlightColor="#7fa88c"
                  intensity={0.22}
                  borderGlow={0.9}
                  spotlightSize={260}
                  className={`${spans[i] ?? ""} flex min-h-[180px] flex-col justify-between rounded-3xl !bg-white p-6 sm:p-7`}
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-pale text-navy">
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h3 className={`font-display mt-5 leading-snug font-medium text-navy ${wide ? "text-[1.25rem] lg:text-[1.6rem]" : "text-[1.25rem]"}`}>
                      {b.title}
                    </h3>
                  </div>
                  <p className={`mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink-soft ${wide ? "lg:max-w-md" : ""}`}>
                    {b.text}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
