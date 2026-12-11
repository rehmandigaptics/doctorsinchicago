"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV } from "@/lib/data";
import { INNER_NAV } from "@/lib/content";
import { Icon } from "../ui/Icon";

export function Logo({ className = "", href = "#top" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={`flex items-center gap-3 ${className}`} aria-label="DoctorsInChicago home">
      <span className="relative grid size-9 place-items-center border border-white/40">
        <svg viewBox="0 0 24 24" className="size-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square"><path d="M12 4v16M4 12h16" /></svg>
        <span className="absolute -right-1 -top-1 size-2 bg-clay" />
      </span>
      <span className="font-display text-[1.65rem] leading-none text-white">Doctors<em className="text-teal-300">In</em>Chicago</span>
    </Link>
  );
}

export function Header({ inner = false }: { inner?: boolean }) {
  const links = inner ? INNER_NAV : NAV;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 bg-navy-950 transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)]" : ""}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-8">
        <Logo href={inner ? "/" : "#top"} />
        <nav aria-label="Primary" className="hidden items-center gap-9 xl:flex">
          {links.map((n) => (
            <Link key={n.href} href={n.href} className="group relative text-[13px] font-medium tracking-wide text-white/70 transition hover:text-white">
              {n.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-teal-300 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/for-doctors" className="hidden text-[13px] font-medium text-white/70 transition hover:text-white md:block xl:hidden">For providers</Link>
          <Link href="/appointment" className="btn btn-light btn-sm hidden sm:inline-flex">Request Appointment <Icon name="arrow" className="btn-arrow size-4" /></Link>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" className="grid size-11 place-items-center border border-white/25 text-white xl:hidden">
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-x flex flex-col border-t border-white/10 pb-6 xl:hidden">
          {links.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-white/10 py-4 text-white">
              <span className="text-xs text-teal-300">0{i + 1}</span><span className="font-display text-3xl">{n.label}</span>
            </Link>
          ))}
          <Link href="/appointment" onClick={() => setOpen(false)} className="btn btn-light btn-lg btn-block mt-6">Request Appointment</Link>
        </nav>
      )}
    </header>
  );
}
