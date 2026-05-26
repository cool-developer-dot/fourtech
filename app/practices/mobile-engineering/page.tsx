import type { Metadata } from "next";
import { MEHero } from "@/components/mobile-engineering/sections/MEHero";
import { MEPositioning } from "@/components/mobile-engineering/sections/MEPositioning";
import { MEServices } from "@/components/mobile-engineering/sections/MEServices";
import { METechnologies } from "@/components/mobile-engineering/sections/METechnologies";
import { MEMethodology } from "@/components/mobile-engineering/sections/MEMethodology";
import { MEEngagements } from "@/components/mobile-engineering/sections/MEEngagements";
import { MEPerformance } from "@/components/mobile-engineering/sections/MEPerformance";
import { MECTA } from "@/components/mobile-engineering/sections/MECTA";
import { PracticeShell } from "@/components/web-engineering/ui/PracticeShell";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Mobile Engineering | FourTech Solutions",
  description:
    "Mobile applications worthy of the businesses that ship them. Native iOS, Android, and cross-platform engineering from FourTech Solutions.",
};

export default function MobileEngineeringPage() {
  return (
    <main className="min-h-[100dvh] bg-[#061120] text-[#f4f0e8] antialiased">
      <MEHero />
      <PracticeShell>
        <MEPositioning />
        <MEServices />
        <METechnologies />
        <MEMethodology />
        <MEEngagements />
        <MEPerformance />
        <MECTA />
        <Footer />
      </PracticeShell>
    </main>
  );
}
