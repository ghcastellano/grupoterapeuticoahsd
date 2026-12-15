import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { recognitions } from "@/lib/site";

export function Reconhece() {
  return (
    <section id="para-quem" className="relative bg-cream py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Para quem é"
              title={
                <>
                  Você se reconhece em <em className="font-normal text-sage not-italic">algumas</em> destas frases?
                </>
              }
              text="Altas habilidades em adultos raramente aparecem como se imagina. Costumam vir como intensidade, exaustão mental e a sensação persistente de estar fora de sintonia com o mundo."
            />
            <p className="mt-8 max-w-md border-l-2 border-sage pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
              O grupo é para adultos com altas habilidades/superdotação. Se você ainda não passou por avaliação mas se
              reconhece aqui, vale a conversa.
            </p>
          </Reveal>

          <Reveal stagger={0.08} distance={28}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {recognitions.map((item, i) => (
                <li
                  key={item}
                  className="group relative flex gap-4 rounded-2xl border border-navy/8 bg-white/70 p-5 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-sage/50 hover:shadow-[0_24px_50px_-28px_rgba(30,58,95,0.35)]"
                >
                  <span className="font-display mt-0.5 text-[1.4rem] leading-none text-sage/80 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-pretty text-[0.98rem] leading-relaxed text-ink">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
