"use client";

import { useEffect, useState } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`wa-bar-safe fixed inset-x-0 bottom-0 z-40 px-4 pt-3 transition-[transform,opacity] duration-500 ease-out-expo md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <div className="rounded-full border border-white/10 bg-navy-deep/85 p-1.5 shadow-[0_-10px_40px_-10px_rgba(11,24,48,0.6)] backdrop-blur-xl">
        <WhatsAppButton place="mobile-bar" size="md" className="w-full">
          Quero participar do grupo
        </WhatsAppButton>
      </div>
    </div>
  );
}
