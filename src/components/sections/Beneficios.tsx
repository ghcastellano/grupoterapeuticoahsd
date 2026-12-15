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
import MagicBento, { type MagicBentoItem } from "@/components/reactbits/MagicBento/MagicBento";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCanAnimate } from "@/lib/useCanAnimate";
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

export function Beneficios() {
  const { ready, webgl, reduced } = useCanAnimate();
  const items: MagicBentoItem[] = benefits.map((b, i) => {
    const Icon = icons[b.icon];
    const wide = i === 0 || i === 9;
    return {
      id: b.title,
      colSpan: wide ? 2 : 1,
      content: (
        <div className="flex h-full flex-col justify-between">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-pale text-navy">
              <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3
              className={`font-display mt-5 leading-snug font-medium text-navy ${wide ? "text-[1.25rem] lg:text-[1.6rem]" : "text-[1.25rem]"}`}
            >
              {b.title}
            </h3>
          </div>
          <p className={`mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink-soft ${wide ? "lg:max-w-md" : ""}`}>
            {b.text}
          </p>
        </div>
      ),
    };
  });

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

        <Reveal distance={30} className="mt-14">
          <div className="bento">
            <MagicBento
              items={items}
              columns={3}
              rowHeight={236}
              gap={16}
              radius={24}
              theme="light"
              glowColor="127, 168, 140"
              textAutoHide={false}
              enableBorderGlow
              enableSpotlight
              spotlightRadius={320}
              enableStars={ready && webgl}
              particleCount={10}
              enableTilt={ready && webgl}
              enableMagnetism={false}
              clickEffect
              intro={!reduced}
              disableAnimations={reduced}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
