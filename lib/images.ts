/**
 * Central image map. Files live in /public/images. Swap `src` to change a photo site-wide.
 */
export type ImageKey =
  | "aboutTeam" | "lab" | "reception" | "physicianOffice" | "reading" | "lakefront" | "founder" | "heroDoctor" | "exam" | "team" | "skyline" | "mother" | "clinic" | "telehealth"
  | "loop" | "riverNorth" | "lincolnPark" | "goldCoast" | "hydePark" | "wickerPark";

export const withBasePath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const IMAGES: Record<ImageKey, { src: string; alt: string; w: number; h: number }> = {
  aboutTeam: { src: withBasePath("/images/pages/about-team.webp"), alt: "Four doctors and nurses reviewing notes together in a bright Chicago medical office", w: 1536, h: 1024 },
  lab: { src: withBasePath("/images/pages/lab.webp"), alt: "A nurse preparing a blood draw for a patient in a bright clinic lab", w: 1536, h: 1024 },
  reception: { src: withBasePath("/images/pages/reception.webp"), alt: "A patient handing an insurance card to a smiling receptionist at a modern clinic desk", w: 1536, h: 1024 },
  physicianOffice: { src: withBasePath("/images/pages/physician-office.webp"), alt: "A physician working at a laptop in her office with a Chicago skyline view", w: 1536, h: 1024 },
  reading: { src: withBasePath("/images/pages/reading.webp"), alt: "A woman reading on a tablet on a sunlit couch with a cup of tea", w: 1536, h: 1024 },
  lakefront: { src: withBasePath("/images/pages/lakefront.webp"), alt: "Chicago skyline from the Lake Michigan lakefront path in morning light", w: 1536, h: 1024 },
  founder: { src: withBasePath("/images/founder.webp"), alt: "Portrait of Aasim I. Padela, MD, MSc, FACEP, wearing a gray vest and stethoscope", w: 1024, h: 1024 },
  heroDoctor: { src: withBasePath("/images/hero-doctor.png"), alt: "A physician in a white coat standing by a window in a modern Chicago clinic", w: 1024, h: 1280 },
  exam: { src: withBasePath("/images/exam-room.png"), alt: "A doctor and patient talking in a bright, modern exam room", w: 1536, h: 864 },
  team: { src: withBasePath("/images/team.png"), alt: "Three healthcare professionals walking through a clinic corridor", w: 1536, h: 1024 },
  skyline: { src: withBasePath("/images/skyline-golden.png"), alt: "Chicago skyline and river at golden hour", w: 1536, h: 864 },
  mother: { src: withBasePath("/images/mother-child.png"), alt: "A mother holding her toddler in a sunlit Chicago kitchen", w: 1024, h: 1280 },
  clinic: { src: withBasePath("/images/clinic.png"), alt: "Modern medical facility waiting area with natural light", w: 1280, h: 1024 },
  telehealth: { src: withBasePath("/images/telehealth.png"), alt: "Patient attending a video visit with a doctor at home", w: 1280, h: 1024 },
  loop: { src: withBasePath("/images/loop.png"), alt: "The Loop with the elevated L train", w: 1024, h: 1024 },
  riverNorth: { src: withBasePath("/images/river-north.png"), alt: "River North along the Chicago River at dusk", w: 1024, h: 1024 },
  lincolnPark: { src: withBasePath("/images/lincoln-park.png"), alt: "Tree-lined brownstone street in Lincoln Park", w: 1024, h: 1024 },
  goldCoast: { src: withBasePath("/images/gold-coast.png"), alt: "Gold Coast lakefront at sunrise", w: 1024, h: 1024 },
  hydePark: { src: withBasePath("/images/hyde-park.png"), alt: "Gothic university architecture in Hyde Park", w: 1024, h: 1024 },
  wickerPark: { src: withBasePath("/images/wicker-park.png"), alt: "A lively Wicker Park street with a mural", w: 1536, h: 864 },
};
