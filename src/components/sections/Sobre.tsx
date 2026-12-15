"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import TiltedCard from "@/components/reactbits/TiltedCard/TiltedCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import foto from "../../../public/leticia.jpg";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const credentials = [
  "Psicóloga e neuropsicóloga",
  "Formação em Psicologia e Pedagogia",
  "Pós-graduação em Neuropsicologia",
  "Especialização em superdotação adulta",
  "Professora de pós-graduação e palestrante",
];

export function Sobre() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-cream-deep py-20 sm:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="mx-auto w-full max-w-[380px]">
              <TiltedCard
                containerHeight="auto"
                containerWidth="100%"
                imageHeight="auto"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.03}
                showTooltip={false}
                flipOnClick={false}
                glare={0.35}
                shadow={0.6}
                radius={28}
                gyroscope={false}
                floating={false}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-navy">
                  <Image
                    src={foto}
                    alt="Letícia Modafari, psicóloga e neuropsicóloga"
                    placeholder="blur"
                    sizes="(max-width: 1024px) 80vw, 380px"
                    className="h-full w-full object-cover object-top"
                    priority={false}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(11,24,48,0.85))] p-5 pt-16 text-cream">
                    <p className="font-display text-[1.35rem] leading-tight">Letícia Modafari</p>
                    <p className="mt-1 text-[0.78rem] tracking-[0.16em] text-cream/70 uppercase">{site.crp}</p>
                  </div>
                </div>
              </TiltedCard>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Quem conduz"
              title="Alguém que entende de mentes intensas porque trabalha com elas todos os dias."
            />
            <div className="mt-6 space-y-4 text-pretty text-[1.02rem] leading-relaxed text-ink-soft">
              <p>
                Letícia é psicóloga especializada em neuropsicologia e no atendimento a adultos superdotados. A prática
                dela é dedicada a pessoas com altas habilidades que enfrentam ansiedade, solidão intelectual, sobrecarga
                emocional e a busca por identidade.
              </p>
              <p>
                Além do consultório, realiza avaliação neuropsicológica on-line, dá aulas em pós-graduação e desenvolveu o
                Método Modafari, que integra os conceitos usados no grupo.
              </p>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2">
              {credentials.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-navy"
                >
                  {c}
                </li>
              ))}
            </ul>

            <blockquote className="font-display mt-8 border-l-2 border-sage pl-5 text-[1.15rem] leading-relaxed text-navy italic">
              “Levar informação, cuidados e tratamentos a quem precise para alçar voos mais altos em sua vida e saúde
              mental.”
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-navy/15 bg-white px-5 text-[0.9rem] font-semibold text-navy transition-colors hover:border-navy/40"
              >
                <InstagramIcon className="h-4 w-4" />
                {site.instagramHandle}
              </a>
              <a
                href={site.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.9rem] font-semibold text-navy/80 transition-colors hover:text-navy"
              >
                leticianeuropsi.com.br
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
