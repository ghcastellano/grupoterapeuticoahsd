import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Reconhece } from "@/components/sections/Reconhece";
import { Beneficios } from "@/components/sections/Beneficios";
import { Diferencial } from "@/components/sections/Diferencial";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Sobre } from "@/components/sections/Sobre";
import { Investimento } from "@/components/sections/Investimento";
import { Faq } from "@/components/sections/Faq";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import { MobileCta } from "@/components/sections/MobileCta";
import { Effects } from "@/components/ui/Effects";
import { site, schedule } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: site.title,
  description: site.description,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  eventSchedule: {
    "@type": "Schedule",
    byDay: "https://schema.org/Monday",
    startTime: "19:20",
    endTime: "20:40",
    repeatFrequency: "P1W",
  },
  location: { "@type": "VirtualLocation", url: site.url },
  organizer: {
    "@type": "Person",
    name: "Letícia Modafari",
    jobTitle: "Psicóloga e Neuropsicóloga",
    url: site.website,
    sameAs: [site.instagram],
  },
  offers: {
    "@type": "Offer",
    url: site.whatsappGroup,
    availability: "https://schema.org/InStock",
    description: `Valor simbólico. ${schedule.perMonth} encontros por mês.`,
  },
};

export default function Page() {
  return (
    <Effects>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Reconhece />
        <Beneficios />
        <Diferencial />
        <ComoFunciona />
        <Sobre />
        <Investimento />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <MobileCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Effects>
  );
}
