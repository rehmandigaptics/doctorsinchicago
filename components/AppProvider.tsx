"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Doctor } from "@/lib/data";
import { DoctorModal } from "./modals/DoctorModal";
import { BookingModal } from "./modals/BookingModal";

export type Filters = {
  query: string; specialty: string; neighborhood: string; insurance: string;
  newPatients: boolean; telehealth: boolean; sort: "soonest" | "rating" | "experience";
};
export const DEFAULT_FILTERS: Filters = { query: "", specialty: "All", neighborhood: "", insurance: "", newPatients: false, telehealth: false, sort: "soonest" };

type Ctx = {
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;
  resetFilters: () => void;
  applyAndScroll: (f: Partial<Filters>) => void;
  openProfile: (d: Doctor) => void;
  openBooking: (d?: Doctor, slot?: string) => void;
};
const C = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(C);
  if (!c) throw new Error("useApp must be used inside AppProvider");
  return c;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [filters, setF] = useState<Filters>(DEFAULT_FILTERS);
  const [profile, setProfile] = useState<Doctor | null>(null);
  const [booking, setBooking] = useState<{ doctor?: Doctor; slot?: string } | null>(null);

  const setFilters = useCallback((f: Partial<Filters>) => setF((p) => ({ ...p, ...f })), []);
  const resetFilters = useCallback(() => setF(DEFAULT_FILTERS), []);
  const applyAndScroll = useCallback((f: Partial<Filters>) => {
    setF((p) => ({ ...p, ...f }));
    requestAnimationFrame(() => document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" }));
  }, []);

  const value = useMemo<Ctx>(() => ({
    filters, setFilters, resetFilters, applyAndScroll,
    openProfile: (d) => setProfile(d),
    openBooking: (d, slot) => { setProfile(null); setBooking({ doctor: d, slot }); },
  }), [filters, setFilters, resetFilters, applyAndScroll]);

  return (
    <C.Provider value={value}>
      {children}
      <DoctorModal doctor={profile} onClose={() => setProfile(null)} />
      <BookingModal state={booking} onClose={() => setBooking(null)} />
    </C.Provider>
  );
}
