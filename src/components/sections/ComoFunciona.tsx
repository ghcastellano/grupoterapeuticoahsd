"use client";

import { track } from "@vercel/analytics";
import CountUp from "@/components/reactbits/CountUp/CountUp";
import Stepper, { Step } from "@/components/reactbits/Stepper/Stepper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton, WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { foundations, schedule, steps, whatsappLink } from "@/lib/site";

export function ComoFunciona() {
  const abrirConversa = () => {
    track("whatsapp_click", { assunto: "participar", place: "stepper" });
    window.open(whatsappLink("participar"), "_blank", "noopener,noreferrer");
  };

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
            <div className="stepper-card rounded-[2rem] bg-navy p-6 text-cream shadow-[0_40px_80px_-40px_rgba(30,58,95,0.6)] sm:p-8">
              <h3 className="font-display text-[1.6rem] leading-tight font-medium sm:text-[1.9rem]">Próximos passos</h3>
              <p className="mt-2 text-[0.93rem] text-cream/60">Três passos. Avance para ver cada um.</p>
              <div className="mt-6">
                <Stepper
                  theme="dark"
                  accentColor="#7fa88c"
                  frame={false}
                  indicator="numbers"
                  transition="slide"
                  backButtonText="Voltar"
                  nextButtonText="Próximo"
                  completeButtonText="Chamar a Letícia"
                  onFinalStepCompleted={abrirConversa}
                  completedContent={
                    <div className="py-2">
                      <p className="font-semibold">A conversa abriu em outra aba.</p>
                      <p className="mt-1 text-[0.93rem] leading-relaxed text-cream/70">
                        Se não abriu, toque no botão abaixo. A mensagem já vai escrita.
                      </p>
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <WhatsAppButton place="stepper-fim" size="md">
                          Quero participar do grupo
                        </WhatsAppButton>
                        <WhatsAppButton place="stepper-fim-duvida" assunto="duvida" variant="ghost" size="md">
                          Tirar uma dúvida antes
                        </WhatsAppButton>
                      </div>
                    </div>
                  }
                >
                  {steps.map((s, i) => (
                    <Step key={s.title}>
                      <div className="py-2">
                        <p className="eyebrow text-sage-light">Passo {i + 1} de {steps.length}</p>
                        <p className="font-display mt-3 text-[1.3rem] leading-snug font-medium sm:text-[1.5rem]">{s.title}</p>
                        <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-cream/70">{s.text}</p>
                        {i === steps.length - 1 ? (
                          <p className="mt-4 inline-flex items-center gap-2 text-[0.85rem] text-sage-light">
                            <WhatsAppIcon className="h-4 w-4" /> O último botão abre a conversa com a Letícia.
                          </p>
                        ) : null}
                      </div>
                    </Step>
                  ))}
                </Stepper>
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
