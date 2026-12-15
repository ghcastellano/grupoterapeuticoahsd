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
    <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <Logo size={size} />
      <span className={`${showText === "sm" ? "hidden sm:flex" : "flex"} min-w-0 flex-col gap-[0.3rem] sm:gap-1`}>
        <span
          className={`font-display text-[0.95rem] leading-none font-semibold whitespace-nowrap sm:text-[1.125rem] ${dark ? "text-cream" : "text-navy"}`}
        >
          Letícia Modafari
        </span>
        <span className={`text-[0.6rem] leading-none font-medium tracking-[0.06em] whitespace-nowrap uppercase sm:text-[0.75rem] sm:tracking-[0.04em] ${dark ? "text-sage-light" : "text-sage"}`}>
          <span className="sm:hidden">Neuropsicóloga</span>
          <span className="hidden sm:inline">Psicóloga e Neuropsicóloga</span>
        </span>
      </span>
    </span>
  );
}
