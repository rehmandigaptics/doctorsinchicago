import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";
import { ProfileTrigger } from "@/components/inner/ProfileTrigger";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { SPECIALTIES } from "@/lib/data";
import { SPECIALTY_DETAIL, doctorsInSpecialty, slugify, specialtyBySlug } from "@/lib/content";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: slugify(s.name) }));
}

export async function generateMetadata({ params }: PageProps<"/specialties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) return { title: "Specialty not found" };
  return { title: `${s.name} Doctors in Chicago | DoctorsInChicago`, description: `${SPECIALTY_DETAIL[s.name].lead} Find ${s.name.toLowerCase()} specialists across Chicago.` };
}

export default async function SpecialtyPage({ params }: PageProps<"/specialties/[slug]">) {
  const { slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) notFound();
  const d = SPECIALTY_DETAIL[s.name];
  const docs = doctorsInSpecialty(s.name);
  const others = SPECIALTIES.filter((x) => x.name !== s.name).slice(0, 4);

  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          <div data-reveal="left">
            <Crumbs light trail={[{ label: "Specialties", href: "/specialties" }, { label: s.name }]} />
            <Icon name={s.icon} className="mt-10 size-12 text-teal-300" strokeWidth={1.1} />
            <h1 className="font-display mt-6 text-[clamp(3.4rem,8vw,7.4rem)] leading-[0.92]">{s.name}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-white/70">{d.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/doctors?specialty=${encodeURIComponent(s.name)}`} className="btn btn-clay btn-lg">Find {s.name.toLowerCase()} doctors <Icon name="arrow" className="btn-arrow size-4" /></Link>
              <Link href="/appointment" className="btn btn-outline-light btn-lg">Request appointment</Link>
            </div>
          </div>
          <dl data-reveal="right" className="grid grid-cols-2 gap-px self-end border border-white/15 bg-white/15">
            {[[String(s.count), "doctors in network"], ["4.8", "average rating"], ["<24h", "typical wait"], ["8", "neighborhoods"]].map(([n, l]) => (
              <div key={l} className="bg-navy-900 p-6"><dt className="font-display text-5xl">{n}</dt><dd className="mt-1 text-xs uppercase tracking-[0.14em] text-white/55">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div data-reveal="left">
            <Kicker>What it covers</Kicker>
            <h2 className="font-display text-5xl leading-none text-navy-900 sm:text-6xl">Common conditions</h2>
            <ul className="mt-8 grid grid-cols-2 border-t border-navy-900">
              {d.conditions.map((c) => <li key={c} className="flex items-center gap-3 border-b border-line py-4 text-navy-900"><Icon name="check" className="size-4 shrink-0 text-teal-600" strokeWidth={2} />{c}</li>)}
            </ul>
          </div>
          <div data-reveal="right" className="bg-paper p-8 lg:p-10">
            <h3 className="font-display text-3xl text-navy-900">When to see a {s.name === "Primary Care" ? "primary care doctor" : "specialist"}</h3>
            <ul className="mt-6 space-y-4">{d.whenToSee.map((w, i) => <li key={w} className="flex gap-4"><span className="font-display text-2xl text-clay">0{i + 1}</span><span className="pt-1 text-mute">{w}</span></li>)}</ul>
            <h3 className="font-display mt-10 text-3xl text-navy-900">Your first visit</h3>
            <p className="mt-3 leading-relaxed text-mute">{d.firstVisit}</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-reveal="left"><Kicker>Featured clinicians</Kicker><h2 className="font-display text-5xl leading-none text-navy-900 sm:text-6xl">{s.name} doctors</h2></div>
            <Link href={`/doctors?specialty=${encodeURIComponent(s.name)}`} className="link-arrow text-navy-900">See all {s.count} <Icon name="arrow" className="size-4" /></Link>
          </div>
          {docs.length ? (
            <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {docs.map((x) => (
                <li key={x.id}><ProfileTrigger id={x.id} className="group block w-full text-left">
                  <span className="relative block aspect-[4/5] overflow-hidden"><DoctorPhoto doctor={x} className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]" sizes="(min-width:768px) 30vw, 100vw" /></span>
                  <span className="font-display mt-4 block text-3xl text-navy-900 group-hover:text-teal-700">{x.name}</span>
                  <span className="mt-1 block text-sm text-mute">{x.title} · {x.neighborhood}</span>
                  <span className="mt-3 block text-sm"><span className="text-mute">Next:</span> <b className="font-semibold">{x.next}</b></span></ProfileTrigger></li>
              ))}
            </ul>
          ) : <p className="mt-10 text-mute">More {s.name.toLowerCase()} profiles are coming soon. <Link href="/doctors" className="border-b border-navy-900/30 text-navy-900">Browse all doctors</Link>.</p>}
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 data-reveal="left" className="font-display text-4xl text-navy-900 sm:text-5xl">Explore other specialties</h2>
          <ul data-stagger className="mt-10 grid border-t border-navy-900 md:grid-cols-4">
            {others.map((o) => (
              <li key={o.name} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0"><Link href={`/specialties/${slugify(o.name)}`} className="group flex items-center justify-between p-6 transition hover:bg-navy-900 hover:text-white">
                <span className="font-display text-2xl">{o.name}</span><Icon name="arrow" className="size-5 transition group-hover:translate-x-1" /></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={<>Ready for your <em className="text-teal-300">{s.name.toLowerCase()} visit?</em></>} text="Request a time in under a minute. No phone tag, no hold music." primary={{ label: "Request appointment", href: "/appointment" }} secondary={{ label: "All specialties", href: "/specialties" }} />
    </>
  );
}
