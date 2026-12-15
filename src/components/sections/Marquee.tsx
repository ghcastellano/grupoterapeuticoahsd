import { marquee } from "@/lib/site";

/** Faixa de palavras em CSS puro (anima só no compositor). */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div
      className="marquee relative overflow-hidden border-y border-navy/8 bg-cream-deep py-5 sm:py-6"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {items.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="font-display flex items-center text-[clamp(1.25rem,2.6vw,1.9rem)] font-medium tracking-tight whitespace-nowrap text-navy/80"
          >
            {word}
            <span className="mx-6 inline-block h-2 w-2 rounded-full bg-sage sm:mx-8" />
          </span>
        ))}
      </div>
    </div>
  );
}
