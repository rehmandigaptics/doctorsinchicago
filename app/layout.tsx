import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: "DoctorsInChicago | Find & Book Trusted Chicago Doctors",
  description: "Find doctors in Chicago by specialty, neighborhood and insurance. Compare verified reviews and request an appointment in minutes.",
  keywords: ["Chicago doctors", "find a doctor Chicago", "book appointment", "primary care Chicago", "specialists"],
  openGraph: { title: "DoctorsInChicago", description: "Find and book trusted doctors across Chicago.", type: "website", locale: "en_US" },
};
export const viewport: Viewport = { themeColor: "#0a1f3d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${serif.variable} antialiased`}>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
