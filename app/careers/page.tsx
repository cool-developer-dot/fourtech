import type { Metadata } from "next";
import { CareersCTA } from "@/components/careers/sections/CareersCTA";
import { CareersCulture } from "@/components/careers/sections/CareersCulture";
import { CareersEnvironment } from "@/components/careers/sections/CareersEnvironment";
import { CareersHero } from "@/components/careers/sections/CareersHero";
import { CareersProcess } from "@/components/careers/sections/CareersProcess";
import { CareersRoles } from "@/components/careers/sections/CareersRoles";
import { CareersWhy } from "@/components/careers/sections/CareersWhy";
import { Footer } from "@/components/sections/Footer";
import { WorkShell } from "@/components/work/ui/WorkShell";

export const metadata: Metadata = {
  title: "Careers | FourTech Solutions",
  description:
    "Join FourTech Solutions — an elite American technology firm hiring senior practitioners across web, mobile, applied AI, and product design.",
};

export default function CareersPage() {
  return (
    <main className="min-h-[100dvh] bg-[#06132b] text-[#f4f0e8] antialiased">
      <CareersHero />
      <WorkShell>
        <CareersWhy />
        <CareersCulture />
        <CareersRoles />
        <CareersProcess />
        <CareersEnvironment />
        <CareersCTA />
        <Footer />
      </WorkShell>
    </main>
  );
}
