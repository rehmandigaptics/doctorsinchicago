import { STEPS } from "@/lib/data";
import Link from "next/link";
import { Eyebrow } from "../ui/Section";
import { Icon } from "../ui/Icon";

const ICONS = ["search", "star", "calendar", "check"];
const META = ["30 seconds", "Verified reviews", "Under a minute", "Reminders included"];

export function HowItWorks() {
  return (
    <section id="how" className="bg-cream py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-reveal="left">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl lg:text-7xl">From search to seen in <em className="text-teal-600">four steps.</em></h2>
          </div>
          <Link data-reveal="right" href="/doctors" className="btn btn-primary w-fit">Start your search <Icon name="arrow" className="btn-arrow size-4" /></Link>
        </div>

        <ol data-stagger className="mt-16 grid border-t border-navy-900 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="group relative border-b border-line py-10 sm:border-r sm:px-8 sm:first:pl-0 lg:border-b-0 lg:last:border-r-0 lg:first:pl-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r">
              <span aria-hidden className="font-display block text-[9rem] leading-[0.8] text-navy-900/[0.16] transition duration-500 group-hover:text-clay/50">{i + 1}</span>
              <div className="mt-8 flex items-center gap-3 text-teal-700"><Icon name={ICONS[i]} className="size-5" /><span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{META[i]}</span></div>
              <h3 className="font-display mt-4 text-4xl leading-none text-navy-900">{s.title}</h3>
              <p className="mt-4 max-w-[19rem] leading-relaxed text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
