"use client";

import { useMemo, useState } from "react";
import { FAQS } from "@/lib/data";
import { Icon } from "../ui/Icon";

const MORE = [
  { c: "Booking", q: "How quickly will the clinic respond?", a: "In a live setting most clinics confirm within one business day. Same-day requests are prioritized." },
  { c: "Booking", q: "Can I cancel or reschedule?", a: "Yes. Contact the clinic directly using the details in your confirmation, ideally 24 hours ahead." },
  { c: "Insurance", q: "What if my plan is not listed?", a: "Choose self-pay, or contact us and we will help you find an in-network doctor." },
  { c: "Providers", q: "How long does verification take?", a: "Typically under three business days once we have your license and board information." },
  { c: "Privacy", q: "Does this site collect my health information?", a: "No. This is a demonstration frontend. Forms validate your input but never send or store it." },
];
const CAT: Record<number, string> = { 0: "General", 1: "Insurance", 2: "Booking", 3: "General", 4: "General", 5: "Providers" };
const ALL = [...FAQS.map((f, i) => ({ c: CAT[i], q: f.q, a: f.a })), ...MORE];
const CATS = ["All", ...Array.from(new Set(ALL.map((x) => x.c)))];

export function FaqList() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(0);
  const list = useMemo(() => ALL.filter((x) => (cat === "All" || x.c === cat) && (!q.trim() || `${x.q} ${x.a}`.toLowerCase().includes(q.trim().toLowerCase()))), [q, cat]);

  return (
    <div className="container-x grid gap-12 py-14 lg:grid-cols-[0.7fr_1.3fr] lg:py-20">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <label className="relative block"><span className="sr-only">Search FAQs</span><Icon name="search" className="absolute left-4 top-3.5 size-4 text-clay" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} placeholder="Search questions" className="w-full border border-navy-900/25 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500" /></label>
        <ul className="mt-6 border-t border-navy-900" aria-label="Categories">
          {CATS.map((c) => <li key={c} className="border-b border-line"><button type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setOpen(null); }} className={`flex w-full items-center justify-between py-4 text-left transition ${cat === c ? "font-semibold text-navy-900" : "text-mute hover:text-navy-900"}`}>{c}<span className="text-xs tabular-nums">{c === "All" ? ALL.length : ALL.filter((x) => x.c === c).length}</span></button></li>)}
        </ul>
      </div>
      <div aria-live="polite">
        {list.length ? (
          <ul className="border-t border-navy-900">
            {list.map((x, i) => (
              <li key={x.q} className="border-b border-line">
                <h2><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-start justify-between gap-6 py-6 text-left">
                  <span><span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">{x.c}</span><span className="font-display mt-1 block text-2xl leading-snug text-navy-900 sm:text-3xl">{x.q}</span></span>
                  <Icon name={open === i ? "close" : "plus"} className="mt-2 size-5 shrink-0 text-navy-900" /></button></h2>
                <div id={`faq-${i}`} role="region" hidden={open !== i}><p className="max-w-2xl pb-7 leading-relaxed text-mute">{x.a}</p></div>
              </li>
            ))}
          </ul>
        ) : <div className="border border-dashed border-navy-900/30 px-6 py-16 text-center"><p className="font-display text-3xl text-navy-900">No matching questions.</p><button type="button" onClick={() => { setQ(""); setCat("All"); }} className="btn btn-primary mt-5">Reset</button></div>}
      </div>
    </div>
  );
}
