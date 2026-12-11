import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Crumbs, CtaBand, Kicker, Stat } from "@/components/inner/bits";
import { MILESTONES, TEAM, VALUES } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | DoctorsInChicago",
  description: "Learn how DoctorsInChicago helps Chicagoans find, compare and book trusted doctors, and the values behind the directory.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-24">
          <div data-reveal="left" className="flex flex-col justify-between">
            <div>
              <Crumbs light trail={[{ label: "About us" }]} />
              <Kicker light>Our story</Kicker>
              <h1 className="font-display text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.92] tracking-[-0.02em] text-white">
                Finding a doctor should feel <em className="text-teal-300">as human</em> as seeing one.
              </h1>
            </div>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/65">
              DoctorsInChicago started with a six-week wait and a spreadsheet. Today it is a directory built around one idea: the right doctor, an honest picture of their availability, and a booking flow that respects your time.
            </p>
          </div>
          <div data-reveal="right" className="relative">
            <Photo name="aboutTeam" priority className="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" position="object-[40%_50%]" />
            <div className="absolute -bottom-6 left-0 hidden bg-paper p-6 text-navy-900 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.6)] sm:block lg:-left-10">
              <p className="font-display text-5xl leading-none">1,800+</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-mute">verified doctors across Chicago</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <div data-reveal="left" className="max-w-2xl">
            <Kicker>How we got here</Kicker>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl">Five years of <em className="text-teal-600">small, steady</em> steps.</h2>
          </div>
          <ol data-stagger className="mt-16 grid border-t border-navy-900 md:grid-cols-4">
            {MILESTONES.map(([y, t, d]) => (
              <li key={y} className="border-b border-line py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0">
                <p className="font-display text-6xl text-navy-900/20">{y}</p>
                <h3 className="font-display mt-4 text-3xl text-navy-900">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values bento */}
      <section className="bg-paper py-24 lg:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div data-reveal="left">
              <Kicker>What we believe</Kicker>
              <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">Four promises we <em className="text-teal-600">keep.</em></h2>
            </div>
            <p data-reveal="right" className="max-w-md text-[17px] leading-relaxed text-mute lg:justify-self-end">Every product decision gets measured against these. If it does not make care easier to reach, it does not ship.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-6">
            <div data-reveal="left" className="relative min-h-[360px] overflow-hidden md:col-span-3 md:row-span-2">
              <Photo name="clinic" className="absolute inset-0" sizes="(min-width:768px) 45vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
              <p className="font-display absolute bottom-0 p-8 text-4xl leading-tight text-white sm:text-5xl">Healthcare is personal. The tools should be too.</p>
            </div>
            {VALUES.map((v, i) => (
              <div key={v.title} data-reveal={i % 2 ? "right" : "left"} className={`group border border-navy-900/15 bg-white p-7 transition hover:border-navy-900 md:col-span-3`}>
                <Icon name={v.icon} className="size-8 text-teal-600" strokeWidth={1.3} />
                <h3 className="font-display mt-5 text-3xl text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="container-x grid grid-cols-2 gap-10 lg:grid-cols-4">
          <Stat light n="1,800+" label="Verified doctors" />
          <Stat light n="12" label="Medical specialties" />
          <Stat light n="8" label="Chicago neighborhoods" />
          <Stat light n="<24h" label="Typical wait for a visit" />
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="left" className="lg:sticky lg:top-28 lg:self-start">
            <Kicker>The people</Kicker>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl">A small team with a <em className="text-teal-600">big list</em> of doctors to thank.</h2>
            <p className="mt-6 max-w-sm text-mute">Fictional leadership shown for demonstration purposes.</p>
          </div>
          <ul data-stagger className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {TEAM.map((t) => (
              <li key={t.name} className="bg-paper p-8">
                <span className="font-display grid size-16 place-items-center bg-navy-900 text-2xl text-white">{t.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}</span>
                <h3 className="font-display mt-6 text-3xl text-navy-900">{t.name}</h3>
                <p className="mt-1 text-sm text-mute">{t.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={<>Ready to meet your <em className="text-teal-300">next doctor?</em></>} text="Search by specialty, neighborhood and insurance, then request a time that suits you." primary={{ label: "Find a doctor", href: "/doctors" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
