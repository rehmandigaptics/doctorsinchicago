import Link from "next/link";
import { Eyebrow } from "../ui/Section";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";

const PERKS = ["A verified profile in front of thousands of local patients", "Online booking that syncs with your calendar", "Fewer no-shows with automatic reminders"];

export function Providers() {
  return (
    <section id="providers" className="relative flex min-h-[720px] items-center overflow-hidden bg-navy-900 py-20">
      <Photo name="team" className="absolute inset-0" sizes="100vw" position="object-[60%_40%]" priority={false} />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/40 to-navy-950/10" />

      <div className="container-x relative">
        <div data-reveal="left" className="max-w-xl bg-paper p-8 shadow-lift sm:p-12">
          <Eyebrow>For healthcare professionals</Eyebrow>
          <h2 className="font-display text-5xl leading-[0.98] text-navy-900 sm:text-6xl">Grow your practice with patients who <em className="text-teal-600">choose you.</em></h2>
          <ul className="mt-8 space-y-4">
            {PERKS.map((p) => <li key={p} className="flex gap-3 text-navy-900"><Icon name="check" className="mt-0.5 size-5 shrink-0 text-teal-600" strokeWidth={2} />{p}</li>)}
          </ul>
          <Link href="/for-doctors" className="btn btn-primary mt-9">Request a listing <Icon name="arrow" className="btn-arrow size-4" /></Link>
        </div>
      </div>
      <p className="absolute bottom-5 right-5 hidden text-right text-xs text-white/70 sm:block"><b className="font-display block text-5xl leading-none text-white">+38%</b>avg. new patient bookings*<span className="block text-[10px] text-white/50">*Illustrative figure</span></p>
    </section>
  );
}
