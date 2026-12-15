"use client";

import CountUp from "@/components/reactbits/CountUp/CountUp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { foundations, schedule, steps } from "@/lib/site";

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative bg-cream py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Como funciona"
            title="Simples de entrar, consistente para ficar."
            text="Encontros curtos e regulares, no mesmo dia e horário, para que o processo tenha continuidade sem pesar na rotina."
          />
        </Reveal>

        <Reveal stagger={0.08} className="mt-12">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat value={<CountUp to={schedule.perMonth} duration={1.4} />} label="encontros por mês" />
            <Stat value={<CountUp to={schedule.minutes} duration={1.8} />} label="minutos por encontro" />
            <Stat value={schedule.start} label={`às ${schedule.end}, segundas-feiras`} />
            <Stat value="On-line" label="de onde você estiver, ao vivo" />
          </dl>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="font-display text-[1.6rem] leading-tight font-medium text-navy sm:text-[1.9rem]">
              Em que o trabalho se apoia
            </h3>
            <p className="mt-3 text-pretty text-ink-soft">
              Não é uma roda de conversa. Cada encontro tem direcionamento terapêutico, com base em:
            </p>
            <ul className="mt-7 space-y-4">
              {foundations.map((f, i) => (
                <li key={f.name} className="flex gap-4 border-t border-navy/8 pt-4">
                  <span className="font-display w-8 shrink-0 text-[1.1rem] text-sage tabular-nums">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-navy">{f.name}</p>
                    <p className="mt-1 text-[0.93rem] leading-relaxed text-ink-soft">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-navy p-7 text-cream shadow-[0_40px_80px_-40px_rgba(30,58,95,0.6)] sm:p-9">
              <h3 className="font-display text-[1.6rem] leading-tight font-medium sm:text-[1.9rem]">Próximos passos</h3>
              <ol className="mt-7 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sage/50 text-[0.85rem] font-bold text-sage-light">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="mt-1 text-[0.93rem] leading-relaxed text-cream/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton place="como-funciona" size="md">
                  Entrar no grupo de interessados
                </WhatsAppButton>
                <WhatsAppButton place="como-funciona-direto" target="direct" variant="ghost" size="md">
                  Falar com a Letícia
                </WhatsAppButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col rounded-3xl border border-navy/8 bg-white p-5 sm:p-6">
      <dt className="order-2 mt-1 text-[0.85rem] leading-snug text-ink-soft">{label}</dt>
      <dd className="font-display order-1 text-[2.2rem] leading-none font-medium text-navy tabular-nums sm:text-[2.8rem]">
        {value}
      </dd>
    </div>
  );
}
