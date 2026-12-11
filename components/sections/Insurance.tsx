"use client";
import Link from "next/link";

import { DOCTORS, INSURERS } from "@/lib/data";
import { Eyebrow } from "../ui/Section";
import { Icon } from "../ui/Icon";

const MONO: Record<string, string> = {
  "Blue Cross Blue Shield of IL": "BC", Aetna: "Ae", Cigna: "Ci", UnitedHealthcare: "UH",
  Humana: "Hu", Medicare: "Mc", "Medicaid (IL)": "Md", "Oscar Health": "Os",
};

export function Insurance() {
  return (
    <section id="insurance" className="py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div data-reveal="left">
            <Eyebrow>Insurance providers</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">We speak <em className="text-teal-600">your plan.</em></h2>
          </div>
          <p data-reveal="right" className="max-w-sm text-[17px] leading-relaxed text-mute lg:justify-self-end">Choose your insurer to see only in-network doctors. We confirm coverage with each clinic, but always double-check when your visit is booked.</p>
        </div>

        {/* Ledger grid */}
        <ul data-stagger className="mt-14 grid grid-cols-2 border-t border-navy-900 lg:grid-cols-4">
          {INSURERS.map((n) => {
            const count = DOCTORS.filter((d) => d.insurance.includes(n)).length;
            return (
              <li key={n} className="border-b border-line border-r [&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0">
                <Link href={`/doctors?insurance=${encodeURIComponent(n)}`} className="group flex h-full min-h-[200px] w-full flex-col justify-between p-6 text-left transition duration-300 hover:bg-navy-900 hover:text-white sm:p-7">
                  <span className="font-display text-6xl leading-none text-teal-600 transition group-hover:text-teal-300">{MONO[n]}</span>
                  <span>
                    <span className="block font-medium leading-snug">{n}</span>
                    <span className="mt-1 flex items-center justify-between text-sm text-mute transition group-hover:text-white/60">{count} {count === 1 ? "doctor" : "doctors"}<Icon name="arrow" className="size-4 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-mute">Paying yourself? Self-pay options are listed on every profile. <Link href="/doctors" className="link-arrow ml-2 text-navy-900">Browse all doctors</Link></p>
      </div>
    </section>
  );
}
