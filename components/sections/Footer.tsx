"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FourTechLogo } from "@/components/brand/FourTechLogo";
import { FadeUp } from "@/components/ui/FadeUp";

const practices = [
  { label: "Web Engineering", href: "/practices/web-engineering", hint: "Platforms" },
  { label: "Mobile Engineering", href: "/practices/mobile-engineering", hint: "Products" },
  { label: "Applied AI", href: "/practices/applied-ai", hint: "Intelligence" },
  { label: "Product Design", href: "/practices/product-design", hint: "Experience" },
] as const;

const explore = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "#contact" },
] as const;

const company = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Security", href: "#" },
] as const;

function resolveHashHref(pathname: string, href: string) {
  if (!href.startsWith("#")) return href;
  return pathname === "/" ? href : `/${href}`;
}

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const reduce = useReducedMotion();
  const className =
    "group inline-flex items-center gap-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-snug text-[#b8c0cc] transition-colors duration-300 hover:text-[#f4f0e8]";

  const inner = (
    <>
      <span className="h-px w-0 shrink-0 bg-gradient-to-r from-[#00d4ff] to-[#7ee8ff] transition-all duration-300 group-hover:w-4" />
      <span>{children}</span>
    </>
  );

  if (external) {
    return (
      <motion.a
        href={href}
        className={className}
        whileHover={reduce ? undefined : { x: 3 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.div whileHover={reduce ? undefined : { x: 3 }} transition={{ type: "spring", stiffness: 420, damping: 28 }}>
      <Link href={href} className={className}>
        {inner}
      </Link>
    </motion.div>
  );
}

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.32em] text-[#00d4ff]">
      {children}
    </p>
  );
}

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const contactHref = resolveHashHref(pathname, "#contact");

  return (
    <footer
      id="footer"
      className="relative scroll-mt-[88px] overflow-hidden bg-[#06132b] text-[#f4f0e8]"
      aria-labelledby="site-footer-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.1]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(0,212,255,0.07),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_100%,rgba(30,64,175,0.1),transparent_45%)]"
        aria-hidden
      />
      <div className="ft-noise pointer-events-none absolute inset-0 opacity-[0.03]" aria-hidden />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        {/* Brand + CTA */}
        <FadeUp>
          <div className="border-b border-white/[0.06] py-14 sm:py-16 md:py-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:col-span-7">
                <Link href="/" className="inline-block outline-none ring-offset-2 ring-offset-[#06132b] focus-visible:ring-2 focus-visible:ring-[#00d4ff]/50">
                  <FourTechLogo variant="onDark" className="h-10 md:h-11" />
                </Link>
                <h2 id="site-footer-heading" className="sr-only">
                  FourTech Solutions site footer
                </h2>
                <p className="mt-6 max-w-[42ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(1.125rem,2.5vw,1.35rem)] font-medium leading-[1.45] tracking-[-0.01em] text-[#f4f0e8]">
                  Software of consequence,{" "}
                  <span className="text-[#94a3b8]">engineered with intent.</span>
                </p>
                <p className="mt-4 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#94a3b8]">
                  A United States technology firm partnering with ambitious organisations
                  across web, mobile, applied AI, and product design.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/[0.06] px-3 py-1.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.2em] text-[#00d4ff]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff] shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                    Enterprise-grade delivery
                  </span>
                  <span className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.2em] text-[#94a3b8]">
                    United States
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[3px] border border-[#00d4ff]/12 bg-gradient-to-br from-white/[0.04] to-transparent p-6 sm:p-8 md:p-10">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(0,212,255,0.08),transparent_55%)]"
                    aria-hidden
                  />
                  <p className="relative font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.28em] text-[#00d4ff]">
                    Start a conversation
                  </p>
                  <p className="relative mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.7] text-[#b8c0cc]">
                    Discuss your platform, product, or transformation programme with our practice
                    leads.
                  </p>
                  <motion.div className="relative mt-6" whileHover={{ y: -2 }} transition={{ duration: 0.28 }}>
                    <Link
                      href={contactHref}
                      className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-6 py-3.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.35),0_12px_40px_rgba(0,212,255,0.28)] sm:w-auto"
                    >
                      <span className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
                      <span className="relative z-10">Begin a conversation</span>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Link columns */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 sm:gap-10 sm:py-16 md:grid-cols-3 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <nav className="lg:col-span-4" aria-label="Practices">
            <ColumnTitle>Practices</ColumnTitle>
            <ul className="mt-6 space-y-4">
              {practices.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>
                    <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                      <span>{item.label}</span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#64748b] transition-colors group-hover:text-[#00d4ff]/70">
                        {item.hint}
                      </span>
                    </span>
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Explore">
            <ColumnTitle>Explore</ColumnTitle>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:grid-cols-1 sm:gap-y-4">
              {explore.map((item) => (
                <li key={item.label}>
                  <FooterLink href={resolveHashHref(pathname, item.href)}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Company">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="mt-6 space-y-4">
              {company.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href} external>
                    {item.label}
                  </FooterLink>
                </li>
              ))}
              <li>
                <FooterLink href={contactHref}>Contact</FooterLink>
              </li>
            </ul>
            <div className="mt-8 rounded-[3px] border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.22em] text-[#64748b]">
                Response time
              </p>
              <p className="mt-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] text-[#e2e8f0]">
                Within two business days
              </p>
            </div>
          </nav>

          <div className="flex flex-col justify-between gap-8 lg:col-span-2">
            <div>
              <ColumnTitle>Connect</ColumnTitle>
              <ul className="mt-6 space-y-3">
                {[
                  { label: "LinkedIn", href: "https://linkedin.com" },
                  { label: "GitHub", href: "https://github.com" },
                ].map((social) => (
                  <li key={social.label}>
                    <FooterLink href={social.href} external>
                      {social.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
            <p className="hidden font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] leading-[1.7] tracking-[0.04em] text-[#64748b] lg:block">
              Built for institutions that measure success in years — not sprints.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-8 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p
              className="order-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] leading-relaxed text-[#64748b] sm:order-1"
              suppressHydrationWarning
            >
              © {year} FourTech Solutions. All rights reserved.
            </p>
            <div className="order-1 flex flex-wrap items-center gap-x-6 gap-y-2 sm:order-2">
              {company.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.18em] text-[#94a3b8] transition-colors hover:text-[#00d4ff]"
                >
                  {item.label.replace(" Policy", "").replace(" of Use", "")}
                </a>
              ))}
            </div>
          </div>
          <motion.div
            className="mt-8 h-px w-full origin-left bg-gradient-to-r from-[#00d4ff]/50 via-white/[0.06] to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </footer>
  );
}
