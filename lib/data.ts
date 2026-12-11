export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  title: string;
  neighborhood: string;
  rating: number;
  reviews: number;
  years: number;
  next: string;
  nextRank: number;
  acceptingNew: boolean;
  telehealth: boolean;
  languages: string[];
  insurance: string[];
  education: string;
  bio: string;
  tone: number;
  slots: string[];
  photo?: string;
};

export const INSURERS = [
  "Blue Cross Blue Shield of IL",
  "Aetna",
  "Cigna",
  "UnitedHealthcare",
  "Humana",
  "Medicare",
  "Medicaid (IL)",
  "Oscar Health",
];

export const NEIGHBORHOODS = [
  "The Loop",
  "River North",
  "Lincoln Park",
  "Gold Coast",
  "Wicker Park",
  "Hyde Park",
  "Lakeview",
  "West Loop",
];

export const SPECIALTIES = [
  { name: "Primary Care", icon: "stethoscope", count: 412, blurb: "Annual exams, prevention, ongoing care" },
  { name: "Cardiology", icon: "heart", count: 128, blurb: "Heart health, rhythm, blood pressure" },
  { name: "Dermatology", icon: "skin", count: 96, blurb: "Skin checks, acne, eczema, cosmetic" },
  { name: "Pediatrics", icon: "baby", count: 174, blurb: "Newborns through teens" },
  { name: "OB-GYN", icon: "flower", count: 143, blurb: "Women's health and pregnancy" },
  { name: "Orthopedics", icon: "bone", count: 112, blurb: "Joints, spine, sports injuries" },
  { name: "Neurology", icon: "brain", count: 74, blurb: "Migraine, memory, movement" },
  { name: "Psychiatry", icon: "mind", count: 188, blurb: "Therapy and medication management" },
  { name: "Ophthalmology", icon: "eye", count: 67, blurb: "Eye exams, glaucoma, surgery" },
  { name: "Dentistry", icon: "tooth", count: 231, blurb: "Cleanings, braces, restorative" },
  { name: "Gastroenterology", icon: "gut", count: 58, blurb: "Digestive and liver care" },
  { name: "Urgent Care", icon: "bolt", count: 41, blurb: "Same-day treatment, no wait lists" },
] as const;

const slotSets = [
  ["Today 2:30 PM", "Today 4:00 PM", "Tomorrow 9:15 AM", "Tomorrow 11:00 AM"],
  ["Tomorrow 8:30 AM", "Tomorrow 1:45 PM", "Thu 10:00 AM", "Thu 3:15 PM"],
  ["Thu 9:00 AM", "Thu 12:30 PM", "Fri 8:45 AM", "Fri 2:00 PM"],
  ["Today 5:15 PM", "Tomorrow 10:30 AM", "Fri 9:30 AM", "Mon 11:15 AM"],
];

// Fictional demonstration profiles. Not real clinicians.
export const DOCTORS: Doctor[] = [
  { id: "aasim-padela", name: "Dr. Aasim I. Padela", specialty: "Emergency Medicine", title: "MD, MSc, FACEP", neighborhood: "Chicago", rating: 5.0, reviews: 120, years: 20, next: "Today 3:15 PM", nextRank: 0, acceptingNew: true, telehealth: true, languages: ["English"], insurance: ["Blue Cross Blue Shield of IL", "Aetna", "Cigna", "Medicare"], education: "MD, MSc", bio: "Dr. Padela leads II&M's work at the intersection of Islam, medicine, and bioethics — advancing research, education, and consultation that strengthen compassionate, evidence-informed care.", tone: 0, slots: slotSets[0], photo: "/images/founder.webp" },
  { id: "amara-okafor", name: "Dr. Amara Okafor", specialty: "Primary Care", title: "Internal Medicine", neighborhood: "River North", rating: 4.9, reviews: 482, years: 14, next: "Today 2:30 PM", nextRank: 0, acceptingNew: true, telehealth: true, languages: ["English", "Igbo"], insurance: ["Blue Cross Blue Shield of IL", "Aetna", "Cigna", "Medicare"], education: "Northwestern Feinberg School of Medicine", bio: "Dr. Okafor builds long-term relationships with patients, focusing on preventive care, chronic condition management and unhurried 40-minute first visits.", tone: 0, slots: slotSets[0] },
  { id: "daniel-reyes", name: "Dr. Daniel Reyes", specialty: "Cardiology", title: "Interventional Cardiologist", neighborhood: "The Loop", rating: 4.8, reviews: 351, years: 19, next: "Tomorrow 9:15 AM", nextRank: 1, acceptingNew: true, telehealth: false, languages: ["English", "Spanish"], insurance: ["Aetna", "UnitedHealthcare", "Medicare", "Humana"], education: "University of Chicago Pritzker School of Medicine", bio: "A board-certified cardiologist who pairs advanced imaging with plain-spoken guidance on heart disease, hypertension and cholesterol.", tone: 1, slots: slotSets[1] },
  { id: "priya-nair", name: "Dr. Priya Nair", specialty: "Dermatology", title: "Medical & Cosmetic Dermatology", neighborhood: "Lincoln Park", rating: 4.9, reviews: 618, years: 11, next: "Today 4:00 PM", nextRank: 0, acceptingNew: true, telehealth: true, languages: ["English", "Hindi", "Malayalam"], insurance: ["Blue Cross Blue Shield of IL", "Cigna", "Oscar Health"], education: "Rush Medical College", bio: "Specializes in skin cancer screening, acne and eczema, with same-week appointments for urgent spots and rashes.", tone: 2, slots: slotSets[3] },
  { id: "marcus-bell", name: "Dr. Marcus Bell", specialty: "Pediatrics", title: "General Pediatrician", neighborhood: "Hyde Park", rating: 5.0, reviews: 297, years: 9, next: "Tomorrow 8:30 AM", nextRank: 1, acceptingNew: true, telehealth: true, languages: ["English"], insurance: ["Medicaid (IL)", "Blue Cross Blue Shield of IL", "Aetna", "UnitedHealthcare"], education: "Loyola Stritch School of Medicine", bio: "Parents love Dr. Bell's calm manner. He cares for newborns through college-age patients and offers evening telehealth visits.", tone: 3, slots: slotSets[1] },
  { id: "elena-kowalski", name: "Dr. Elena Kowalski", specialty: "OB-GYN", title: "Obstetrics & Gynecology", neighborhood: "Gold Coast", rating: 4.8, reviews: 524, years: 17, next: "Thu 9:00 AM", nextRank: 2, acceptingNew: false, telehealth: true, languages: ["English", "Polish"], insurance: ["Blue Cross Blue Shield of IL", "Cigna", "Aetna", "Humana"], education: "University of Illinois College of Medicine", bio: "Provides prenatal care, deliveries and gynecologic surgery with a team approach and generous time for questions.", tone: 4, slots: slotSets[2] },
  { id: "samuel-park", name: "Dr. Samuel Park", specialty: "Orthopedics", title: "Sports Medicine Surgeon", neighborhood: "West Loop", rating: 4.7, reviews: 233, years: 13, next: "Tomorrow 1:45 PM", nextRank: 1, acceptingNew: true, telehealth: false, languages: ["English", "Korean"], insurance: ["UnitedHealthcare", "Aetna", "Cigna", "Medicare"], education: "Northwestern Feinberg School of Medicine", bio: "Treats athletes and weekend warriors, favoring non-surgical recovery plans first and minimally invasive repair when needed.", tone: 5, slots: slotSets[1] },
  { id: "naomi-feldman", name: "Dr. Naomi Feldman", specialty: "Psychiatry", title: "Adult Psychiatry", neighborhood: "Lakeview", rating: 4.9, reviews: 389, years: 12, next: "Today 5:15 PM", nextRank: 0, acceptingNew: true, telehealth: true, languages: ["English", "Hebrew"], insurance: ["Blue Cross Blue Shield of IL", "Aetna", "Oscar Health", "Cigna"], education: "Rush Medical College", bio: "Offers anxiety, depression and ADHD care through video visits or in person, with collaborative therapy referrals.", tone: 0, slots: slotSets[3] },
  { id: "tomas-alvarez", name: "Dr. Tomás Alvarez", specialty: "Neurology", title: "Headache & Movement Disorders", neighborhood: "The Loop", rating: 4.8, reviews: 176, years: 16, next: "Fri 8:45 AM", nextRank: 3, acceptingNew: true, telehealth: true, languages: ["English", "Spanish"], insurance: ["Medicare", "Aetna", "UnitedHealthcare"], education: "University of Chicago Pritzker School of Medicine", bio: "Focuses on migraine, Parkinson's and memory concerns, translating complex diagnoses into clear next steps.", tone: 2, slots: slotSets[2] },
  { id: "grace-liu", name: "Dr. Grace Liu", specialty: "Ophthalmology", title: "Comprehensive Eye Care", neighborhood: "Wicker Park", rating: 4.9, reviews: 412, years: 10, next: "Tomorrow 11:00 AM", nextRank: 1, acceptingNew: true, telehealth: false, languages: ["English", "Mandarin"], insurance: ["Cigna", "Blue Cross Blue Shield of IL", "Humana"], education: "Loyola Stritch School of Medicine", bio: "Provides routine eye exams, glaucoma monitoring and cataract surgery in a calm, modern clinic.", tone: 3, slots: slotSets[0] },
  { id: "jamal-washington", name: "Dr. Jamal Washington", specialty: "Primary Care", title: "Family Medicine", neighborhood: "Hyde Park", rating: 4.8, reviews: 540, years: 15, next: "Tomorrow 10:30 AM", nextRank: 1, acceptingNew: true, telehealth: true, languages: ["English"], insurance: ["Medicaid (IL)", "Medicare", "Blue Cross Blue Shield of IL", "UnitedHealthcare"], education: "Howard University College of Medicine", bio: "A family physician who cares for patients of every age and is known for community health work on the South Side.", tone: 4, slots: slotSets[3] },
  { id: "sofia-marino", name: "Dr. Sofia Marino", specialty: "Gastroenterology", title: "Digestive Health", neighborhood: "Gold Coast", rating: 4.7, reviews: 208, years: 18, next: "Thu 12:30 PM", nextRank: 2, acceptingNew: true, telehealth: true, languages: ["English", "Italian"], insurance: ["Aetna", "Cigna", "UnitedHealthcare", "Oscar Health"], education: "University of Illinois College of Medicine", bio: "Treats IBS, reflux and inflammatory bowel disease, and performs screening colonoscopies with same-month availability.", tone: 5, slots: slotSets[2] },
  { id: "ethan-brooks", name: "Dr. Ethan Brooks", specialty: "Urgent Care", title: "Emergency & Urgent Medicine", neighborhood: "River North", rating: 4.6, reviews: 861, years: 8, next: "Today 2:30 PM", nextRank: 0, acceptingNew: true, telehealth: true, languages: ["English", "French"], insurance: ["Blue Cross Blue Shield of IL", "Aetna", "Cigna", "UnitedHealthcare", "Humana"], education: "Northwestern Feinberg School of Medicine", bio: "Handles sprains, infections and minor injuries the same day, with open slots seven days a week.", tone: 1, slots: slotSets[0] },
];

export const SERVICES = [
  { title: "Same-day visits", text: "Real-time openings from clinics across the city, confirmed in minutes.", icon: "clock" },
  { title: "Video visits", text: "See a licensed Illinois physician from home, often within the hour.", icon: "video" },
  { title: "Preventive screenings", text: "Annual physicals, labs, mammograms and colonoscopies, scheduled together.", icon: "shield" },
  { title: "Mental health", text: "Psychiatrists and therapists who take your insurance and your calendar.", icon: "mind" },
  { title: "Women's & family care", text: "Prenatal, pediatric and adult care within the same trusted network.", icon: "flower" },
  { title: "Specialist referrals", text: "Move from primary care to a specialist without calling around.", icon: "stethoscope" },
] as const;

export const LOCATIONS = [
  { name: "The Loop", doctors: 342, note: "Downtown clinics by the L" },
  { name: "River North", doctors: 276, note: "Specialty and urgent care hub" },
  { name: "Lincoln Park", doctors: 238, note: "Family and pediatric practices" },
  { name: "Gold Coast", doctors: 194, note: "Boutique and concierge medicine" },
  { name: "Hyde Park", doctors: 167, note: "University-affiliated physicians" },
  { name: "Wicker Park", doctors: 121, note: "Independent, community clinics" },
] as const;

export const STEPS = [
  { title: "Search", text: "Pick a specialty, neighborhood and insurance plan. We filter to doctors who fit." },
  { title: "Compare", text: "Read verified reviews, see real availability, and check credentials side by side." },
  { title: "Book", text: "Request a time in under a minute. No phone tag, no hold music." },
  { title: "Show up", text: "Get reminders, forms ahead of time, and a clinic that already expects you." },
];

export const FAQS = [
  { q: "Is DoctorsInChicago free for patients?", a: "Yes. Searching, comparing and requesting appointments is always free. You only pay your provider's normal copay or fee." },
  { q: "How do I know a doctor takes my insurance?", a: "Use the insurance filter to see only doctors in your network. We recommend confirming your plan with the clinic when your appointment is booked." },
  { q: "Can I get a same-day appointment?", a: "Many clinics release same-day slots. Filter by availability to see openings today, or choose urgent care for immediate needs." },
  { q: "Are the reviews verified?", a: "Reviews can only be left by patients who completed an appointment through the platform." },
  { q: "Is this site for emergencies?", a: "No. If you are experiencing a medical emergency, call 911 or go to the nearest emergency room." },
  { q: "How do I list my practice?", a: "Healthcare professionals can request a listing from the section above. Our team verifies licensure before profiles go live." },
];

export const NAV = [
  { label: "Find a Doctor", href: "/doctors" },
  { label: "Specialties", href: "/specialties" },
  { label: "Locations", href: "/locations" },
  { label: "Insurance", href: "/insurance" },
  { label: "Patient Stories", href: "#stories" },
  { label: "For Providers", href: "/for-doctors" },
];
