import Image from "next/image";

type LogoProps = {
  /** Tamanho em pixels CSS. O site da Letícia usa 2,5rem (40px). */
  size?: number;
  className?: string;
};

/** Ícone oficial da Letícia (cérebro com o Ψ), vetorizado a partir do ícone do site dela. */
export function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <Image
      src="/marca.svg"
      alt=""
      width={size}
      height={size}
      unoptimized
      className={`rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

type LockupProps = {
  tone?: "light" | "dark";
  size?: number;
  showText?: "always" | "sm";
};

/** Lockup igual ao cabeçalho do site dela: ícone, nome em Playfair 600 e subtítulo em verde. */
export function BrandLockup({ tone = "light", size = 40, showText = "sm" }: LockupProps) {
  const dark = tone === "dark";
  return (
    <span className="flex items-center gap-3">
      <Logo size={size} />
      <span className={`${showText === "sm" ? "hidden sm:flex" : "flex"} flex-col gap-1`}>
        <span
          className={`font-display text-[1.125rem] leading-none font-semibold ${dark ? "text-cream" : "text-navy"}`}
        >
          Letícia Modafari
        </span>
        <span className={`text-[0.75rem] leading-none font-medium tracking-[0.04em] uppercase ${dark ? "text-sage-light" : "text-sage"}`}>
          Psicóloga e Neuropsicóloga
        </span>
      </span>
    </span>
  );
}
