"use client";

import { useMemo, useState } from "react";
import { DOCTORS, INSURERS, NEIGHBORHOODS, SPECIALTIES, type Doctor } from "@/lib/data";
import { Eyebrow } from "../ui/Section";
import { DoctorPhoto } from "../ui/DoctorPhoto";
import { Icon } from "../ui/Icon";
import { useApp } from "../AppProvider";


export function FeaturedDoctors() {
  const { filters: f, setFilters, resetFilters, openProfile } = useApp();
  const [shown, setShown] = useState(9);

  const list = useMemo(() => {
    const q = f.query.toLowerCase();
    return DOCTORS.filter((d) =>
      (f.specialty === "All" || d.specialty === f.specialty) &&
      (!f.neighborhood || d.neighborhood === f.neighborhood) &&
      (!f.insurance || d.insurance.includes(f.insurance)) &&
      (!f.newPatients || d.acceptingNew) && (!f.telehealth || d.telehealth) &&
      (!q || `${d.name} ${d.specialty} ${d.title}`.toLowerCase().includes(q))
    ).sort((a, b) => f.sort === "rating" ? b.rating - a.rating : f.sort === "experience" ? b.years - a.years : a.nextRank - b.nextRank);
  }, [f]);

  const active = f.specialty !== "All" || f.neighborhood || f.insurance || f.newPatients || f.telehealth || f.query;
  const visible = list.slice(0, shown);
  const reset = () => { resetFilters(); setShown(9); };

  return (
    <section id="doctors" className="bg-cream py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-reveal="left">
            <Eyebrow>Featured doctors</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">Highly rated, <em className="text-teal-600">available soon.</em></h2>
          </div>
          <p data-reveal="right" className="max-w-sm text-[17px] leading-relaxed text-mute">Fictional demonstration profiles. Filter by what matters, then open a profile or request a time.</p>
        </div>

        {/* Toolbar */}
        <div className="mt-16" data-reveal="up">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Specialty">
            {["All", ...SPECIALTIES.map((s) => s.name)].map((s) => (
              <button key={s} aria-pressed={f.specialty === s} onClick={() => { setFilters({ specialty: s }); setShown(9); }}
                className={`shrink-0 border px-4 py-2 text-sm transition ${f.specialty === s ? "border-navy-900 bg-navy-900 font-medium text-white" : "border-navy-900/20 text-navy-900 hover:border-navy-900"}`}>{s}</button>
            ))}
          </div>
          <div className="mt-4 grid border border-navy-900/20 bg-white sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
            <label className="relative flex items-center gap-3 border-b border-navy-900/10 px-5 py-4 lg:border-b-0 lg:border-r">
              <Icon name="search" className="size-5 shrink-0 text-clay" />
              <span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">Search</span>
                <input value={f.query} onChange={(e) => setFilters({ query: e.target.value })} placeholder="Name or condition" className="mt-0.5 w-full bg-transparent text-[15px] text-navy-900 outline-none placeholder:text-mute/70" /></span>
            </label>
            <Pick label="Neighborhood" value={f.neighborhood} onChange={(v) => setFilters({ neighborhood: v })}><option value="">All neighborhoods</option>{NEIGHBORHOODS.map((n) => <option key={n}>{n}</option>)}</Pick>
            <Pick label="Insurance" value={f.insurance} onChange={(v) => setFilters({ insurance: v })}><option value="">Any insurance</option>{INSURERS.map((n) => <option key={n}>{n}</option>)}</Pick>
            <Pick label="Sort by" value={f.sort} onChange={(v) => setFilters({ sort: v as typeof f.sort })} last>
              <option value="soonest">Soonest available</option><option value="rating">Highest rated</option><option value="experience">Most experienced</option>
            </Pick>
            <div className="flex items-center gap-6 border-t border-navy-900/10 bg-paper px-5 py-4 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
              <Toggle on={f.newPatients} onClick={() => setFilters({ newPatients: !f.newPatients })}>New patients</Toggle>
              <Toggle on={f.telehealth} onClick={() => setFilters({ telehealth: !f.telehealth })}>Video visit</Toggle>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-mute" aria-live="polite">
          <span>{list.length} {list.length === 1 ? "doctor" : "doctors"} found</span>
          {active && <button onClick={reset} className="link-arrow text-navy-900">Clear filters</button>}
        </div>

        {visible.length ? (
          <ul className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((d) => (
              <li key={d.id}>
                <Card d={d} onProfile={() => openProfile(d)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 border border-dashed border-navy-900/30 px-6 py-20 text-center">
            <p className="font-display text-4xl text-navy-900">No doctors match those filters.</p>
            <p className="mt-2 text-mute">Try a different neighborhood or insurance plan.</p>
            <button onClick={reset} className="btn btn-primary mt-6">Reset filters</button>
          </div>
        )}

        {list.length > shown && (
          <div className="mt-14 text-center"><button onClick={() => setShown(shown + 9)} className="btn btn-outline btn-lg">Show more doctors</button></div>
        )}
      </div>
    </section>
  );
}

function Card({ d, onProfile }: { d: Doctor; onProfile: () => void }) {
  return (
    <article className="group h-full">
      <button onClick={onProfile} aria-label={`View ${d.name}'s profile`} className="relative block aspect-[4/5] w-full overflow-hidden text-left">
        <DoctorPhoto doctor={d} className="absolute inset-0 transition duration-700 ease-out group-hover:scale-[1.03]" />
        <span className={`absolute left-0 top-5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${d.acceptingNew ? "bg-navy-900 text-white" : "bg-paper text-mute"}`}>{d.acceptingNew ? "Accepting new patients" : "Existing patients"}</span>
      </button>
      <div className="flex flex-col pt-5">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em]">
          <span className="text-clay">{d.specialty}</span>
          <span className="flex items-center gap-1.5 text-navy-900"><Icon name="star" className="size-3.5 fill-clay text-clay" />{d.rating.toFixed(1)}<span className="font-normal normal-case tracking-normal text-mute">({d.reviews})</span></span>
        </div>
        <h3 className="font-display mt-3 text-3xl leading-[0.95] text-navy-900">{d.name}</h3>
        <p className="mt-3 text-sm text-mute">{d.title} · {d.neighborhood}{d.telehealth ? " · Video visits" : ""}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-navy-900/15 pt-4">
          <span className="flex items-center gap-2 text-sm"><Icon name="clock" className="size-4 text-teal-600" /><span className="text-mute">Next:</span> <b className="font-semibold">{d.next}</b></span>
          <button onClick={onProfile} className="link-arrow">View Bio <Icon name="arrow" className="size-4" /></button>
        </div>
      </div>
    </article>
  );
}

function Pick({ label, value, onChange, children, last }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode; last?: boolean }) {
  return (
    <label className={`relative block border-b border-navy-900/10 px-5 py-4 lg:border-b-0 ${last ? "" : "lg:border-r"}`}>
      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent pr-6 text-[15px] text-navy-900 outline-none">{children}</select>
      <Icon name="chevron" className="pointer-events-none absolute bottom-4 right-5 size-4 text-mute" />
    </label>
  );
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button aria-pressed={on} onClick={onClick} className="flex items-center gap-2.5 whitespace-nowrap py-2 text-sm text-navy-900">
      <span className={`grid size-5 place-items-center border transition ${on ? "border-teal-600 bg-teal-600 text-white" : "border-navy-900/40"}`}>{on && <Icon name="check" className="size-3.5" strokeWidth={2.5} />}</span>{children}
    </button>
  );
}
