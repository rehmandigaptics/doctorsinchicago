import type { Metadata } from "next";
import { Legal } from "@/components/inner/Legal";

export const metadata: Metadata = { title: "Privacy Policy | DoctorsInChicago", description: "How the DoctorsInChicago demonstration site handles information, including its third-party forms." };

export default function PrivacyPage() {
  return <Legal title="Privacy Policy" updated="December 10, 2026" intro="DoctorsInChicago is a frontend demonstration. This policy explains, in plain language, what the site does and does not do with information."
    sections={[
      { id: "overview", title: "Overview", body: ["This website is a demonstration of a doctor-directory interface. It uses fictional doctors and clinics and does not provide medical services.", "Because it is a frontend only, there is no backend, database or account system behind it."] },
      { id: "forms", title: "Forms and information you enter", body: ["The contact and appointment pages embed forms and scripts provided by 360growthlab.com. Information you submit through either form is sent to that provider and handled under its privacy practices.", "Please do not enter real health information or sensitive personal data into any form on this demonstration site."] },
      { id: "cookies", title: "Cookies and analytics", body: ["This demonstration does not run its own advertising or analytics scripts. The embedded contact and appointment forms use the provider's cookie-consent settings and may use cookies; see the provider's privacy practices for details."] },
      { id: "third", title: "Third-party links", body: ["Some links, such as the developer credit in the footer, lead to external sites that have their own privacy practices."] },
      { id: "children", title: "Children", body: ["The site is not directed to children under 13 and does not knowingly collect information from them."] },
      { id: "contact", title: "Contact", body: ["Questions about this policy can be sent through the contact page. Contact details on this site are fictional."] },
    ]} />;
}
