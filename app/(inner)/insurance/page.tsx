import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { DOCTORS, INSURERS } from "@/lib/data";
import { INSURANCE_STEPS, INSURER_NOTES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insurance Providers We Work With | DoctorsInChicago",
  description: "See which insurance plans Chicago doctors accept, from Blue Cross Blue Shield to Medicare, and filter the directory by your plan.",
};

export default function InsurancePage() {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-20">
          <div data-reveal="left">
            <Crumbs light trail={[{ label: "Insurance" }]} />
            <Kicker light>Insurance providers</Kicker>
            <h1 className="font-display text-[clamp(3.2rem,6.6vw,6.4rem)] leading-[0.93] text-white">Your plan, <em className="text-teal-300">your doctor.</em></h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/65">Eight major plans are listed across the directory. Choose yours and we will show only the doctors in your network.</p>
            <Link href="/doctors" className="btn btn-clay btn-lg mt-9">Filter doctors by plan <Icon name="arrow" className="btn-arrow size-4" /></Link>
          </div>
          <div data-reveal="right" className="relative aspect-[4/3] lg:aspect-[5/4]"><Photo name="reception" priority className="absolute inset-0" sizes="(min-width:1024px) 45vw, 100vw" /></div>
        </div>
      </section>

      <section className="py-24 lg:py-28">
        <div className="container-x">
          <ul data-stagger className="grid border-t border-navy-900">
            {INSURERS.map((n, i) => {
              const count = DOCTORS.filter((d) => d.insurance.includes(n)).length;
              return (
                <li key={n} className="border-b border-line">
                  <Link href={`/doctors?insurance=${encodeURIComponent(n)}`} className="group grid items-center gap-4 py-7 transition hover:bg-white sm:grid-cols-[4rem_1.2fr_2fr_auto] sm:px-3">
                    <span className="font-display text-3xl text-navy-900/25">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-3xl text-navy-900 transition group-hover:text-teal-700">{n}</span>
                    <span className="max-w-xl text-sm leading-relaxed text-mute">{INSURER_NOTES[n]}</span>
                    <span className="flex items-center gap-4 text-sm"><b className="font-semibold text-navy-900">{count} doctors</b><span className="grid size-10 place-items-center border border-navy-900/25 transition group-hover:bg-navy-900 group-hover:text-white"><Icon name="arrow" className="size-4" /></span></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-mute">Plan details are summaries for demonstration. Always confirm coverage with your insurer and the clinic.</p>
        </div>
      </section>

      <section className="bg-navy-900 py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="left"><Kicker light>Three quick steps</Kicker><h2 className="font-display text-5xl leading-[0.98] sm:text-6xl">Confirm coverage <em className="text-teal-300">with confidence.</em></h2></div>
          <ol data-stagger className="grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
            {INSURANCE_STEPS.map((s, i) => <li key={s.title} className="bg-navy-900 p-7"><span className="font-display text-5xl text-white/25">0{i + 1}</span><h3 className="font-display mt-4 text-2xl">{s.title}</h3><p className="mt-3 text-sm leading-relaxed text-white/65">{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 border border-navy-900/15 bg-paper p-8 lg:p-12">
          <div className="max-w-xl"><h2 className="font-display text-4xl text-navy-900">Paying yourself?</h2><p className="mt-3 text-mute">Self-pay options and estimated costs are listed on many profiles. Ask the clinic about sliding-scale pricing when you request a visit.</p></div>
          <Link href="/appointment" className="btn btn-outline btn-lg">Request appointment</Link>
        </div>
      </section>
      <CtaBand title={<>Don&apos;t see your <em className="text-teal-300">plan?</em></>} text="Tell us which plan you have and our care team will help you find an in-network doctor." primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "Find a doctor", href: "/doctors" }} />
    </>
  );
}
