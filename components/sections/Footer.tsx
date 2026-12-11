import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Header";
import { FOOTER_COLS } from "@/lib/content";
import { withBasePath } from "@/lib/images";

export function Footer({ inner = false }: { inner?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/65">
      <div className="container-x pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo href={inner ? "/" : "#top"} />
            <p className="mt-8 max-w-md text-[15px] leading-relaxed">DoctorsInChicago helps you compare trusted physicians across Chicago by specialty, neighborhood and insurance. Find a doctor who fits your schedule, read verified reviews and request an appointment in minutes.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLS.map((c) => (
              <div key={c.h}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">{c.h}</h3>
                <ul className="mt-5 space-y-3 text-sm">{c.l.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-white">{label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© 2026 DoctorsInChicago. All rights reserved.</p>
          <a href="https://360growthlab.com/" target="_blank" rel="noopener noreferrer" aria-label="Designed and Developed by 360growthlab" className="group flex items-center gap-3 text-white/60 transition hover:text-white">
            <span>Designed and Developed by</span>
            <Image src={withBasePath("/images/360growthlab.png")} alt="360growthlab" width={552} height={146} className="h-6 w-auto opacity-90 transition group-hover:opacity-100" />
          </a>
        </div>
      </div>
      <p aria-hidden className="font-display pointer-events-none -mb-[2.2vw] select-none whitespace-nowrap text-center text-[15.5vw] leading-[0.8] text-white/[0.045]">DoctorsInChicago</p>
    </footer>
  );
}
