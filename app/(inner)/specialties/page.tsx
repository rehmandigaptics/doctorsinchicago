import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { SPECIALTIES } from "@/lib/data";
import { slugify } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medical Specialties in Chicago | DoctorsInChicago",
  description: "Browse 12 medical specialties, from primary care to cardiology, and find Chicago doctors who treat what you need.",
};

export default function SpecialtiesPage() {
  return (
    <>
      <section className="bg-cream pt-[72px]">
        <div className="container-x py-14 lg:py-20">
          <Crumbs trail={[{ label: "Specialties" }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 data-reveal="left" className="font-display text-[clamp(3.2rem,7.5vw,7rem)] leading-[0.92] tracking-[-0.02em] text-navy-900">Care for every <em className="text-teal-600">part of you.</em></h1>
            <p data-reveal="right" className="max-w-md text-lg leading-relaxed text-mute">Twelve specialties, 1,700+ clinicians. Choose an area to see what it covers, when to see a specialist and who is available.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-24 lg:pb-32">
        <div className="container-x">
          <ul data-stagger className="grid border-l border-t border-navy-900/20 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((s, i) => (
              <li key={s.name} className="border-b border-r border-navy-900/20">
                <Link href={`/specialties/${slugify(s.name)}`} className="group flex h-full min-h-[260px] flex-col justify-between p-7 transition duration-300 hover:bg-navy-900 hover:text-white">
                  <span className="flex items-start justify-between"><Icon name={s.icon} className="size-9 text-teal-600 transition group-hover:text-teal-300" strokeWidth={1.2} /><span className="text-xs tabular-nums text-mute transition group-hover:text-white/60">{String(i + 1).padStart(2, "0")}</span></span>
                  <span>
                    <span className="font-display block text-4xl leading-none">{s.name}</span>
                    <span className="mt-3 block text-sm text-mute transition group-hover:text-white/70">{s.blurb}</span>
                    <span className="mt-5 flex items-center justify-between text-sm"><b className="font-semibold">{s.count} doctors</b><Icon name="arrow" className="size-5 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <Photo name="lab" className="absolute inset-0 opacity-30" sizes="100vw" />
        <div className="container-x relative grid gap-10 py-24 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div data-reveal="left"><Kicker light>Not sure where to start?</Kicker>
            <h2 className="font-display text-5xl leading-[0.98] sm:text-6xl">Begin with <em className="text-teal-300">primary care.</em></h2></div>
          <div data-reveal="right" className="lg:self-end"><p className="max-w-md text-lg text-white/70">A primary care doctor can look at the whole picture and refer you to the right specialist if you need one.</p>
            <Link href="/specialties/primary-care" className="btn btn-clay btn-lg mt-7">Explore primary care <Icon name="arrow" className="btn-arrow size-4" /></Link></div>
        </div>
      </section>
      <CtaBand title={<>Know who you <em className="text-teal-300">need?</em></>} text="Jump straight to the directory and filter by specialty, location and insurance." primary={{ label: "Find a doctor", href: "/doctors" }} secondary={{ label: "Request an appointment", href: "/appointment" }} />
    </>
  );
}
