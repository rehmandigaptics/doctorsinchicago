import type { ReactNode } from "react";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? "text-teal-300" : "text-teal-700"}`}>
      <span className="size-1.5 bg-clay" />{children}
    </p>
  );
}

export function Heading({ eyebrow, title, text, light = false, className = "", reveal = "left" }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean; className?: string; reveal?: "left" | "right" | "up" }) {
  return (
    <div data-reveal={reveal} className={className}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`font-display text-5xl leading-[0.98] sm:text-6xl lg:text-7xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {text && <p className={`mt-6 max-w-lg text-[17px] leading-relaxed ${light ? "text-white/65" : "text-mute"}`}>{text}</p>}
    </div>
  );
}
