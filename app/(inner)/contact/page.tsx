import type { Metadata } from "next";
import Script from "next/script";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Crumbs, Kicker } from "@/components/inner/bits";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | DoctorsInChicago",
  description: "Questions about finding a doctor, insurance or listing your practice? Contact the DoctorsInChicago care team.",
};

export default function ContactPage() {
  const cards = [["phone", "Call us", SITE.phone, `tel:${SITE.phone.replace(/\D/g, "")}`], ["mail", "Email", SITE.email, `mailto:${SITE.email}`], ["pin", "Visit", SITE.address, undefined]] as const;
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 pt-[72px] text-white">
        <Photo name="lakefront" priority className="absolute inset-0 opacity-35" sizes="100vw" />
        <div className="container-x relative py-16 lg:py-24" data-reveal="left">
          <Crumbs light trail={[{ label: "Contact us" }]} /><Kicker light>Contact</Kicker>
          <h1 className="font-display max-w-3xl text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.93]">We&apos;re here, <em className="text-teal-300">and we answer.</em></h1>
        </div>
      </section>
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal="left">
            <ul className="divide-y divide-navy-900/10 border-y border-navy-900/15">
              {cards.map(([i, t, v, h]) => (
                <li key={t} className="flex gap-5 py-6"><Icon name={i} className="mt-1 size-7 shrink-0 text-teal-600" strokeWidth={1.3} />
                  <span><span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mute">{t}</span>
                    {h ? <a href={h} className="font-display mt-1 block text-3xl text-navy-900 transition hover:text-teal-700">{v}</a> : <span className="font-display mt-1 block text-3xl text-navy-900">{v}</span>}</span></li>
              ))}
            </ul>
            <div className="mt-8 bg-navy-900 p-7 text-white"><h2 className="font-display text-3xl">Hours</h2>
              <dl className="mt-4 space-y-2 text-sm text-white/75"><div className="flex justify-between"><dt>Monday to Friday</dt><dd>8 AM – 7 PM</dd></div><div className="flex justify-between"><dt>Saturday</dt><dd>9 AM – 3 PM</dd></div><div className="flex justify-between"><dt>Sunday</dt><dd>Closed</dd></div></dl>
              <p className="mt-5 border-t border-white/15 pt-4 text-xs text-white/60">In an emergency, call 911.</p></div>
          </div>
          <div data-reveal="right">
            <h2 className="font-display text-4xl text-navy-900 sm:text-5xl">Send us a message</h2>
            <div className="mt-8">
              <iframe
                src="https://links.360growthlab.com/widget/form/tllNlIRwA3urbtLSz3Bi"
                style={{ width: "100%", height: "490px", border: "none", borderRadius: "8px" }}
                id="inline-tllNlIRwA3urbtLSz3Bi"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Send message Form Rehman Ali"
                data-height="490"
                data-layout-iframe-id="inline-tllNlIRwA3urbtLSz3Bi"
                data-form-id="tllNlIRwA3urbtLSz3Bi"
                data-cookie-consent="true"
                data-cookie-consent-provider="auto"
                title="Send message Form Rehman Ali"
              />
              <Script src="https://links.360growthlab.com/js/form_embed.js" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
