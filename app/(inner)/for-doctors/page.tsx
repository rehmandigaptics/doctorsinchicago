import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, CtaBand, Kicker, Stat } from "@/components/inner/bits";

export const metadata: Metadata = {
  title: "For Doctors & Healthcare Professionals | DoctorsInChicago",
  description: "Reach Chicago patients who are ready to book. Verified profiles, flexible availability and simple tools for independent and group practices.",
};

const BENEFITS = [
  ["users", "Patients who are ready", "Requests come from people who have already filtered by specialty, plan and neighborhood."],
  ["calendar", "Availability on your terms", "Open the slots you want and pause any time. No contracts, no minimums."],
  ["shield", "A profile you control", "Credentials, languages, insurance and a bio in your own voice."],
  ["laptop", "Simple, modern tools", "Manage requests from any device. No new software to install."],
] as const;

const TIERS = [
  { name: "Essential", price: "Free", note: "For solo practitioners getting started", items: ["Verified directory profile", "Appointment requests", "Standard search placement"] },
  { name: "Practice", price: "$149/mo", note: "For clinics with several providers", items: ["Up to 10 provider profiles", "Availability management", "Patient reviews and insights"], hot: true },
  { name: "Network", price: "Custom", note: "For multi-location groups", items: ["Unlimited providers", "Dedicated account manager", "Custom reporting"] },
];

export default function ForDoctorsPage() {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal="left" className="container-x !max-w-none py-14 lg:py-24 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-16">
            <Crumbs light trail={[{ label: "For doctors" }]} /><Kicker light>For doctors &amp; healthcare professionals</Kicker>
            <h1 className="font-display text-[clamp(3.2rem,6.6vw,6.6rem)] leading-[0.93]">Spend less time <em className="text-teal-300">filling the schedule.</em></h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/65">Join Chicago&apos;s directory of verified clinicians and meet patients who are ready to book.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="btn btn-clay btn-lg">Contact our team <Icon name="arrow" className="btn-arrow size-4" /></Link><Link href="/faqs" className="btn btn-outline-light btn-lg">Read the FAQs</Link></div>
          </div>
          <div data-reveal="right" className="relative min-h-[360px]"><Photo name="physicianOffice" priority className="absolute inset-0" sizes="(min-width:1024px) 45vw, 100vw" position="object-[55%_50%]" /></div>
        </div>
        <div className="border-t border-white/10"><div className="container-x grid grid-cols-2 gap-8 py-10 md:grid-cols-4"><Stat light n="1,800+" label="Listed doctors" /><Stat light n="12" label="Specialties" /><Stat light n="+38%" label="Avg. new-patient growth*" /><Stat light n="<3 days" label="Verification time" /></div>
          <p className="container-x pb-6 text-xs text-white/40">*Illustrative demonstration figure.</p></div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="container-x">
          <div data-reveal="left" className="max-w-2xl"><Kicker>Why join</Kicker><h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl">Built around how <em className="text-teal-600">clinicians</em> actually work.</h2></div>
          <ul data-stagger className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(([i, t, d]) => <li key={t} className="bg-paper p-8"><Icon name={i} className="size-9 text-teal-600" strokeWidth={1.2} /><h3 className="font-display mt-6 text-3xl text-navy-900">{t}</h3><p className="mt-3 text-sm leading-relaxed text-mute">{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6"><div data-reveal="left"><Kicker>Plans</Kicker><h2 className="font-display text-5xl leading-none text-navy-900 sm:text-6xl">Simple, honest pricing.</h2></div><p data-reveal="right" className="max-w-sm text-mute">Illustrative plans for demonstration. No payment is collected.</p></div>
          <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {TIERS.map((t) => (
              <li key={t.name} className={`flex flex-col p-8 ${t.hot ? "bg-navy-900 text-white" : "border border-navy-900/20 bg-white"}`}>
                <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${t.hot ? "text-teal-300" : "text-clay"}`}>{t.name}</p>
                <p className="font-display mt-4 text-6xl leading-none">{t.price}</p>
                <p className={`mt-3 text-sm ${t.hot ? "text-white/65" : "text-mute"}`}>{t.note}</p>
                <ul className="mt-7 flex-1 space-y-3 text-sm">{t.items.map((x) => <li key={x} className="flex items-center gap-2.5"><Icon name="check" className={`size-4 ${t.hot ? "text-teal-300" : "text-teal-600"}`} strokeWidth={2} />{x}</li>)}</ul>
                <Link href="/contact" className={`btn btn-lg mt-8 ${t.hot ? "btn-clay" : "btn-outline"}`}>Get started</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-24 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="left"><Kicker>The process</Kicker><h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl">Live in <em className="text-teal-600">three steps.</em></h2></div>
          <ol data-stagger className="border-t border-navy-900">
            {[["Apply", "Tell us about your practice, specialties and insurance."], ["Verify", "We confirm your Illinois license and board status."], ["Go live", "Your profile publishes and requests start arriving."]].map(([t, d], i) => <li key={t} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-7"><span className="font-display text-5xl text-navy-900/20">0{i + 1}</span><span><span className="font-display block text-3xl text-navy-900">{t}</span><span className="mt-1 block text-mute">{d}</span></span></li>)}
          </ol>
        </div>
      </section>
      <CtaBand title={<>Ready to <em className="text-teal-300">join?</em></>} text="Get in touch and our team will walk you through listing your practice." primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "FAQs", href: "/faqs" }} />
    </>
  );
}
