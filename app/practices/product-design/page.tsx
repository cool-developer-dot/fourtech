import type { Metadata } from "next";
import { PDHero } from "@/components/product-design/sections/PDHero";
import { PDPositioning } from "@/components/product-design/sections/PDPositioning";
import { PDServices } from "@/components/product-design/sections/PDServices";
import { PDTools } from "@/components/product-design/sections/PDTools";
import { PDMethodology } from "@/components/product-design/sections/PDMethodology";
import { PDEngagements } from "@/components/product-design/sections/PDEngagements";
import { PDPrinciples } from "@/components/product-design/sections/PDPrinciples";
import { PDCTA } from "@/components/product-design/sections/PDCTA";
import { PracticeShell } from "@/components/web-engineering/ui/PracticeShell";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Product Design | FourTech Solutions",
  description:
    "Design as a discipline. Not as decoration. Enterprise product design, design systems, and research from FourTech Solutions.",
};

export default function ProductDesignPage() {
  return (
    <main className="min-h-[100dvh] bg-[#061120] text-[#f4f0e8] antialiased">
      <PDHero />
      <PracticeShell>
        <PDPositioning />
        <PDServices />
        <PDTools />
        <PDMethodology />
        <PDEngagements />
        <PDPrinciples />
        <PDCTA />
        <Footer />
      </PracticeShell>
    </main>
  );
}
