import type { Metadata } from "next";
import { Suspense } from "react";
import { Crumbs, Kicker } from "@/components/inner/bits";
import { DoctorDirectory } from "@/components/inner/DoctorDirectory";
import { DOCTORS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Find a Doctor in Chicago | DoctorsInChicago",
  description: "Search Chicago doctors by specialty, neighborhood and insurance. Compare ratings, availability and request an appointment.",
};

export default function DoctorsPage() {
  return (
    <>
      <section className="bg-navy-900 pt-[72px] text-white">
        <div className="container-x grid gap-8 py-14 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:py-20">
          <div data-reveal="left">
            <Crumbs light trail={[{ label: "Find a doctor" }]} />
            <Kicker light>Doctor directory</Kicker>
            <h1 className="font-display text-[clamp(3rem,6.5vw,6rem)] leading-[0.95]">Find the doctor who <em className="text-teal-300">fits your life.</em></h1>
          </div>
          <div data-reveal="right" className="lg:justify-self-end">
            <p className="max-w-sm text-lg text-white/65">Filter {DOCTORS.length} demonstration profiles by specialty, neighborhood and insurance. Fictional data.</p>
          </div>
        </div>
      </section>
      <div className="bg-cream">
        <Suspense fallback={<div className="container-x py-24 text-mute">Loading doctors…</div>}>
          <DoctorDirectory />
        </Suspense>
      </div>
    </>
  );
}
