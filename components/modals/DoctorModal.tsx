"use client";

import type { Doctor } from "@/lib/data";
import { Dialog } from "../ui/Dialog";
import { DoctorPhoto } from "../ui/DoctorPhoto";
import { Icon } from "../ui/Icon";

export function DoctorModal({ doctor, onClose }: { doctor: Doctor | null; onClose: () => void }) {
  return (
    <Dialog open={!!doctor} onClose={onClose} label={doctor ? `${doctor.name} profile` : "Doctor profile"} wide>
      {doctor && (
        <div className="grid md:grid-cols-[260px_1fr]">
          <DoctorPhoto doctor={doctor} sizes="(min-width:768px) 260px, 100vw" className="h-64 md:h-full md:min-h-[460px]" />
          <div className="p-6 sm:p-8">
            <p className="text-sm font-medium text-teal-600">{doctor.specialty}</p>
            <h3 className="font-display mt-1 text-3xl text-navy-900">{doctor.name}</h3>
            <p className="mt-1 text-mute">{doctor.title} · {doctor.neighborhood}, Chicago</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="flex items-center gap-1.5 font-medium"><Icon name="star" className="size-4 fill-amber-400 text-amber-400" />{doctor.rating.toFixed(1)} <span className="font-normal text-mute">({doctor.reviews} reviews)</span></span>
              <span className="text-mute">{doctor.years} years experience</span>
              {doctor.telehealth && <span className="flex items-center gap-1 text-teal-600"><Icon name="video" className="size-4" />Video visits</span>}
            </div>
            <p className="mt-5 leading-relaxed text-mute">{doctor.bio}</p>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="font-medium text-navy-900">Education</dt><dd className="mt-1 text-mute">{doctor.education}</dd></div>
              <div><dt className="font-medium text-navy-900">Languages</dt><dd className="mt-1 text-mute">{doctor.languages.join(", ")}</dd></div>
              <div className="sm:col-span-2"><dt className="font-medium text-navy-900">Accepted insurance</dt>
                <dd className="mt-2 flex flex-wrap gap-2">{doctor.insurance.map((i) => <span key={i} className="bg-teal-50 px-3 py-1 text-xs text-teal-700">{i}</span>)}</dd></div>
            </dl>
          </div>
        </div>
      )}
    </Dialog>
  );
}
