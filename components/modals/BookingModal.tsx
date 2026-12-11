"use client";

import { useState, type FormEvent } from "react";
import { DOCTORS, INSURERS, type Doctor } from "@/lib/data";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";

type State = { doctor?: Doctor; slot?: string } | null;

export function BookingModal({ state, onClose }: { state: State; onClose: () => void }) {
  return (
    <Dialog open={!!state} onClose={onClose} label="Request an appointment">
      {state && <Form key={`${state.doctor?.id ?? "any"}-${state.slot ?? ""}`} state={state} onClose={onClose} />}
    </Dialog>
  );
}

const field = "mt-1.5 w-full border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-500";

function Form({ state, onClose }: { state: NonNullable<State>; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [doctorId, setDoctorId] = useState(state.doctor?.id ?? "");
  const doctor = DOCTORS.find((d) => d.id === doctorId);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err: Record<string, string> = {};
    if (!String(f.get("name")).trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) err.email = "Enter a valid email address.";
    if (String(f.get("phone")).replace(/\D/g, "").length < 10) err.phone = "Enter a 10-digit phone number.";
    setErrors(err);
    if (!Object.keys(err).length) setDone(true); // Frontend demo only: nothing is sent anywhere.
  }

  if (done) {
    return (
      <div className="p-10 text-center">
        <div className="mx-auto grid size-16 place-items-center bg-teal-50 text-teal-600"><Icon name="check" className="size-8" strokeWidth={2} /></div>
        <h3 className="font-display mt-5 text-3xl text-navy-900">Request received</h3>
        <p className="mx-auto mt-3 max-w-sm text-mute">
          {doctor ? `${doctor.name}'s office` : "A care coordinator"} will confirm {state.slot ? `your ${state.slot} visit` : "your appointment"} shortly. This is a demonstration; no data was sent.
        </p>
        <button onClick={onClose} className="btn btn-primary mt-7">Done</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="p-6 sm:p-9">
      <p className="text-sm font-medium text-teal-600">Request appointment</p>
      <h3 className="font-display mt-1 text-3xl text-navy-900">{doctor ? doctor.name : "Tell us what you need"}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium sm:col-span-2">Doctor
          <select name="doctor" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className={field}>
            <option value="">Any available doctor</option>
            {DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Full name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="text-sm font-medium">Phone
          <input name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} />
          {errors.phone && <span className="mt-1 block text-xs text-red-600">{errors.phone}</span>}
        </label>
        <label className="text-sm font-medium sm:col-span-2">Email
          <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} />
          {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
        </label>
        <label className="text-sm font-medium">Preferred time
          <select name="slot" defaultValue={state.slot ?? ""} className={field}>
            <option value="">First available</option>
            {(doctor?.slots ?? ["Today", "Tomorrow", "This week"]).map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Insurance
          <select name="insurance" className={field}>
            <option value="">Select plan</option>
            {INSURERS.map((i) => <option key={i}>{i}</option>)}<option>Self-pay</option>
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">Reason for visit (optional)
          <textarea name="reason" rows={3} className={field} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary btn-lg btn-block mt-6">Send request <Icon name="arrow" className="btn-arrow size-4" /></button>
      <p className="mt-3 text-center text-xs text-mute">Not for emergencies. Call 911 if you need urgent help.</p>
    </form>
  );
}
