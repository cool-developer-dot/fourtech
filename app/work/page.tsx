import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { WorkCTA } from "@/components/work/sections/WorkCTA";
import { WorkFeatured } from "@/components/work/sections/WorkFeatured";
import { WorkGrid } from "@/components/work/sections/WorkGrid";
import { WorkHero } from "@/components/work/sections/WorkHero";
import { WorkOutcomes } from "@/components/work/sections/WorkOutcomes";
import { WorkPhilosophy } from "@/components/work/sections/WorkPhilosophy";
import { WorkTrust } from "@/components/work/sections/WorkTrust";
import { WorkShell } from "@/components/work/ui/WorkShell";

export const metadata: Metadata = {
  title: "Work | FourTech Solutions",
  description:
    "Selected engagements and outcomes from FourTech Solutions — enterprise web, mobile, applied AI, and product design engineered with institutional discipline.",
};

export default function WorkPage() {
  return (
    <main className="min-h-[100dvh] bg-[#06132b] text-[#f4f0e8] antialiased">
      <WorkHero />
      <WorkShell>
        <WorkFeatured />
        <WorkOutcomes />
        <WorkTrust />
        <WorkGrid />
        <WorkPhilosophy />
        <WorkCTA />
        <Footer />
      </WorkShell>
    </main>
  );
}
