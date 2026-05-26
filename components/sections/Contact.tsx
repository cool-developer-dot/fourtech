"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/contact/ContactForm";
import { FadeUp } from "@/components/ui/FadeUp";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="relative scroll-mt-[88px] border-b border-white/[0.05] bg-[#06132b] px-4 py-24 text-[#f4f0e8] sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(0,212,255,0.06),transparent_45%)]" aria-hidden />

      <div className="relative mx-auto max-w-[1440px]">
        <FadeUp>
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
            Contact
          </p>
          <div className="mt-6 flex flex-col gap-8 border-b border-[#00d4ff]/20 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
            <h2 className="max-w-[18ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2.1rem,4.2vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#f4f0e8]">
              A conversation, not a sales funnel.
            </h2>
            <p className="max-w-[44ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] tracking-[0.015em] text-[#b8c0cc] lg:max-w-[40ch] lg:text-right">
              Share context in writing. If the mandate is real, a principal will reply — typically within a few business
              days.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <ContactForm />
          </div>

          <aside className="flex min-w-0 flex-col justify-between gap-12 border-t border-white/[0.06] pt-12 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:col-span-4 xl:pl-12">
            <div>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.28em] text-[#00d4ff]">
                Direct line
              </p>
              <div className="mt-5">
                <MagneticButton href="mailto:hello@fourtech.solutions">hello@fourtech.solutions</MagneticButton>
              </div>
              <p className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                For vendor packets, security reviews, or NDAs, reference your organisation domain in the subject line.
              </p>
            </div>

            <div className="min-w-0 rounded-[3px] border border-[#00d4ff]/15 bg-white/[0.02] p-5 backdrop-blur-sm sm:p-6">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.26em] text-[#00d4ff]">
                Private briefing list
              </p>
              <p className="mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[12px] leading-[1.65] text-[#b8c0cc]">
                Occasional notes for operators — no promotions, no noise.
              </p>
              <form
                className="mt-5 flex w-full min-w-0 flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label htmlFor="ft-contact-briefing-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="ft-contact-briefing-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Work email"
                  className="min-h-[48px] w-full min-w-0 rounded-[2px] border border-white/[0.1] bg-[#06132b]/80 px-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] text-[#f4f0e8] outline-none placeholder:text-[#b8c0cc]/65 focus:border-[#00d4ff]/35 focus:ring-2 focus:ring-[#00d4ff]/18"
                />
                <motion.button
                  type="submit"
                  className="flex min-h-[48px] w-full min-w-0 items-center justify-center rounded-[2px] border border-[#00d4ff]/35 bg-white/[0.04] px-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7ee8ff] transition-colors hover:border-[#00d4ff]/55 hover:bg-white/[0.06] sm:px-6"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Request access
                </motion.button>
              </form>
              {sent ? (
                <p className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[12px] text-[#00d4ff]">
                  Received. A partner will respond if there is a fit.
                </p>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
