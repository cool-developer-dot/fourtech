import type { Metadata } from "next";
import { WEHero } from "@/components/web-engineering/sections/WEHero";
import { WEPositioning } from "@/components/web-engineering/sections/WEPositioning";
import { WEServices } from "@/components/web-engineering/sections/WEServices";
import { WETechnologies } from "@/components/web-engineering/sections/WETechnologies";
import { WEMethodology } from "@/components/web-engineering/sections/WEMethodology";
import { WEEngagements } from "@/components/web-engineering/sections/WEEngagements";
import { WECTA } from "@/components/web-engineering/sections/WECTA";
import { PracticeShell } from "@/components/web-engineering/ui/PracticeShell";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Web Engineering | FourTech Solutions",
  description:
    "The systems your business runs on, engineered to last. Enterprise web platforms, migrations, and integration engineering from FourTech Solutions.",
};

export default function WebEngineeringPage() {
  return (
    <main className="min-h-[100dvh] bg-[#061120] text-[#f4f0e8] antialiased">
      <WEHero />
      <PracticeShell>
        <WEPositioning />
        <WEServices />
        <WETechnologies />
        <WEMethodology />
        <WEEngagements />
        <WECTA />
        <Footer />
      </PracticeShell>
    </main>
  );
}
