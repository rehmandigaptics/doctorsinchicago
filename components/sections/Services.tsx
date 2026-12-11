"use client";
import Link from "next/link";

import { SERVICES } from "@/lib/data";
import { Eyebrow } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";

const ACTIONS = [
  { tag: "Today", href: "/doctors?sort=soonest" },
  { tag: "From home", href: "/doctors?telehealth=1" },
  { tag: "Prevention", href: "/doctors?specialty=Primary%20Care" },
  { tag: "Therapy & meds", href: "/doctors?specialty=Psychiatry" },
  { tag: "All ages", href: "/doctors?specialty=OB-GYN" },
  { tag: "Fast-track", href: "/doctors?sort=rating" },
];

export function Services() {
  const [same, video, ...rest] = SERVICES;

  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div data-reveal="left">
            <Eyebrow>Healthcare services</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">Everything between <em className="text-teal-600">hello</em> and healthy.</h2>
          </div>
          <p data-reveal="right" className="max-w-sm text-[17px] leading-relaxed text-mute lg:justify-self-end">From a quick video visit to a full specialist workup, book the care you need from one place.</p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* Photo tile */}
          <Link data-reveal="left" href={ACTIONS[0].href} className="group relative min-h-[420px] overflow-hidden text-left text-white lg:col-span-7 lg:min-h-[520px]">
            <Photo name="exam" className="absolute inset-0 transition duration-700 group-hover:scale-[1.03]" sizes="(min-width:1024px) 58vw, 100vw" position="object-[40%_50%]" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
            <span className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <span className="mb-4 inline-flex items-center gap-2 bg-clay px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]"><Icon name={same.icon} className="size-3.5" />{ACTIONS[0].tag}</span>
              <span className="font-display block text-5xl leading-none sm:text-6xl">{same.title}</span>
              <span className="mt-3 block max-w-md text-white/80">{same.text}</span>
              <span className="link-arrow mt-6 text-white group-hover:gap-3.5 group-hover:text-teal-300 hover:text-teal-300">Find an opening <Icon name="arrow" className="size-4" /></span>
            </span>
          </Link>

          {/* Navy tile with photo */}
          <Link data-reveal="right" href={ACTIONS[1].href} className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-navy-900 p-7 text-left text-white sm:p-9 lg:col-span-5 lg:min-h-[520px]">
            <span className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-2 border border-white/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-300"><Icon name={video.icon} className="size-3.5" />{ACTIONS[1].tag}</span>
              <span className="font-display block text-5xl leading-none sm:text-6xl">{video.title}</span>
              <span className="mt-3 block max-w-xs text-white/70">{video.text}</span>
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-navy-900">
              <Photo name="telehealth" className="absolute inset-0 opacity-90 transition duration-700 group-hover:scale-[1.04]" sizes="(min-width:1024px) 40vw, 100vw" position="object-[50%_30%]" />
              <span className="absolute inset-0 bg-gradient-to-b from-navy-900 to-transparent" />
            </span>
            <span className="link-arrow relative z-10 mt-6 w-fit text-white group-hover:gap-3.5 group-hover:text-teal-300 hover:text-teal-300">See video-ready doctors <Icon name="arrow" className="size-4" /></span>
          </Link>

          {/* Ruled cells */}
          <ul data-stagger className="grid border-t border-navy-900 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {rest.map((s, i) => (
              <li key={s.title} className="border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
                <Link href={ACTIONS[i + 2].href} className="group flex h-full w-full flex-col p-7 text-left transition duration-300 hover:bg-navy-900 hover:text-white lg:p-8">
                  <span className="flex items-center justify-between">
                    <Icon name={s.icon} className="size-7 text-teal-600 transition group-hover:text-teal-300" strokeWidth={1.3} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute transition group-hover:text-teal-300">{ACTIONS[i + 2].tag}</span>
                  </span>
                  <span className="font-display mt-10 block text-3xl leading-none">{s.title}</span>
                  <span className="mt-3 block text-sm leading-relaxed text-mute transition group-hover:text-white/70">{s.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
