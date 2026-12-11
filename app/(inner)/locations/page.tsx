import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { NEIGHBORHOODS } from "@/lib/data";
import { LOCATION_DETAIL, locationCount, slugify } from "@/lib/content";

export const metadata: Metadata = {
  title: "Chicago Locations | DoctorsInChicago",
  description: "Find doctors by Chicago neighborhood: The Loop, River North, Lincoln Park, Gold Coast, Hyde Park, Wicker Park, Lakeview and West Loop.",
};

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6", "lg:col-span-7", "lg:col-span-5"];

export default function LocationsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 pt-[72px] text-white">
        <Photo name="lakefront" priority className="absolute inset-0 opacity-45" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        <div className="container-x relative grid min-h-[560px] content-end gap-8 py-16 lg:py-24">
          <div data-reveal="left"><Crumbs light trail={[{ label: "Locations" }]} /><Kicker light>Chicago locations</Kicker>
            <h1 className="font-display max-w-4xl text-[clamp(3.2rem,7.5vw,7.2rem)] leading-[0.92]">Eight neighborhoods. <em className="text-teal-300">One city</em> of care.</h1>
            <p className="mt-6 max-w-lg text-lg text-white/70">Choose the part of Chicago closest to home, work or the L, and see who is accepting patients nearby.</p></div>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="container-x">
          <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
            {NEIGHBORHOODS.map((n, i) => {
              const d = LOCATION_DETAIL[n];
              const wide = i % 4 === 0 || i % 4 === 3;
              return (
                <li key={n} data-reveal={i % 2 ? "right" : "left"} className={SPANS[i]}>
                  <Link href={`/locations/${slugify(n)}`} className="group block">
                    <span className={`relative block overflow-hidden ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                      <Photo name={d.image} className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]" sizes="(min-width:1024px) 55vw, 100vw" />
                      <span className="absolute left-0 top-5 bg-navy-900 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">{locationCount(n)} doctors</span>
                    </span>
                    <span className="mt-5 flex items-start justify-between gap-6">
                      <span><span className="font-display block text-4xl text-navy-900 transition group-hover:text-teal-700 sm:text-5xl">{n}</span><span className="mt-2 block max-w-md text-mute">{d.blurb}</span></span>
                      <span className="mt-2 grid size-11 shrink-0 place-items-center border border-navy-900/30 text-navy-900 transition group-hover:bg-navy-900 group-hover:text-white"><Icon name="arrow" className="size-4" /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand title={<>Not sure which <em className="text-teal-300">neighborhood?</em></>} text="Search the whole city and filter by what matters most to you." primary={{ label: "Search all doctors", href: "/doctors" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
