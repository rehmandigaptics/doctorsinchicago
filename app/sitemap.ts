import type { MetadataRoute } from "next";
import { NEIGHBORHOODS, SPECIALTIES } from "@/lib/data";
import { slugify } from "@/lib/content";

export const dynamic = "force-static";

const BASE = "https://rehmandigaptics.github.io/doctorsinchicago";
const STATIC = ["", "/about", "/doctors", "/specialties", "/services", "/locations", "/insurance", "/appointment", "/for-doctors", "/faqs", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC, ...SPECIALTIES.map((s) => `/specialties/${slugify(s.name)}`), ...NEIGHBORHOODS.map((n) => `/locations/${slugify(n)}`)];
  return paths.map((p) => ({ url: `${BASE}${p}/` }));
}
