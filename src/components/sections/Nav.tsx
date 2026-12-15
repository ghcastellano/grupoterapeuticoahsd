"use client";

import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/ui/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const links = [
  { href: "#grupo", label: "O grupo" },
  { href: "#para-quem", label: "Para quem" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#sobre", label: "Letícia" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[max(0.5rem,env(safe-area-inset-top))] sm:pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="container-page">
        <nav
          aria-label="Navegação principal"
          className={`flex h-16 items-center justify-between rounded-full border border-navy/5 bg-cream/95 px-3 shadow-[0_10px_40px_-18px_rgba(11,24,48,0.5)] transition-shadow duration-500 sm:h-[4.5rem] sm:px-4 ${
            scrolled ? "shadow-[0_18px_50px_-18px_rgba(11,24,48,0.6)]" : ""
          }`}
        >
          <a
            href="#inicio"
            className="flex min-w-0 items-center transition-opacity duration-300 hover:opacity-80"
          >
            <BrandLockup showText="always" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-[0.875rem] font-medium text-navy transition-colors hover:bg-navy/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <WhatsAppButton place="nav" size="md" variant="light" className="h-10 shrink-0 px-4 text-[0.875rem] max-[379px]:w-10 max-[379px]:px-0 sm:h-11 sm:px-5">
            <span className="max-[379px]:sr-only sm:hidden">Participar</span>
            <span className="hidden sm:inline">Quero participar</span>
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
