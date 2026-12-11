import { AppProvider } from "@/components/AppProvider";
import { Animations } from "@/components/Animations";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Specialties } from "@/components/sections/Specialties";
import { FeaturedDoctors } from "@/components/sections/FeaturedDoctors";
import { Services } from "@/components/sections/Services";
import { Locations } from "@/components/sections/Locations";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Insurance } from "@/components/sections/Insurance";
import { Providers } from "@/components/sections/Providers";
import { Stories } from "@/components/sections/Stories";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";
import { FAQS } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "DoctorsInChicago", description: "Healthcare discovery platform for Chicago doctors." },
    { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Home() {
  return (
    <AppProvider>
      <Header />
      <main>
        <Hero />
        <Specialties />
        <FeaturedDoctors />
        <Services />
        <Locations />
        <HowItWorks />
        <Insurance />
        <Providers />
        <Stories />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <Animations />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </AppProvider>
  );
}
