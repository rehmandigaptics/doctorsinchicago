import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../ui/Icon";

export function Crumbs({ trail, light = false }: { trail: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 text-xs ${light ? "text-white/60" : "text-mute"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="transition hover:text-clay">Home</Link></li>
        {trail.map((t, i) => (
          <li key={t.label} className="flex items-center gap-2">
            <Icon name="chevron" className="size-3 -rotate-90 opacity-60" />
            {t.href && i < trail.length - 1 ? <Link href={t.href} className="transition hover:text-clay">{t.label}</Link> : <span aria-current="page" className={light ? "text-white" : "font-medium text-navy-900"}>{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? "text-teal-300" : "text-teal-700"}`}>
      <span className="size-1.5 bg-clay" />{children}
    </p>
  );
}

export function Stat({ n, label, light = false }: { n: string; label: string; light?: boolean }) {
  return (
    <div>
      <p className={`font-display text-5xl leading-none sm:text-6xl ${light ? "text-white" : "text-navy-900"}`}>{n}</p>
      <p className={`mt-2 text-xs uppercase tracking-[0.14em] ${light ? "text-white/55" : "text-mute"}`}>{label}</p>
    </div>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: ReactNode; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[1.4fr_1fr] lg:py-24">
        <div data-reveal="left">
          <h2 className="font-display text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">{title}</h2>
          <p className="mt-6 max-w-lg text-lg text-white/65">{text}</p>
        </div>
        <div data-reveal="right" className="flex flex-wrap gap-3 lg:justify-end">
          <Link href={primary.href} className="btn btn-clay btn-lg">{primary.label} <Icon name="arrow" className="btn-arrow size-4" /></Link>
          {secondary && <Link href={secondary.href} className="btn btn-outline-light btn-lg">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
