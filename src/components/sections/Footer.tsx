import { Logo } from "@/components/ui/Logo";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep pb-28 text-cream/70 md:pb-10">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Logo size={44} />
          <div className="leading-tight">
            <p className="font-display text-[1rem] text-cream">Letícia Cristina Modafari Rodrigues</p>
            <p className="text-[0.75rem] tracking-[0.14em] uppercase">Psicóloga e Neuropsicóloga, {site.crp}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem]">
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cream">
              Instagram
            </a>
          </li>
          <li>
            <a href={site.website} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cream">
              Site da Letícia
            </a>
          </li>
          <li>
            <a href={whatsappLink("duvida")} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cream">
              WhatsApp {site.whatsappDisplay}
            </a>
          </li>
        </ul>
      </div>
      <div className="container-page">
        <p className="border-t border-white/10 pt-6 text-[0.78rem] leading-relaxed text-cream/65">
          Este grupo tem caráter terapêutico e é conduzido por psicóloga registrada no CRP. Não substitui atendimento
          de emergência. Em caso de crise, procure o CVV pelo 188 ou um serviço de saúde.
        </p>
        <p className="mt-3 text-[0.75rem] leading-relaxed text-cream/55">
          Esta página não usa cookies nem coleta dados pessoais. As estatísticas de visita são anônimas e agregadas
          (Vercel Analytics). O contato acontece diretamente pelo WhatsApp.
        </p>
      </div>
    </footer>
  );
}
