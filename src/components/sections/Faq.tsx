"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faq } from "@/lib/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="duvidas" className="relative bg-cream-deep py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Dúvidas comuns"
              title="O que as pessoas perguntam antes de entrar."
              text="Se a sua dúvida não estiver aqui, mande no WhatsApp. A Letícia responde pessoalmente."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {faq.map((item, i) => {
                const isOpen = open === i;
                const id = `faq-${i}`;
                return (
                  <li key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-navy sm:py-6"
                    >
                      <span className="font-display text-[1.1rem] leading-snug font-medium text-navy sm:text-[1.25rem]">
                        {item.q}
                      </span>
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition-transform duration-500 ease-out-expo ${
                          isOpen ? "rotate-45 bg-navy text-cream" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={id}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 text-pretty text-[0.98rem] leading-relaxed text-ink-soft">{item.a}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
