"use client";

import { useState } from "react";
import { Eyebrow } from "../ui/Section";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";

// Fictional demonstration testimonials.
const STORIES = [
  { quote: "I had a same-day appointment with a dermatologist two neighborhoods over. No phone calls, no waiting weeks. It felt like the way healthcare should work.", name: "Jordan M.", detail: "Lakeview · Dermatology" },
  { quote: "Filtering by my insurance meant I only saw doctors I could actually book. My first visit with Dr. Okafor was the most thorough I've ever had.", name: "Tasha R.", detail: "Hyde Park · Primary Care" },
  { quote: "As a new parent I needed a pediatrician who offered video visits at night. I found one in minutes and booked before the baby woke up.", name: "Priyanka S.", detail: "Lincoln Park · Pediatrics" },
];
const STATS = [["4.9", "average doctor rating"], ["62k", "verified patient reviews"], ["1,800+", "doctors across Chicago"], ["< 24h", "typical wait for a visit"]];

export function Stories() {
  const [i, setI] = useState(0);
  const s = STORIES[i];
  const go = (n: number) => setI((n + STORIES.length) % STORIES.length);

  return (
    <section id="stories" className="bg-cream py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-stretch gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div data-reveal="left" className="relative">
            <Photo name="mother" className="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px]" sizes="(min-width:1024px) 35vw, 100vw" position="object-[50%_30%]" />
          </div>

          <div data-reveal="right" className="flex flex-col justify-between py-2">
            <div>
              <Eyebrow>Patient stories</Eyebrow>
              <span aria-hidden className="font-display block text-[7rem] leading-[0.6] text-clay">&ldquo;</span>
              <figure aria-live="polite" className="mt-2">
                <blockquote key={i} className="font-display text-4xl leading-[1.08] text-navy-900 sm:text-5xl xl:text-6xl">{s.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4 text-sm">
                  <span className="h-px w-10 bg-navy-900" /><span><b className="font-semibold text-navy-900">{s.name}</b> <span className="text-mute">· {s.detail}</span></span>
                </figcaption>
              </figure>
              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => go(i - 1)} aria-label="Previous story" className="btn btn-outline btn-icon"><Icon name="arrow" className="size-5 rotate-180" /></button>
                <button onClick={() => go(i + 1)} aria-label="Next story" className="btn btn-outline btn-icon"><Icon name="arrow" className="size-5" /></button>
                <span className="ml-3 text-sm tabular-nums text-mute">0{i + 1} / 0{STORIES.length}</span>
              </div>
            </div>
          </div>
        </div>

        <dl data-stagger className="mt-20 grid grid-cols-2 border-t border-navy-900 lg:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} className="border-b border-line py-8 pr-4 lg:border-b-0 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="font-display text-6xl text-navy-900">{n}</dt>
              <dd className="mt-1 text-sm text-mute">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
