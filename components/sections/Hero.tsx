"use client";

import Link from "next/link";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";

const STATS = [["1,800+", "verified doctors"], ["4.9", "average rating"], ["<24h", "typical wait"]];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-900 pt-[72px] text-white">
      <div className="grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.12fr_0.88fr]">
        {/* Left: type + search */}
        <div data-reveal="left" className="relative z-10 flex flex-col justify-between">
          <div className="container-x !max-w-none py-14 lg:py-16 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:pr-16">
            <p className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
              <span className="size-1.5 bg-clay" />Chicago&apos;s doctor directory
            </p>
            <h1 className="font-display text-[clamp(3.4rem,7.4vw,7.2rem)] leading-[0.9] tracking-[-0.02em]">
              The right doctor, <em className="text-teal-300">right&nbsp;here</em> in Chicago.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65">
              Compare trusted physicians by specialty, neighborhood and insurance, then request a visit in under a minute.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/doctors" className="btn btn-clay btn-lg">Find a doctor <Icon name="arrow" className="btn-arrow size-4" /></Link>
              <Link href="/appointment" className="btn btn-light btn-lg"><Icon name="calendar" className="size-4" />Book Appointment</Link>
              <Link href="/specialties" className="btn btn-outline-light btn-lg">Browse specialties</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              {["Free for patients", "Verified doctors", "Same-day openings"].map((t) => <li key={t} className="flex items-center gap-2"><Icon name="check" className="size-4 text-teal-300" strokeWidth={2} />{t}</li>)}
            </ul>
          </div>

          <dl className="grid grid-cols-3 border-t border-white/10 pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
            {STATS.map(([n, l], i) => (
              <div key={l} className={`min-w-0 py-6 ${i ? "border-l border-white/10 pl-4 sm:pl-6" : ""}`}>
                <dt className="font-display whitespace-nowrap text-[clamp(1.9rem,3.4vw,3.25rem)] leading-none">{n}</dt>
                <dd className="mt-2 text-[10px] uppercase tracking-[0.14em] text-white/50 sm:text-xs">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: photography */}
        <div data-reveal="right" className="relative min-h-[520px] lg:min-h-0">
          <Photo name="heroDoctor" priority className="absolute inset-0" sizes="(min-width:1024px) 45vw, 100vw" position="object-[50%_20%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
          <span className="absolute right-5 top-6 hidden text-[10px] font-medium uppercase tracking-[0.3em] text-white/70 [writing-mode:vertical-rl] sm:block">Chicago, IL — 41.88° N</span>
          <div className="absolute bottom-6 left-5 right-5 max-w-sm bg-paper p-5 text-navy-900 shadow-lift sm:left-8 lg:bottom-10">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute"><span className="size-1.5 animate-pulse bg-clay" />Next available today</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div><p className="font-display text-2xl leading-tight">Dr. Amara Okafor</p><p className="mt-1 text-sm text-mute">Internal Medicine · River North</p></div>
              <p className="text-right text-sm font-semibold text-teal-700">2:30 PM</p>
            </div>
            <Link href="/appointment" className="link-arrow mt-4">Request this time <Icon name="arrow" className="size-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
