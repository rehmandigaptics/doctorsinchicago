import Image from "next/image";
import { IMAGES, type ImageKey } from "@/lib/images";

/** Fills its (positioned) parent or the sized box given by className. */
export function Photo({
  name, className = "", priority = false, sizes = "(min-width:1024px) 50vw, 100vw", position = "object-center",
}: { name: ImageKey; className?: string; priority?: boolean; sizes?: string; position?: string }) {
  const img = IMAGES[name];
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-navy-800 ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
    </div>
  );
}
