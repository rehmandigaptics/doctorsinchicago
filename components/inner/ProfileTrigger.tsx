"use client";

import type { ReactNode } from "react";
import { DOCTORS } from "@/lib/data";
import { useApp } from "../AppProvider";

/** Opens a doctor's profile popup (no separate profile page). */
export function ProfileTrigger({ id, className = "", label, children }: { id: string; className?: string; label?: string; children: ReactNode }) {
  const { openProfile } = useApp();
  const doctor = DOCTORS.find((d) => d.id === id);
  if (!doctor) return null;
  return <button type="button" onClick={() => openProfile(doctor)} aria-haspopup="dialog" aria-label={label} className={className}>{children}</button>;
}
