import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Investimento() {
  return (
    <section id="investimento" className="relative bg-cream py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-sage/30 bg-sage-pale px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(127,168,140,0.35),transparent)]"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="eyebrow mb-4 text-sage">Investimento</p>
                <h2 className="font-display text-balance text-[clamp(1.8rem,3.6vw,2.7rem)] leading-[1.1] font-medium text-navy">
                  Hoje, um valor simbólico. Amanhã, provavelmente não.
                </h2>
                <p className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-ink-soft">
                  A Letícia escolheu começar o grupo com um valor simbólico para que mais adultos superdotados tenham
                  acesso a esse espaço. Conforme a procura crescer, o valor deve ser reajustado. O valor atual é informado
                  na conversa inicial.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <WhatsAppButton place="investimento" assunto="valor" variant="light">
                  Quero saber o valor
                </WhatsAppButton>
                <p className="text-[0.82rem] text-ink-soft lg:text-right">Sem compromisso. Você pergunta, ela responde.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
