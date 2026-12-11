import { DOCTORS, LOCATIONS, NEIGHBORHOODS, SPECIALTIES, type Doctor } from "./data";
import type { ImageKey } from "./images";

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const SITE = {
  name: "DoctorsInChicago",
  phone: "(123) 456-7890",
  email: "care@doctorsinchicago.example",
  address: "Chicago",
  demo: "Fictional demonstration data",
};

/* ───────── Navigation for inner pages ───────── */
export const INNER_NAV = [
  { label: "Find a Doctor", href: "/doctors" },
  { label: "Specialties", href: "/specialties" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Insurance", href: "/insurance" },
  { label: "For Doctors", href: "/for-doctors" },
];

export const FOOTER_COLS = [
  { h: "Patients", l: [["Find a doctor", "/doctors"], ["Specialties", "/specialties"], ["Insurance", "/insurance"], ["Request an appointment", "/appointment"]] },
  { h: "Providers", l: [["For doctors", "/for-doctors"], ["Services", "/services"]] },
  { h: "Company", l: [["About us", "/about"], ["FAQs", "/faqs"], ["Contact us", "/contact"], ["Locations", "/locations"]] },
  { h: "Legal", l: [["Privacy policy", "/privacy"], ["Terms & conditions", "/terms"]] },
] as const;

/* ───────── Doctors ───────── */
export const doctorById = (id: string): Doctor | undefined => DOCTORS.find((d) => d.id === id);
export const doctorsInSpecialty = (name: string) => DOCTORS.filter((d) => d.specialty === name);
export const doctorsInHood = (name: string) => DOCTORS.filter((d) => d.neighborhood === name);

/* ───────── Specialty detail ───────── */
type SpecDetail = { lead: string; conditions: string[]; procedures: string[]; whenToSee: string[]; firstVisit: string };
export const SPECIALTY_DETAIL: Record<string, SpecDetail> = {
  "Primary Care": { lead: "Your long-term medical home: prevention, diagnosis and coordination of everything else.", conditions: ["High blood pressure", "Type 2 diabetes", "Thyroid disorders", "Asthma", "Fatigue and sleep problems", "Seasonal illness"], procedures: ["Annual physicals", "Vaccinations", "Lab ordering", "Chronic care plans"], whenToSee: ["You do not have a regular doctor", "You are due for a yearly check-up", "A symptom is new or lingering"], firstVisit: "Plan on 40 to 60 minutes. Bring medication names, past records and the questions you have been saving up." },
  Cardiology: { lead: "Heart and vascular specialists who pair advanced imaging with plain-spoken guidance.", conditions: ["Hypertension", "High cholesterol", "Arrhythmia", "Heart failure", "Coronary disease", "Chest pain"], procedures: ["Echocardiogram", "Stress testing", "Holter monitoring", "Cardiac imaging"], whenToSee: ["Chest discomfort or shortness of breath", "Family history of early heart disease", "Palpitations or dizziness"], firstVisit: "Expect an ECG and a review of family history. Your cardiologist will outline any further tests before you leave." },
  Dermatology: { lead: "Medical and cosmetic skin care, from annual mole checks to stubborn eczema.", conditions: ["Acne", "Eczema and psoriasis", "Skin cancer screening", "Rosacea", "Hair and nail concerns", "Rashes"], procedures: ["Full-body skin exams", "Biopsies", "Phototherapy", "Cosmetic treatments"], whenToSee: ["A mole has changed", "A rash lasts more than two weeks", "Over-the-counter products are not working"], firstVisit: "Arrive without makeup or nail polish. A full skin check usually takes about 20 minutes." },
  Pediatrics: { lead: "Warm, thorough care for newborns, children and teens, and the parents who love them.", conditions: ["Ear infections", "Asthma and allergies", "Growth and development", "ADHD", "Fevers", "Childhood rashes"], procedures: ["Well-child visits", "Immunizations", "School and sports physicals", "Developmental screening"], whenToSee: ["Routine well-child visits", "Fever in an infant", "Concerns about growth or behavior"], firstVisit: "Bring your child's immunization record and any growth notes. Ask about after-hours advice lines." },
  "OB-GYN": { lead: "Women's health across every stage, from preventive care through pregnancy and menopause.", conditions: ["Prenatal care", "Menstrual disorders", "Endometriosis", "PCOS", "Menopause", "Fertility concerns"], procedures: ["Annual exams", "Pap and HPV screening", "Prenatal ultrasound", "Contraception counseling"], whenToSee: ["You are planning or expecting a pregnancy", "Painful or irregular periods", "It has been over a year since a well-woman exam"], firstVisit: "Note the first day of your last period and bring a list of medications. Visits are unhurried and private." },
  Orthopedics: { lead: "Bone, joint and sports-injury specialists focused on getting you moving again.", conditions: ["Knee and hip pain", "Rotator cuff injuries", "Fractures", "Back pain", "Arthritis", "Sports injuries"], procedures: ["Joint injections", "Bracing and casting", "Imaging review", "Surgical consultation"], whenToSee: ["Pain limits your daily activity", "A joint feels unstable", "An injury is not healing"], firstVisit: "Wear comfortable clothing and bring any recent imaging. Many plans start with physical therapy before surgery." },
  Neurology: { lead: "Specialists in the brain and nervous system, from migraine to memory.", conditions: ["Migraine", "Epilepsy", "Parkinson's disease", "Multiple sclerosis", "Neuropathy", "Memory changes"], procedures: ["EEG", "Nerve conduction studies", "Migraine management", "Cognitive screening"], whenToSee: ["Frequent or severe headaches", "Numbness, tremor or weakness", "Memory changes that worry you"], firstVisit: "Keep a short symptom diary beforehand. The exam includes simple strength, reflex and memory checks." },
  Psychiatry: { lead: "Compassionate evaluation, therapy and medication management for mental health.", conditions: ["Anxiety", "Depression", "ADHD", "Bipolar disorder", "PTSD", "Sleep disorders"], procedures: ["Diagnostic evaluation", "Medication management", "Psychotherapy", "Telehealth follow-ups"], whenToSee: ["Mood or worry is affecting daily life", "Sleep or focus has changed", "You want a second opinion on treatment"], firstVisit: "The first visit is a conversation, usually 50 to 60 minutes. Nothing is decided until you are ready." },
  Ophthalmology: { lead: "Complete eye care, from vision exams to surgery for cataracts and glaucoma.", conditions: ["Cataracts", "Glaucoma", "Dry eye", "Macular degeneration", "Diabetic eye disease", "Refractive error"], procedures: ["Comprehensive eye exam", "Retinal imaging", "Cataract surgery", "Laser treatment"], whenToSee: ["Blurred or changing vision", "Eye pain or redness", "Diabetes or a family history of eye disease"], firstVisit: "Your pupils may be dilated, so bring sunglasses and arrange a ride if you can." },
  Dentistry: { lead: "General, cosmetic and restorative dentistry from practices that respect your time.", conditions: ["Cavities", "Gum disease", "Crooked teeth", "Tooth sensitivity", "Missing teeth", "Teeth grinding"], procedures: ["Cleanings and exams", "Fillings and crowns", "Orthodontics", "Whitening"], whenToSee: ["Twice-yearly cleanings", "Tooth pain or bleeding gums", "You want a straighter or brighter smile"], firstVisit: "Expect X-rays, a cleaning and a clear written plan with costs before any treatment begins." },
  Gastroenterology: { lead: "Digestive and liver specialists who make screening and diagnosis straightforward.", conditions: ["Acid reflux", "IBS and IBD", "Celiac disease", "Liver disease", "Gallbladder issues", "Colon polyps"], procedures: ["Colonoscopy", "Upper endoscopy", "Liver assessments", "Nutrition guidance"], whenToSee: ["You are 45 or older and due for screening", "Persistent heartburn or bloating", "Changes in bowel habits"], firstVisit: "Bring a list of foods and symptoms you have noticed. Screening prep instructions are given in advance." },
  "Urgent Care": { lead: "Same-day treatment for problems that cannot wait but are not emergencies.", conditions: ["Sprains and strains", "Minor cuts", "Infections", "Flu and COVID-19", "Rashes", "Minor burns"], procedures: ["X-rays", "Stitches", "Rapid testing", "IV fluids"], whenToSee: ["You need care today", "Your regular office is closed", "It is not a life-threatening emergency"], firstVisit: "Walk-ins are welcome and most visits last under an hour. For chest pain or severe injury, call 911." },
};

/* ───────── Location detail ───────── */
type LocDetail = { image: ImageKey; blurb: string; transit: string; parking: string; character: string[]; hours: string };
export const LOCATION_DETAIL: Record<string, LocDetail> = {
  "The Loop": { image: "loop", blurb: "Chicago's downtown core puts specialists within a short walk of nearly every L line.", transit: "Blue, Brown, Green, Orange, Pink, Purple and Red lines; Metra at Union and Ogilvie.", parking: "Validated garages along Wacker and Madison.", character: ["Lunch-hour appointments", "Cardiology and executive health", "Walkable from every L line"], hours: "Mon to Fri, 7 AM to 7 PM" },
  "River North": { image: "riverNorth", blurb: "A hub for specialty practices and urgent care, between the river and the Magnificent Mile.", transit: "Brown and Purple lines at Chicago, Red line at Chicago and Grand.", parking: "Street parking and several valet-friendly buildings.", character: ["Urgent and same-day care", "Multi-specialty practices", "Late evening hours"], hours: "Mon to Sat, 7 AM to 8 PM" },
  "Lincoln Park": { image: "lincolnPark", blurb: "Leafy streets and family-focused practices a short stroll from the park and zoo.", transit: "Brown line at Armitage and Diversey, Red line at Fullerton.", parking: "Permit-free blocks on weekdays, garage options on Clark.", character: ["Pediatrics and family medicine", "Dermatology and wellness", "Stroller-friendly offices"], hours: "Mon to Sat, 8 AM to 6 PM" },
  "Gold Coast": { image: "goldCoast", blurb: "Boutique and concierge-style medicine along the lakefront, with generous appointment lengths.", transit: "Red line at Clark and Division, plus the 151 and 36 buses.", parking: "Valet and garage parking in most medical buildings.", character: ["Concierge-style visits", "Gastroenterology and cosmetic care", "Unhurried 60-minute slots"], hours: "Mon to Fri, 8 AM to 6 PM" },
  "Hyde Park": { image: "hydePark", blurb: "University-affiliated physicians, research-informed care and a close-knit community.", transit: "Metra Electric at 55th–56th–57th, plus the 6 and 55 buses.", parking: "Campus-area lots and metered street parking.", character: ["Academic specialists", "Second-opinion consults", "Community clinics nearby"], hours: "Mon to Fri, 8 AM to 5 PM" },
  "Wicker Park": { image: "wickerPark", blurb: "Independent community clinics with an easygoing feel and many bilingual physicians.", transit: "Blue line at Damen, plus the 56 and 72 buses.", parking: "Street parking and bike corrals everywhere.", character: ["Independent practices", "Bilingual care", "Sliding-scale options"], hours: "Mon to Sat, 9 AM to 6 PM" },
  Lakeview: { image: "lakefront", blurb: "Neighborhood clinics near Wrigleyville and the lakefront, with strong mental-health options.", transit: "Red line at Belmont and Addison, Brown line at Southport.", parking: "Street parking with weekday restrictions.", character: ["Mental health and therapy", "Primary care", "Friendly walk-in hours"], hours: "Mon to Sat, 8 AM to 7 PM" },
  "West Loop": { image: "clinic", blurb: "Modern buildings and fast-growing practices in Chicago's restaurant-row district.", transit: "Green and Pink lines at Morgan and Ashland, Blue line at UIC–Halsted.", parking: "Surface lots and garages near Fulton Market.", character: ["Modern, tech-forward clinics", "Same-week availability", "Easy access from the expressways"], hours: "Mon to Fri, 7 AM to 7 PM" },
};

export const locationCount = (name: string) => LOCATIONS.find((l) => l.name === name)?.doctors ?? 60 + (name.length * 7) % 40;
export const specialtyBySlug = (slug: string) => SPECIALTIES.find((s) => slugify(s.name) === slug);
export const hoodBySlug = (slug: string) => NEIGHBORHOODS.find((n) => slugify(n) === slug);

/* ───────── About ───────── */
export const VALUES = [
  { icon: "shield", title: "Verified, not vague", text: "Every listed clinician has licensure and board status checked by a human before a profile goes live." },
  { icon: "clock", title: "Respect for time", text: "Real availability, clear next steps and no phone tag. Booking should take a minute, not an afternoon." },
  { icon: "heart", title: "Care before commerce", text: "Patients never pay to search. Listings are ranked by fit and availability, never by who pays most." },
  { icon: "users", title: "Built for every neighborhood", text: "From the Loop to Hyde Park, we want a trusted doctor to be a short ride away for every Chicagoan." },
] as const;

export const MILESTONES = [
  ["2021", "A weekend project", "Two friends frustrated by a six-week wait for a specialist start a spreadsheet of Chicago doctors."],
  ["2022", "First 100 clinics", "The directory opens to the public across six neighborhoods."],
  ["2024", "Verified reviews", "Reviews are limited to patients who completed an appointment."],
  ["2026", "1,800 doctors", "The network covers eight neighborhoods and a dozen specialties."],
] as const;

export const TEAM = [
  { name: "Elena Marsh", role: "Co-founder & CEO", doctor: "priya-nair" },
  { name: "Dr. Samuel Ortiz", role: "Chief Medical Advisor", doctor: "daniel-reyes" },
  { name: "Maya Chen", role: "Head of Design", doctor: "naomi-feldman" },
  { name: "Jordan Alvarez", role: "Director, Partnerships", doctor: "ethan-brooks" },
] as const;

/* ───────── Services (full page) ───────── */
export const SERVICE_DETAIL = [
  { slug: "same-day-visits", title: "Same-day visits", icon: "clock", lead: "Real-time openings from clinics across the city, confirmed in minutes.", points: ["Filter by openings today", "Walk-in urgent care options", "Instant confirmation requests"], filters: { sort: "soonest" } },
  { slug: "video-visits", title: "Video visits", icon: "video", lead: "See a licensed Illinois physician from home, often within the hour.", points: ["Secure video from any device", "Prescriptions sent to your pharmacy", "Follow-ups without the commute"], filters: { telehealth: "1" } },
  { slug: "preventive", title: "Preventive screenings", icon: "shield", lead: "Annual physicals, labs, mammograms and colonoscopies, scheduled together.", points: ["Age-based screening reminders", "Bundled lab and imaging visits", "Clear explanations of results"], filters: { specialty: "Primary Care" } },
  { slug: "mental-health", title: "Mental health", icon: "mind", lead: "Psychiatrists and therapists who take your insurance and your calendar.", points: ["Evening and weekend slots", "Medication management", "In-person or video"], filters: { specialty: "Psychiatry" } },
  { slug: "womens-family", title: "Women's & family care", icon: "flower", lead: "Prenatal, pediatric and adult care within the same trusted network.", points: ["Prenatal and postpartum care", "Pediatricians accepting new patients", "Care for every generation"], filters: { specialty: "OB-GYN" } },
  { slug: "referrals", title: "Specialist referrals", icon: "stethoscope", lead: "Move from primary care to a specialist without calling around.", points: ["Shared visit summaries", "Referral requests in one tap", "Specialists in your plan"], filters: { specialty: "Cardiology" } },
] as const;

/* ───────── Insurance detail ───────── */
export const INSURER_NOTES: Record<string, string> = {
  "Blue Cross Blue Shield of IL": "Illinois' largest commercial plan family. PPO and HMO networks are widely accepted.",
  Aetna: "Employer and individual plans, including many Medicare Advantage options.",
  Cigna: "Strong coverage for telehealth and behavioral health services.",
  UnitedHealthcare: "Commercial and Medicare plans with broad specialist coverage.",
  Humana: "Primarily Medicare Advantage, with a focus on preventive care.",
  Medicare: "Federal coverage for adults 65+ and some younger people with disabilities.",
  "Medicaid (IL)": "Illinois' state coverage program. Confirm your managed-care plan with the clinic.",
  "Oscar Health": "Marketplace plans with built-in virtual care and easy online tools.",
};

export const INSURANCE_STEPS = [
  { title: "Find your plan name", text: "It is printed on the front of your insurance card, usually near your member ID." },
  { title: "Filter by plan", text: "Choose your insurer in the doctor search to see only clinicians who list it." },
  { title: "Confirm with the clinic", text: "Networks change. We recommend a quick confirmation when you request your appointment." },
];
