import type { Metadata } from "next";
import Script from "next/script";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, Kicker } from "@/components/inner/bits";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request an Appointment | DoctorsInChicago",
  description: "Request an appointment with a Chicago doctor using our third-party appointment form.",
};

const ASSURE = [["clock", "Under a minute", "Four short steps, no account needed."], ["shield", "Verified clinicians", "Licensure checked before profiles go live."], ["phone", "A real person", "Our care team can help by phone."]] as const;

export default function AppointmentPage() {
  return (
    <section className="bg-cream pt-[72px]">
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div data-reveal="left" className="lg:sticky lg:top-24 lg:self-start">
          <Crumbs trail={[{ label: "Request appointment" }]} />
          <Kicker>Appointment request</Kicker>
          <h1 className="font-display text-[clamp(3rem,5.6vw,5.4rem)] leading-[0.95] text-navy-900">Let&apos;s find you a <em className="text-teal-600">time.</em></h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">Tell us a little about what you need. The clinic confirms your slot directly.</p>
          <div className="relative mt-8 aspect-[4/3] max-w-md"><Photo name="reception" className="absolute inset-0" sizes="(min-width:1024px) 30vw, 100vw" /></div>
          <ul className="mt-8 max-w-md divide-y divide-navy-900/10 border-y border-navy-900/15">
            {ASSURE.map(([i, t, d]) => <li key={t} className="flex gap-4 py-4"><Icon name={i} className="mt-1 size-6 shrink-0 text-teal-600" strokeWidth={1.3} /><span><b className="block font-semibold text-navy-900">{t}</b><span className="text-sm text-mute">{d}</span></span></li>)}
          </ul>
          <p className="mt-6 max-w-md text-sm text-mute">Prefer to talk? Call <a href={`tel:${SITE.phone.replace(/\D/g, "")}`} className="border-b border-navy-900/30 text-navy-900">{SITE.phone}</a>. For emergencies, call 911.</p>
        </div>
        <div data-reveal="right">
          <iframe
            src="https://links.360growthlab.com/widget/form/tpTuI7UWWhQfVto7OiWD"
            style={{ width: "100%", height: "986px", border: "none", borderRadius: "8px" }}
            id="inline-tpTuI7UWWhQfVto7OiWD"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Request Appointment Form Rehman Ali"
            data-height="986"
            data-layout-iframe-id="inline-tpTuI7UWWhQfVto7OiWD"
            data-form-id="tpTuI7UWWhQfVto7OiWD"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Request Appointment Form Rehman Ali"
          />
          <Script src="https://links.360growthlab.com/js/form_embed.js" />
        </div>
      </div>
    </section>
  );
}
