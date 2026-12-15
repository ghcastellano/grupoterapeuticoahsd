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

/**
 * Grade de benefícios só com CSS. Substituiu o MagicBento (inclinação 3D, brilho seguindo o
 * mouse e estrelas calculados a cada quadro), que era o que mais travava a rolagem.
 * Os cartões entram em sequência e reagem ao mouse com transform, que não custa na rolagem.
 */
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

        <Reveal distance={30} stagger={0.06} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = icons[b.icon];
            const wide = i === 0 || i === 9;
            return (
              <article
                key={b.title}
                className={`group flex flex-col justify-between rounded-[24px] border border-navy/[0.06] bg-[linear-gradient(180deg,#ffffff_0%,#f7f8f8_100%)] p-6 shadow-[0_18px_40px_-28px_rgba(11,24,48,0.35)] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-sage/45 hover:shadow-[0_26px_50px_-28px_rgba(30,58,95,0.45)] lg:min-h-[236px] ${wide ? "sm:col-span-2" : ""}`}
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-pale text-navy transition-colors duration-500 group-hover:bg-sage group-hover:text-cream">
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
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
