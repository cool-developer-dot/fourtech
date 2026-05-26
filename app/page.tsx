import { HeroSection } from "@/components/hero/HeroSection";
import { ContinuumShell } from "@/components/experience/ContinuumShell";
import { Practices } from "@/components/sections/Practices";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Insights } from "@/components/sections/Insights";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-[#06132b] text-[#f4f0e8] antialiased">
      <HeroSection />
      <ContinuumShell>
        <Practices />
        <Work />
        <About />
        <Insights />
        <Careers />
        <Contact />
        <Footer />
      </ContinuumShell>
    </main>
  );
}
