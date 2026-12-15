import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, tone = "light", align = "left", className = "" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={`eyebrow mb-4 ${dark ? "text-sage-light" : "text-sage"}`}>{eyebrow}</p>
      <h2
        className={`font-display text-balance text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.08] font-medium ${
          dark ? "text-cream" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-5 text-pretty text-[1.02rem] leading-relaxed sm:text-lg ${dark ? "text-cream/75" : "text-ink-soft"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
