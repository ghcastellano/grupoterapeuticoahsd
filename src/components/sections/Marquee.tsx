"use client";

import { useEffect, useState } from "react";
import CurvedLoop from "@/components/reactbits/CurvedLoop/CurvedLoop";
import { marquee } from "@/lib/site";

/** Faixa de palavras em onda: dá para arrastar com o dedo ou o mouse. */
export function Marquee() {
  // O texto é medido em unidades do viewBox (1440 de largura): no celular precisa ser maior.
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setSmall(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="relative overflow-hidden border-y border-navy/8 bg-cream-deep" aria-hidden="true">
      <div className="h-[clamp(84px,14vw,190px)] w-full [&_svg]:h-full [&_svg]:w-full">
        <CurvedLoop
          marqueeText={marquee.join("   ")}
          separator="  ✦  "
          separatorColor="#7fa88c"
          shape="wave"
          curveAmount={small ? 120 : 70}
          speed={small ? 2.2 : 1.2}
          fontSize={small ? 150 : 64}
          fontWeight={500}
          letterSpacing={-1}
          color="#1e3a5f"
          interactive
          pauseOnHover={false}
          edgeFade={0.12}
          scrollBoost={0.6}
          className="font-display"
        />
      </div>
    </div>
  );
}
