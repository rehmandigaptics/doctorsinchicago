"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DOCTORS, INSURERS, NEIGHBORHOODS, SPECIALTIES } from "@/lib/data";
import { DoctorPhoto } from "../ui/DoctorPhoto";
import { Icon } from "../ui/Icon";
import { useApp } from "../AppProvider";

type Sort = "soonest" | "rating" | "experience";
const sel = "mt-2 w-full cursor-pointer appearance-none border border-navy-900/20 bg-white px-4 py-3 pr-10 text-sm text-navy-900 outline-none transition focus:border-teal-500";

export function DoctorDirectory() {
  const { openProfile } = useApp();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [specialty, setSpecialty] = useState(sp.get("specialty") ?? "All");
  const [hood, setHood] = useState(sp.get("neighborhood") ?? "");
  const [ins, setIns] = useState(sp.get("insurance") ?? "");
  const [newPts, setNewPts] = useState(false);
  const [video, setVideo] = useState(sp.get("telehealth") === "1");
  const [sort, setSort] = useState<Sort>((sp.get("sort") as Sort) || "soonest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return DOCTORS.filter((d) =>
      (specialty === "All" || d.specialty === specialty) && (!hood || d.neighborhood === hood) && (!ins || d.insurance.includes(ins)) &&
      (!newPts || d.acceptingNew) && (!video || d.telehealth) && (!s || `${d.name} ${d.specialty} ${d.title} ${d.neighborhood}`.toLowerCase().includes(s))
    ).sort((a, b) => sort === "rating" ? b.rating - a.rating : sort === "experience" ? b.years - a.years : a.nextRank - b.nextRank);
  }, [q, specialty, hood, ins, newPts, video, sort]);

  const active = q || specialty !== "All" || hood || ins || newPts || video;
  const reset = () => { setQ(""); setSpecialty("All"); setHood(""); setIns(""); setNewPts(false); setVideo(false); };

  const filters = (
    <div className="space-y-7">
      <label className="block">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">Search</span>
        <span className="relative mt-2 block"><Icon name="search" className="absolute left-4 top-3.5 size-4 text-clay" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, condition or clinic" className="w-full border border-navy-900/20 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500" /></span>
      </label>
      <fieldset>
        <legend className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">Specialty</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["All", ...SPECIALTIES.map((s) => s.name)].map((s) => (
            <button key={s} type="button" aria-pressed={specialty === s} onClick={() => setSpecialty(s)}
              className={`border px-3 py-1.5 text-[13px] transition ${specialty === s ? "border-navy-900 bg-navy-900 text-white" : "border-navy-900/20 text-navy-900 hover:border-navy-900"}`}>{s}</button>
          ))}
        </div>
      </fieldset>
      <label className="relative block"><span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">Neighborhood</span>
        <select value={hood} onChange={(e) => setHood(e.target.value)} className={sel}><option value="">All neighborhoods</option>{NEIGHBORHOODS.map((n) => <option key={n}>{n}</option>)}</select>
        <Icon name="chevron" className="pointer-events-none absolute bottom-3.5 right-4 size-4 text-mute" /></label>
      <label className="relative block"><span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">Insurance</span>
        <select value={ins} onChange={(e) => setIns(e.target.value)} className={sel}><option value="">Any insurance</option>{INSURERS.map((n) => <option key={n}>{n}</option>)}</select>
        <Icon name="chevron" className="pointer-events-none absolute bottom-3.5 right-4 size-4 text-mute" /></label>
      <div className="space-y-3 border-t border-navy-900/10 pt-6">
        {([["New patients welcome", newPts, setNewPts], ["Video visits available", video, setVideo]] as const).map(([label, on, set]) => (
          <button key={label} type="button" aria-pressed={on} onClick={() => set(!on)} className="flex w-full items-center gap-3 text-left text-sm text-navy-900">
            <span className={`grid size-5 place-items-center border transition ${on ? "border-teal-600 bg-teal-600 text-white" : "border-navy-900/40"}`}>{on && <Icon name="check" className="size-3.5" strokeWidth={2.5} />}</span>{label}
          </button>
        ))}
      </div>
      {active && <button type="button" onClick={reset} className="link-arrow text-navy-900">Clear all filters</button>}
    </div>
  );

  return (
    <div className="container-x grid gap-10 py-14 lg:grid-cols-[320px_1fr] lg:gap-14 lg:py-20">
      <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
        <button type="button" onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen} className="flex w-full items-center justify-between border border-navy-900 px-5 py-3 text-sm font-medium text-navy-900 lg:hidden">
          Filters {active ? "(active)" : ""}<Icon name={filtersOpen ? "close" : "plus"} className="size-4" />
        </button>
        <div className={`${filtersOpen ? "mt-5 block" : "hidden"} lg:block lg:border lg:border-navy-900/15 lg:bg-white lg:p-7`}>{filters}</div>
      </aside>

      <section aria-label="Results">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-900 pb-4" aria-live="polite">
          <p className="text-sm text-mute"><b className="font-semibold text-navy-900">{list.length}</b> {list.length === 1 ? "doctor" : "doctors"} found</p>
          <label className="flex items-center gap-3 text-sm text-mute">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="border-b border-navy-900/30 bg-transparent py-1 pr-2 text-navy-900 outline-none">
              <option value="soonest">Soonest available</option><option value="rating">Highest rated</option><option value="experience">Most experienced</option>
            </select></label>
        </div>

        {list.length ? (
          <ul className="divide-y divide-navy-900/10">
            {list.map((d) => (
              <li key={d.id} className="group grid gap-6 py-8 sm:grid-cols-[180px_1fr] lg:grid-cols-[180px_1fr_auto]">
                <button type="button" onClick={() => openProfile(d)} aria-haspopup="dialog" aria-label={`View ${d.name}'s profile`} className="relative block aspect-[4/5] w-full overflow-hidden text-left sm:aspect-square">
                  <DoctorPhoto doctor={d} className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]" sizes="180px" />
                </button>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">{d.specialty}</p>
                  <h3 className="font-display mt-2 text-4xl leading-none text-navy-900"><button type="button" onClick={() => openProfile(d)} aria-haspopup="dialog" className="text-left transition group-hover:text-teal-700">{d.name}</button></h3>
                  <p className="mt-2 text-sm text-mute">{d.title} · {d.neighborhood}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                    <span className="flex items-center gap-1.5"><Icon name="star" className="size-4 fill-clay text-clay" /><b>{d.rating.toFixed(1)}</b><span className="text-mute">({d.reviews})</span></span>
                    <span className="text-mute">{d.years} years experience</span>
                    {d.telehealth && <span className="flex items-center gap-1.5 text-teal-700"><Icon name="video" className="size-4" />Video visits</span>}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-2 text-xs text-mute">{d.insurance.slice(0, 3).map((i) => <span key={i} className="border border-navy-900/15 px-2 py-1">{i}</span>)}{d.insurance.length > 3 && <span className="px-1 py-1">+{d.insurance.length - 3} more</span>}</p>
                </div>
                <div className="flex flex-col justify-between gap-5 sm:col-span-2 sm:flex-row sm:items-end lg:col-span-1 lg:flex-col lg:items-end lg:text-right">
                  <p className="text-sm"><span className="flex items-center gap-2 lg:justify-end"><Icon name="clock" className="size-4 text-teal-600" /><span className="text-mute">Next:</span></span><b className="mt-1 block font-semibold">{d.next}</b></p>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => openProfile(d)} aria-haspopup="dialog" className="btn btn-outline btn-sm">View profile</button>
                    <Link href={`/appointment?doctor=${d.id}`} className="btn btn-primary btn-sm">Request <Icon name="arrow" className="btn-arrow size-4" /></Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 border border-dashed border-navy-900/30 px-6 py-20 text-center">
            <p className="font-display text-4xl text-navy-900">No doctors match those filters.</p>
            <p className="mt-2 text-mute">Try a different neighborhood, specialty or insurance plan.</p>
            <button type="button" onClick={reset} className="btn btn-primary mt-6">Reset filters</button>
          </div>
        )}
      </section>
    </div>
  );
}
