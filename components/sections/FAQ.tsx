"use client";
import Link from "next/link";

import { useState } from "react";
import { FAQS } from "@/lib/data";
import { Eyebrow } from "../ui/Section";
import { Icon } from "../ui/Icon";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="left">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">Questions, <em className="text-teal-600">answered.</em></h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-mute">Everything you need to know before booking your first visit.</p>
            <div className="mt-10 border-l-2 border-clay pl-6">
              <p className="font-display text-3xl text-navy-900">Still have questions?</p>
              <p className="mt-2 max-w-xs text-mute">Our care team can match you with the right doctor, usually within minutes.</p>
              <Link href="/contact" className="link-arrow mt-5 text-navy-900">Talk to our care team <Icon name="arrow" className="size-4" /></Link>
            </div>
          </div>
        </div>

        <ul data-reveal="right" className="border-t border-navy-900">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-start gap-5 py-6 text-left sm:gap-8">
                    <span className={`pt-2 text-xs tabular-nums transition ${isOpen ? "text-clay" : "text-mute/60"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-display flex-1 text-3xl leading-tight transition sm:text-4xl ${isOpen ? "text-navy-900" : "text-navy-900/80 group-hover:text-navy-900"}`}>{f.q}</span>
                    <span className={`mt-1 grid size-9 shrink-0 place-items-center border transition duration-300 ${isOpen ? "border-navy-900 bg-navy-900 text-white" : "border-line"}`}><Icon name={isOpen ? "close" : "plus"} className="size-4" /></span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="max-w-2xl pb-7 pl-[calc(1.25rem+1.5rem)] leading-relaxed text-mute sm:pl-[calc(2rem+1.5rem)]">{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
