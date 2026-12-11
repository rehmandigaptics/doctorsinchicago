"use client";
import Link from "next/link";
import { slugify } from "@/lib/content";

import { useState } from "react";
import { LOCATIONS } from "@/lib/data";
import type { ImageKey } from "@/lib/images";
import { Heading } from "../ui/Section";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";

const KEYS: ImageKey[] = ["loop", "riverNorth", "lincolnPark", "goldCoast", "hydePark", "wickerPark"];
// Schematic pin positions (% from west/north) on the lakefront map.
const PINS: [number, number][] = [[58, 66], [52, 49], [55, 26], [66, 40], [66, 90], [34, 40]];

export function Locations() {
  const [active, setActive] = useState(0);
  const l = LOCATIONS[active];

  return (
    <section id="locations" className="bg-navy-900 py-24 text-white lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Heading light eyebrow="Explore Chicago" title={<>Doctors in your <em className="text-teal-300">neighborhood.</em></>} />
          <p data-reveal="right" className="max-w-sm text-[17px] leading-relaxed text-white/60 lg:justify-self-end">Skip the commute. Find care steps from home, work or the Red Line.</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-0">
          {/* Neighborhood list */}
          <ol data-reveal="left" className="border-t border-white/20 lg:pr-12">
            {LOCATIONS.map((n, i) => (
              <li key={n.name} className="border-b border-white/15">
                <button onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-pressed={active === i}
                  className="group flex w-full items-baseline gap-5 py-5 text-left">
                  <span className={`text-xs tabular-nums transition ${active === i ? "text-clay" : "text-white/40"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className={`font-display block text-4xl leading-none transition-all duration-300 sm:text-5xl ${active === i ? "translate-x-2 italic text-teal-300" : "text-white/55 group-hover:text-white"}`}>{n.name}</span>
                    <span className={`grid transition-all duration-300 ${active === i ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><span className="overflow-hidden text-sm text-white/60">{n.note}</span></span>
                  </span>
                  <span className={`text-sm tabular-nums transition ${active === i ? "text-white" : "text-white/40"}`}>{n.doctors}</span>
                </button>
              </li>
            ))}
          </ol>

          {/* Photo + map */}
          <div data-reveal="right" className="relative min-h-[460px] lg:min-h-[640px]">
            {LOCATIONS.map((n, i) => (
              <Photo key={n.name} name={KEYS[i]} className={`absolute inset-0 transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-0"}`} sizes="(min-width:1024px) 55vw, 100vw" />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />

            <div className="absolute left-0 top-0 bg-paper px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-900">{l.name}</div>

            {/* Schematic map */}
            <div className="absolute right-4 top-4 hidden w-44 border border-white/30 bg-navy-950/60 p-2 backdrop-blur-md sm:block lg:w-52">
              <div className="relative aspect-[4/5]" role="group" aria-label="Neighborhood map">
                <svg viewBox="0 0 100 125" className="absolute inset-0 size-full" aria-hidden="true">
                  <path d="M78 0h22v125H78c-6-20 6-30 0-52s6-40 0-73Z" fill="#2fa39d" opacity=".28" />
                  <path d="M0 62c18 0 24-10 38-8s20 14 40 8" fill="none" stroke="#8fcdc7" strokeWidth="1.4" opacity=".6" />
                  <path d="M38 54c0-18 2-34 6-54" fill="none" stroke="#8fcdc7" strokeWidth="1" opacity=".5" />
                  <path d="M0 40h70M0 88h74M30 0v125M60 0v125" stroke="#fff" strokeWidth=".35" opacity=".25" />
                </svg>
                {PINS.map(([x, y], i) => (
                  <button key={i} onClick={() => setActive(i)} aria-label={LOCATIONS[i].name} style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center">
                    <span className={`block transition-all ${active === i ? "size-3 bg-clay ring-4 ring-clay/30" : "size-2 bg-white/80 hover:bg-white"}`} />
                  </button>
                ))}
                <span className="absolute bottom-0 right-1 text-[8px] uppercase tracking-[0.2em] text-teal-300">Lake Michigan</span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-9">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">{l.doctors} doctors</p>
                <p className="font-display mt-2 text-5xl leading-none sm:text-6xl">{l.name}</p>
              </div>
              <Link href={`/locations/${slugify(l.name)}`} className="btn btn-light w-fit">View doctors <Icon name="arrow" className="btn-arrow size-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
