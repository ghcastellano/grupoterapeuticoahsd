"use client";

import dynamic from "next/dynamic";
import { useEffect, type ReactNode } from "react";
import ClickSpark from "@/components/reactbits/ClickSpark/ClickSpark";
import { useCanAnimate } from "@/lib/useCanAnimate";
import { paceGsapWhileScrolling } from "@/lib/gsapPacing";

const TargetCursor = dynamic(() => import("@/components/reactbits/TargetCursor/TargetCursor"), { ssr: false });

/** Efeitos de página inteira: faíscas ao clicar (todos) e cursor alvo (só desktop com mouse). */
export function Effects({ children }: { children: ReactNode }) {
  const { ready, webgl, reduced } = useCanAnimate(400);
  useEffect(() => paceGsapWhileScrolling(), []);
  return (
    <ClickSpark sparkColor={["#7fa88c", "#a8c5b8", "#faf9f6"]} sparkSize={9} sparkRadius={22} sparkCount={8} duration={420} glow={0.6} disabled={reduced}>
      {ready && webgl ? (
        <TargetCursor
          targetSelector="a, button"
          cursorColor="#7fa88c"
          cursorColorOnTarget="#7fa88c"
          spinDuration={6}
          size={30}
          cornerSize={10}
          thickness={1.5}
          dotSize={4}
          hideDefaultCursor={false}
          blendMode="normal"
        />
      ) : null}
      {children}
    </ClickSpark>
  );
}
