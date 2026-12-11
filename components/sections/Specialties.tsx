"use client";
import Link from "next/link";

import { SPECIALTIES } from "@/lib/data";
import { Eyebrow } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { slugify } from "@/lib/content";

/** Editorial index: a numbered table of contents rather than a card grid. */
export function Specialties() {
  return (
    <section id="specialties" className="py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="left">
            <Eyebrow>Medical specialties</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">Care for every part of <em className="text-teal-600">you.</em></h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-mute">Twelve specialties, 1,800+ Chicago doctors. Choose one to see who is available this week.</p>
            <Link href="/doctors" className="btn btn-outline mt-9">Browse all doctors <Icon name="arrow" className="btn-arrow size-4" /></Link>
          </div>
        </div>

        <ol data-stagger className="border-t border-navy-900">
          {SPECIALTIES.map((s, i) => (
            <li key={s.name} className="border-b border-line">
              <Link href={`/specialties/${slugify(s.name)}`} className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-5 text-left transition-all duration-300 hover:bg-white hover:pl-4 hover:pr-4 sm:grid-cols-[3rem_1fr_auto_2.5rem] sm:py-6">
                <span className="text-xs font-medium tabular-nums text-mute/70">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="font-display block text-3xl leading-none text-navy-900 transition group-hover:italic group-hover:text-teal-700 sm:text-[2.6rem]">{s.name}</span>
                  <span className="mt-2 block text-sm text-mute">{s.blurb}</span>
                </span>
                <span className="text-right text-sm tabular-nums text-mute"><b className="font-semibold text-navy-900">{s.count}</b><span className="hidden sm:inline"> doctors</span></span>
                <span className="hidden size-10 place-items-center border border-line text-navy-900 transition duration-300 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white sm:grid"><Icon name="arrow" className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
