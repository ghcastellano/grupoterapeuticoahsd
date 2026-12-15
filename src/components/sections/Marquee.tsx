"use client";

import ScrollVelocity from "@/components/reactbits/ScrollVelocity/ScrollVelocity";
import { marquee } from "@/lib/site";

export function Marquee() {
  return (
    <div className="relative border-y border-navy/8 bg-cream-deep py-5 sm:py-6" aria-hidden="true">
      <ScrollVelocity
        texts={[marquee.join("      ")]}
        velocity={38}
        numCopies={4}
        fadeEdges
        className="font-display text-[clamp(1.25rem,2.6vw,1.9rem)] font-medium tracking-tight text-navy/80 whitespace-pre"
        separator={<span className="mx-6 inline-block h-2 w-2 rounded-full bg-sage align-middle" />}
        gap={0}
      />
    </div>
  );
}
