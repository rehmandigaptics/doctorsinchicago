import Image from "next/image";
import type { Doctor } from "@/lib/data";
import { withBasePath } from "@/lib/images";

/** Portrait for a doctor: /public/images/doctors/<id>.png */
export function DoctorPhoto({ doctor, className = "", sizes = "(min-width:1280px) 30vw, (min-width:768px) 45vw, 100vw", priority = false }: { doctor: Doctor; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-teal-50 ${className}`}>
      <Image src={withBasePath(doctor.photo ?? `/images/doctors/${doctor.id}.png`)} alt={`Portrait of ${doctor.name}, ${doctor.specialty}`} fill sizes={sizes} priority={priority} className="object-cover object-[50%_18%]" />
    </div>
  );
}
