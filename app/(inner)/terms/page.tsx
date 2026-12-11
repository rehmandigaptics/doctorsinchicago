import type { Metadata } from "next";
import { Legal } from "@/components/inner/Legal";

export const metadata: Metadata = { title: "Terms & Conditions | DoctorsInChicago", description: "Terms of use for the DoctorsInChicago demonstration website." };

export default function TermsPage() {
  return <Legal title="Terms & Conditions" updated="December 10, 2026" intro="By using this demonstration website you agree to the terms below."
    sections={[
      { id: "demo", title: "Demonstration site", body: ["DoctorsInChicago is a design and development demonstration. All doctors, clinics, reviews, ratings and statistics are fictional."] },
      { id: "medical", title: "Not medical advice", body: ["Content on this site is for general information only and is not medical advice, diagnosis or treatment. Always seek the advice of a licensed clinician.", "In an emergency, call 911 or go to the nearest emergency room."] },
      { id: "use", title: "Acceptable use", body: ["You agree not to misuse the site, attempt to disrupt it, or present its fictional content as real."] },
      { id: "ip", title: "Intellectual property", body: ["Site design, text and imagery are the property of their respective creators and may not be reproduced without permission."] },
      { id: "liability", title: "Limitation of liability", body: ["The site is provided as-is without warranties of any kind. To the fullest extent permitted by law, we are not liable for any loss arising from its use."] },
      { id: "changes", title: "Changes", body: ["These terms may be updated at any time. Continued use of the site means you accept the updated terms."] },
    ]} />;
}
