"use client";
import Link from "next/link";

import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";

export function CTA() {
  return (
    <section className="relative flex min-h-[640px] items-end overflow-hidden bg-navy-950 text-white">
      <Photo name="skyline" className="absolute inset-0" sizes="100vw" position="object-[50%_60%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/20" />
      <div className="container-x relative pb-16 pt-32 lg:pb-24">
        <h2 data-reveal="left" className="font-display max-w-5xl text-[clamp(3.4rem,8.5vw,8.5rem)] leading-[0.9]">Your next appointment is <em className="text-teal-300">minutes</em> away.</h2>
        <div data-reveal="right" className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-lg text-white/75">Tell us what you need and we&apos;ll match you with an available Chicago doctor.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/appointment" className="btn btn-light btn-lg">Request an appointment <Icon name="arrow" className="btn-arrow size-4" /></Link>
            <Link href="/doctors" className="btn btn-outline-light btn-lg">Browse doctors</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
