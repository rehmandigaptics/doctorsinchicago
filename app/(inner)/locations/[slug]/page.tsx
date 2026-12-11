import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";
import { ProfileTrigger } from "@/components/inner/ProfileTrigger";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { NEIGHBORHOODS } from "@/lib/data";
import { LOCATION_DETAIL, doctorsInHood, hoodBySlug, locationCount, slugify } from "@/lib/content";

export function generateStaticParams() {
  return NEIGHBORHOODS.map((n) => ({ slug: slugify(n) }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = hoodBySlug(slug);
  if (!n) return { title: "Location not found" };
  return { title: `Doctors in ${n}, Chicago | DoctorsInChicago`, description: `${LOCATION_DETAIL[n].blurb} Find doctors in ${n}, Chicago.` };
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const n = hoodBySlug(slug);
  if (!n) notFound();
  const d = LOCATION_DETAIL[n];
  const docs = doctorsInHood(n);
  const others = NEIGHBORHOODS.filter((x) => x !== n).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 pt-[72px] text-white">
        <Photo name={d.image} priority className="absolute inset-0 opacity-50" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/20" />
        <div className="container-x relative grid min-h-[520px] content-end py-14 lg:py-20">
          <div data-reveal="left"><Crumbs light trail={[{ label: "Locations", href: "/locations" }, { label: n }]} />
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">{locationCount(n)} doctors · Chicago, IL</p>
            <h1 className="font-display text-[clamp(3.6rem,9vw,8.4rem)] leading-[0.9]">{n}</h1>
            <p className="mt-5 max-w-xl text-xl text-white/75">{d.blurb}</p></div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal="left">
            <Kicker>Getting there</Kicker>
            <h2 className="font-display text-5xl leading-none text-navy-900 sm:text-6xl">Plan your visit</h2>
            <dl className="mt-10 divide-y divide-navy-900/10 border-y border-navy-900/15">
              <div className="grid gap-2 py-5 sm:grid-cols-[48px_1fr]"><Icon name="train" className="size-6 text-teal-600" strokeWidth={1.3} /><div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">Transit</dt><dd className="mt-1 text-navy-900">{d.transit}</dd></div></div>
              <div className="grid gap-2 py-5 sm:grid-cols-[48px_1fr]"><Icon name="pin" className="size-6 text-teal-600" strokeWidth={1.3} /><div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">Parking</dt><dd className="mt-1 text-navy-900">{d.parking}</dd></div></div>
              <div className="grid gap-2 py-5 sm:grid-cols-[48px_1fr]"><Icon name="clock" className="size-6 text-teal-600" strokeWidth={1.3} /><div><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">Typical hours</dt><dd className="mt-1 text-navy-900">{d.hours}</dd></div></div>
            </dl>
          </div>
          <div data-reveal="right" className="bg-paper p-8 lg:p-12">
            <h3 className="font-display text-3xl text-navy-900">What {n} is known for</h3>
            <ul className="mt-6 space-y-4">{d.character.map((c, i) => <li key={c} className="flex gap-4 border-b border-line pb-4"><span className="font-display text-2xl text-clay">0{i + 1}</span><span className="pt-1 text-navy-900">{c}</span></li>)}</ul>
            <Link href={`/doctors?neighborhood=${encodeURIComponent(n)}`} className="btn btn-primary btn-lg mt-8">All doctors in {n} <Icon name="arrow" className="btn-arrow size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-x">
          <h2 data-reveal="left" className="font-display text-5xl text-navy-900 sm:text-6xl">Doctors in {n}</h2>
          {docs.length ? (
            <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {docs.map((x) => (
                <li key={x.id}><ProfileTrigger id={x.id} className="group block w-full text-left">
                  <span className="relative block aspect-[4/5] overflow-hidden"><DoctorPhoto doctor={x} className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]" sizes="(min-width:768px) 30vw, 100vw" /></span>
                  <span className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">{x.specialty}</span>
                  <span className="font-display mt-1 block text-3xl text-navy-900 group-hover:text-teal-700">{x.name}</span>
                  <span className="mt-1 block text-sm text-mute">Next: {x.next}</span></ProfileTrigger></li>
              ))}
            </ul>
          ) : <p className="mt-8 text-mute">Demonstration profiles for this neighborhood are coming soon. <Link href="/doctors" className="border-b border-navy-900/30 text-navy-900">Browse every doctor</Link>.</p>}
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 data-reveal="left" className="font-display text-4xl text-navy-900 sm:text-5xl">Nearby neighborhoods</h2>
          <ul data-stagger className="mt-10 grid border-t border-navy-900 md:grid-cols-4">
            {others.map((o) => <li key={o} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0"><Link href={`/locations/${slugify(o)}`} className="group flex items-center justify-between p-6 transition hover:bg-navy-900 hover:text-white"><span className="font-display text-2xl">{o}</span><Icon name="arrow" className="size-5 transition group-hover:translate-x-1" /></Link></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title={<>Care close to <em className="text-teal-300">{n}.</em></>} text="Request an appointment and we will match you with an available doctor nearby." primary={{ label: "Request appointment", href: "/appointment" }} secondary={{ label: "All locations", href: "/locations" }} />
    </>
  );
}
