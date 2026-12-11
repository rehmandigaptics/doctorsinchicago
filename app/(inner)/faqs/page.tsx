import type { Metadata } from "next";
import { Crumbs, CtaBand, Kicker } from "@/components/inner/bits";
import { FaqList } from "@/components/inner/FaqList";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | DoctorsInChicago",
  description: "Answers about finding doctors, booking appointments, insurance, privacy and listing your practice on DoctorsInChicago.",
};

export default function FaqsPage() {
  return (
    <>
      <section className="bg-cream pt-[72px]">
        <div className="container-x grid gap-8 pt-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-20">
          <div data-reveal="left"><Crumbs trail={[{ label: "FAQs" }]} /><Kicker>Frequently asked questions</Kicker>
            <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.8rem)] leading-[0.93] text-navy-900">Questions, <em className="text-teal-600">answered.</em></h1></div>
          <p data-reveal="right" className="max-w-md text-lg leading-relaxed text-mute">Can&apos;t find what you need? Our care team is a message away.</p>
        </div>
      </section>
      <div className="bg-cream"><FaqList /></div>
      <CtaBand title={<>Still have a <em className="text-teal-300">question?</em></>} text="Send us a note and a real person will reply within one business day." primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "Find a doctor", href: "/doctors" }} />
    </>
  );
}
