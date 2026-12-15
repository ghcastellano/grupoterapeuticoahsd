"use client";

import type { ReactNode } from "react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  stagger?: number;
  blur?: number;
  as?: "div" | "section";
};

export function Reveal({ children, className = "", delay = 0, distance = 36, stagger = 0, blur = 0 }: Props) {
  return (
    <AnimatedContent
      distance={distance}
      duration={0.9}
      ease="power3.out"
      delay={delay}
      stagger={stagger}
      blur={blur}
      threshold={0.15}
      className={className}
    >
      {children}
    </AnimatedContent>
  );
}
