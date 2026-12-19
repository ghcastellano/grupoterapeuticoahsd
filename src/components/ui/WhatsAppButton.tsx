"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import Magnet from "@/components/reactbits/Magnet/Magnet";
import { whatsappLink, type Assunto } from "@/lib/site";

type Variant = "primary" | "ghost" | "light";

type Props = {
  /** Define a mensagem que já vai escrita na conversa. */
  assunto?: Assunto;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  place: string;
  magnet?: boolean;
  size?: "md" | "lg";
};

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[transform,box-shadow,background-color,color] duration-300 ease-out-expo will-change-transform select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-sage text-navy-deep shadow-[0_12px_40px_-12px_rgba(127,168,140,0.9)] hover:bg-sage-light hover:shadow-[0_18px_50px_-12px_rgba(127,168,140,1)] active:scale-[0.98]",
  ghost:
    "border border-white/20 bg-white/5 text-cream backdrop-blur hover:border-white/40 hover:bg-white/10 active:scale-[0.98]",
  light:
    "bg-navy text-cream shadow-[0_12px_40px_-14px_rgba(30,58,95,0.8)] hover:bg-navy-soft active:scale-[0.98]",
};

const sizes = {
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m.01 1.67c4.55 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24-1.52 0-3.01-.41-4.3-1.19l-.31-.18-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01" />
    </svg>
  );
}

export function WhatsAppButton({
  assunto = "participar",
  variant = "primary",
  children,
  className = "",
  place,
  magnet = false,
  size = "lg",
}: Props) {
  const href = whatsappLink(assunto);

  const link = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { assunto, place })}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-rotate-12" />
      <span>{children}</span>
    </a>
  );

  if (!magnet) return link;

  return (
    <Magnet padding={60} magnetStrength={3} maxOffset={14} scale={1.02} wrapperClassName="inline-block">
      {link}
    </Magnet>
  );
}
