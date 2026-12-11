import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { SERVICE_DETAIL, SITE } from "@/lib/content";
import { STEPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Healthcare Services | DoctorsInChicago",
  description: "From same-day visits and video appointments to preventive screenings and mental health, book the care you need in one place.",
};

const STEP_ICONS = ["search", "star", "calendar", "pin"] as const;
const STEP_TIME = ["About 30 seconds", "A few minutes", "Under a minute", "Day of your visit"];

const href = (f: Record<string, string>) => `/doctors?${new URLSearchParams(f).toString()}`;

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="grid lg:grid-cols-[1fr_1fr]">
          <div data-reveal="left" className="container-x !max-w-none py-14 lg:py-24 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-16">
            <Crumbs light trail={[{ label: "Services" }]} />
            <Kicker light>Healthcare services</Kicker>
            <h1 className="font-display text-[clamp(3.2rem,6.4vw,6.4rem)] leading-[0.93]">Everything between <em className="text-teal-300">hello</em> and healthy.</h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65">Six ways to get care, one place to start. Pick what you need and we will show you doctors who offer it.</p>
            <Link href="/appointment" className="btn btn-clay btn-lg mt-9">Request appointment <Icon name="arrow" className="btn-arrow size-4" /></Link>
          </div>
          <div data-reveal="right" className="relative min-h-[360px] lg:min-h-[640px]"><Photo name="lab" priority className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" /></div>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="container-x">
          <ul className="grid gap-5 lg:grid-cols-12">
            {SERVICE_DETAIL.map((s, i) => {
              const photo = i === 0 ? "exam" : i === 1 ? "telehealth" : null;
              const band = i === 5;
              const span = i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : band ? "lg:col-span-12" : "lg:col-span-4";
              const dark = !!photo || band;
              const checks = (
                <ul className={`space-y-2.5 text-[13px] ${dark ? "text-white/90" : "text-navy-900"}`}>
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2.5"><span className="grid size-5 shrink-0 place-items-center bg-clay/90 text-white"><Icon name="check" className="size-3" strokeWidth={3} /></span>{p}</li>)}
                </ul>
              );
              const cta = (
                <span className={`mt-7 inline-flex items-center gap-3 text-sm font-semibold ${dark ? "text-white" : "text-navy-900"}`}>
                  Find doctors
                  <span className={`grid size-9 place-items-center border transition duration-300 ${dark ? "border-white/40 group-hover:border-clay group-hover:bg-clay" : "border-navy-900/25 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white"}`}><Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" /></span>
                </span>
              );
              const iconBox = (
                <span className={`grid size-14 place-items-center border backdrop-blur-sm transition duration-300 ${dark ? "border-white/35 bg-white/10 text-white" : "border-teal-600/30 bg-teal-50 text-teal-700 group-hover:border-teal-600 group-hover:bg-teal-600 group-hover:text-white"}`}><Icon name={s.icon} className="size-7" strokeWidth={1.3} /></span>
              );
              return (
                <li key={s.slug} data-reveal={i % 2 ? "right" : "left"} className={span}>
                  <Link href={href(s.filters as Record<string, string>)} className={`group relative flex h-full overflow-hidden transition duration-500 ${photo ? "min-h-[460px] text-white" : band ? "min-h-[260px] bg-navy-900 text-white" : "min-h-[400px] border border-navy-900/10 bg-white shadow-[0_1px_0_rgb(10_31_61/0.04)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(10_31_61/0.5)]"}`}>
                    {photo && <>
                      <Photo name={photo} className="absolute inset-0 transition duration-[1200ms] group-hover:scale-[1.05]" sizes="(min-width:1024px) 55vw, 100vw" />
                      <span className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
                    </>}
                    {band && <>
                      <Photo name="reception" className="absolute inset-y-0 right-0 w-full opacity-25 transition duration-[1200ms] group-hover:scale-[1.03] lg:w-1/2" sizes="50vw" position="object-[50%_30%]" />
                      <span className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/95 to-navy-900/40" />
                    </>}
                    {!photo && !band && <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-clay transition duration-500 group-hover:scale-x-100" />}

                    {band ? (
                      <span className="relative z-10 grid w-full items-center gap-8 p-8 lg:grid-cols-[1.3fr_1fr] lg:p-12">
                        <span className="flex flex-col gap-6 sm:flex-row sm:items-center">
                          {iconBox}
                          <span><span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">0{i + 1} · Referrals</span>
                            <span className="font-display mt-2 block text-4xl leading-none sm:text-5xl">{s.title}</span>
                            <span className="mt-3 block max-w-md leading-relaxed text-white/75">{s.lead}</span></span>
                        </span>
                        <span className="lg:justify-self-end">{checks}{cta}</span>
                      </span>
                    ) : (
                      <span className="relative z-10 flex w-full flex-col justify-between p-8 lg:p-10">
                        <span className="flex items-start justify-between">
                          {iconBox}
                          <span className={`font-display text-5xl leading-none ${photo ? "text-white/45" : "text-navy-900/15 transition group-hover:text-clay/60"}`}>0{i + 1}</span>
                        </span>
                        <span className="mt-16 block">
                          <span className="font-display block text-4xl leading-[0.98] sm:text-[2.75rem]">{s.title}</span>
                          <span className={`mt-4 block max-w-md leading-relaxed ${photo ? "text-white/80" : "text-mute"}`}>{s.lead}</span>
                          <span className={`my-6 block h-px ${photo ? "bg-white/25" : "bg-navy-900/10"}`} />
                          {checks}
                          {cta}
                        </span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div data-reveal="left"><Kicker>How it works</Kicker>
              <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">From search to <em className="text-teal-600">seated</em> in four steps.</h2></div>
            <p data-reveal="right" className="max-w-sm text-[17px] leading-relaxed text-mute lg:justify-self-end">No accounts, no phone tag. Most people finish before their coffee cools.</p>
          </div>

          <ol data-stagger className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-navy-900/25 to-transparent lg:block" />
            {STEPS.map((st, i) => (
              <li key={st.title} className="group relative border border-navy-900/10 bg-white p-8 transition duration-500 hover:-translate-y-1.5 hover:border-navy-900 hover:bg-navy-900 hover:shadow-[0_30px_60px_-30px_rgb(10_31_61/0.5)]">
                <span className="flex items-center justify-between">
                  <span className="relative grid size-[3.25rem] place-items-center border border-teal-600/30 bg-teal-50 text-teal-700 transition duration-500 group-hover:border-teal-300 group-hover:bg-teal-300 group-hover:text-navy-900">
                    <Icon name={STEP_ICONS[i]} className="size-6" strokeWidth={1.4} />
                    <span className="absolute -right-1.5 -top-1.5 size-2.5 bg-clay" />
                  </span>
                  <span className="font-display text-6xl leading-none text-navy-900/10 transition duration-500 group-hover:text-white/20">0{i + 1}</span>
                </span>
                <span className="font-display mt-12 block text-4xl leading-none text-navy-900 transition duration-500 group-hover:text-white">{st.title}</span>
                <span className="mt-4 block leading-relaxed text-mute transition duration-500 group-hover:text-white/70">{st.text}</span>
                <span className="mt-8 flex items-center gap-2 border-t border-navy-900/10 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 transition duration-500 group-hover:border-white/20 group-hover:text-teal-300"><Icon name="clock" className="size-4" />{STEP_TIME[i]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="container-x">
          <div data-reveal="up" className="grid overflow-hidden border border-navy-900/15 bg-white lg:grid-cols-[1.2fr_1fr]">
            <div className="p-8 lg:p-12">
              <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700"><span className="size-1.5 bg-clay" />Need help choosing?</p>
              <h2 className="font-display text-4xl leading-[1] text-navy-900 sm:text-5xl">Talk to someone who <em className="text-teal-600">knows the city.</em></h2>
              <p className="mt-4 max-w-md leading-relaxed text-mute">Our care team can point you to the right service, specialist and neighborhood in a few minutes.</p>
            </div>
            <ul className="grid divide-y divide-navy-900/10 border-t border-navy-900/10 bg-navy-900 text-white lg:border-l lg:border-t-0">
              <li><a href={`tel:${SITE.phone.replace(/D/g, "")}`} className="group flex items-center gap-5 p-7 transition hover:bg-navy-800 lg:px-10">
                <span className="grid size-12 shrink-0 place-items-center border border-white/30 text-teal-300 transition group-hover:border-teal-300 group-hover:bg-teal-300 group-hover:text-navy-900"><Icon name="phone" className="size-5" strokeWidth={1.4} /></span>
                <span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">Call us</span><span className="font-display mt-0.5 block text-3xl leading-none">{SITE.phone}</span></span>
                <Icon name="arrow" className="size-5 text-white/50 transition group-hover:translate-x-1 group-hover:text-white" />
              </a></li>
              <li><Link href="/contact" className="group flex items-center gap-5 p-7 transition hover:bg-navy-800 lg:px-10">
                <span className="grid size-12 shrink-0 place-items-center border border-white/30 text-teal-300 transition group-hover:border-teal-300 group-hover:bg-teal-300 group-hover:text-navy-900"><Icon name="mail" className="size-5" strokeWidth={1.4} /></span>
                <span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">Message us</span><span className="font-display mt-0.5 block text-3xl leading-none">Send a message</span></span>
                <Icon name="arrow" className="size-5 text-white/50 transition group-hover:translate-x-1 group-hover:text-white" />
              </Link></li>
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title={<>Book care that <em className="text-teal-300">fits your day.</em></>} text="Search by specialty, neighborhood and insurance, or request a time and let us match you." primary={{ label: "Find a doctor", href: "/doctors" }} secondary={{ label: "Request appointment", href: "/appointment" }} />
    </>
  );
}
