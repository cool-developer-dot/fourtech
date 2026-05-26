import type { Metadata } from "next";
import { AIHero } from "@/components/applied-ai/sections/AIHero";
import { AIPositioning } from "@/components/applied-ai/sections/AIPositioning";
import { AIServices } from "@/components/applied-ai/sections/AIServices";
import { AITechnologies } from "@/components/applied-ai/sections/AITechnologies";
import { AIMethodology } from "@/components/applied-ai/sections/AIMethodology";
import { AIEngagements } from "@/components/applied-ai/sections/AIEngagements";
import { AIEvaluation } from "@/components/applied-ai/sections/AIEvaluation";
import { AICTA } from "@/components/applied-ai/sections/AICTA";
import { PracticeShell } from "@/components/web-engineering/ui/PracticeShell";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Applied Artificial Intelligence | FourTech Solutions",
  description:
    "Artificial intelligence in production. Not in demonstration. Enterprise LLM applications, RAG, and governed AI systems from FourTech Solutions.",
};

export default function AppliedAIPage() {
  return (
    <main className="min-h-[100dvh] bg-[#061120] text-[#f4f0e8] antialiased">
      <AIHero />
      <PracticeShell>
        <AIPositioning />
        <AIServices />
        <AITechnologies />
        <AIMethodology />
        <AIEngagements />
        <AIEvaluation />
        <AICTA />
        <Footer />
      </PracticeShell>
    </main>
  );
}
