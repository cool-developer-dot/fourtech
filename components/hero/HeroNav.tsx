"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HeroLogo } from "./HeroLogo";

const practiceLinks = [
  { label: "Web", href: "/practices/web-engineering", hint: "Engineering" },
  { label: "Mobile", href: "/practices/mobile-engineering", hint: "Engineering" },
  { label: "AI", href: "/practices/applied-ai", hint: "Applied" },
  { label: "Design", href: "/practices/product-design", hint: "Product" },
] as const;

const links = [
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "#about" },
  { label: "INSIGHTS", href: "#insights" },
  { label: "CAREERS", href: "/careers" },
] as const;

function resolveHashHref(pathname: string, hash: string) {
  if (!hash.startsWith("#")) return hash;
  return pathname === "/" ? hash : `/${hash}`;
}

function NavLink({
  label,
  href,
  onClick,
}: {
  label: string;
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className="group relative flex items-center gap-1.5 py-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] font-medium tracking-[0.2em] text-[#e2e8f0]/85 transition-colors duration-200 hover:text-[#f8fafc]"
    >
      <span className="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-sm bg-gradient-to-b from-[#00d4ff]/0 to-[#00d4ff]/0 opacity-0 blur-md transition-opacity duration-300 group-hover:from-[#00d4ff]/12 group-hover:to-transparent group-hover:opacity-100" />
      <span className="relative z-10">{label}</span>
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#00d4ff] via-[#7ee8ff] to-[#00d4ff] shadow-[0_0_14px_rgba(0,212,255,0.45)] transition-transform duration-[380ms] ease-out group-hover:scale-x-100" />
    </motion.a>
  );
}

function PracticesMenuDesktop({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="practices-panel"
          id="practices-desktop-menu"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-full z-50 w-max min-w-[13.5rem] -translate-x-1/2 pt-2"
          role="menu"
          aria-label="Practices"
        >
          <div className="rounded-[2px] border border-white/[0.1] bg-[#06132b]/96 py-1.5 shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl">
            {practiceLinks.map((p) => (
              <a
                key={p.href}
                href={p.href}
                role="menuitem"
                onClick={onClose}
                className="group flex items-baseline justify-between gap-6 px-4 py-2.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] text-[#e8edf5]/90 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <span className="tracking-[0.12em]">{p.label}</span>
                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#b8c0cc]/80 transition-colors group-hover:text-[#00d4ff]/90">
                  {p.hint}
                </span>
              </a>
            ))}
            <div className="mx-3 my-1.5 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/25 to-transparent" />
            <a
              href="#practices"
              role="menuitem"
              onClick={onClose}
              className="block px-4 py-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.22em] text-[#00d4ff] transition-colors hover:text-[#7ee8ff]"
            >
              View all practices →
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function HeroNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [practicesOpen, setPracticesOpen] = useState(false);
  const [mobilePracticesOpen, setMobilePracticesOpen] = useState(false);
  const practicesRef = useRef<HTMLDivElement>(null);

  function goToHomeStart(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPracticesOpen(false);
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <>
      <header className="pointer-events-auto fixed left-0 right-0 top-0 z-50 h-[88px] border-b border-white/[0.04] bg-[#06132b]/60 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-5 md:px-8 lg:px-11 xl:px-14">
          <motion.a
            href="/"
            className="group shrink-0 outline-none ring-offset-2 ring-offset-[#06132b] focus-visible:ring-2 focus-visible:ring-[#00d4ff]/60"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <span className="relative block">
              <span className="pointer-events-none absolute -inset-3 rounded-md bg-[#00d4ff]/0 opacity-0 shadow-[0_0_32px_rgba(0,212,255,0)] transition-all duration-300 group-hover:bg-[#00d4ff]/08 group-hover:opacity-100 group-hover:shadow-[0_0_40px_rgba(0,212,255,0.15)]" />
              <span className="relative">
                <HeroLogo className="transition-[filter] duration-300 group-hover:brightness-110" />
              </span>
            </span>
          </motion.a>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex xl:gap-10"
            aria-label="Primary"
          >
            <NavLink label="HOME" href="/" onClick={goToHomeStart} />
            <div
              ref={practicesRef}
              className="relative"
              onMouseEnter={() => setPracticesOpen(true)}
              onMouseLeave={() => setPracticesOpen(false)}
              onFocusCapture={() => setPracticesOpen(true)}
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (!next || !e.currentTarget.contains(next)) setPracticesOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={practicesOpen}
                aria-haspopup="menu"
                aria-controls="practices-desktop-menu"
                className="group relative flex items-center gap-1.5 py-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] font-medium tracking-[0.2em] text-[#e2e8f0]/85 outline-none transition-colors hover:text-[#f8fafc] focus-visible:ring-2 focus-visible:ring-[#00d4ff]/50"
              >
                <span className="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-sm bg-gradient-to-b from-[#00d4ff]/0 to-[#00d4ff]/0 opacity-0 blur-md transition-opacity duration-300 group-hover:from-[#00d4ff]/12 group-hover:to-transparent group-hover:opacity-100" />
                <span className="relative z-10">PRACTICES</span>
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  className={`relative z-10 mt-px opacity-55 transition-transform duration-300 ease-out ${practicesOpen ? "rotate-180" : ""}`}
                  aria-hidden
                >
                  <path
                    d="M1 2.5L4 5.5L7 2.5"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>
                <span
                  className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#00d4ff] via-[#7ee8ff] to-[#00d4ff] shadow-[0_0_14px_rgba(0,212,255,0.45)] transition-transform duration-[380ms] ease-out ${practicesOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </button>
              <PracticesMenuDesktop open={practicesOpen} onClose={() => setPracticesOpen(false)} />
            </div>
            {links.map((l) => (
              <NavLink
                key={l.label}
                label={l.label}
                href={
                  l.label === "WORK" || l.label === "CAREERS"
                    ? l.href
                    : resolveHashHref(pathname, l.href)
                }
              />
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.a
              href={resolveHashHref(pathname, "#contact")}
              className="group relative hidden overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-5 py-2.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.38),0_14px_44px_rgba(0,212,255,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] md:inline-flex md:items-center md:justify-center"
              whileHover={{ y: -2, boxShadow: "0 0 0 1px rgba(147,197,253,0.45), 0 18px 56px rgba(0,212,255,0.58), inset 0 1px 0 rgba(255,255,255,0.16)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
              <span className="pointer-events-none absolute inset-x-2 bottom-0 h-1/2 rounded-full bg-[#33ddff]/35 blur-xl opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative z-10">BEGIN A CONVERSATION</span>
            </motion.a>

            <button
              type="button"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded border border-white/12 transition-colors hover:border-[#00d4ff]/40 hover:bg-[#00d4ff]/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="h-px w-5 bg-[#e8edf5]/85 transition-colors group-hover:bg-white" />
              <span className="h-px w-5 bg-[#e8edf5]/85" />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto fixed inset-0 z-40 bg-[#06132b]/97 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col overflow-y-auto px-8 pb-12 pt-28"
              aria-label="Mobile primary"
            >
              <motion.a
                href="/"
                className="group relative border-b border-white/[0.06] py-5 pl-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-sm tracking-[0.22em] text-[#e8edf5] transition-colors hover:text-white"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => {
                  goToHomeStart(e);
                  setOpen(false);
                }}
              >
                <span className="absolute left-0 top-1/2 h-0 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#00d4ff] to-[#7ee8ff] opacity-0 shadow-[0_0_12px_rgba(0,212,255,0.6)] transition-all duration-300 group-hover:h-8 group-hover:opacity-100" />
                <span className="relative">HOME</span>
              </motion.a>

              <div className="border-b border-white/[0.06] py-4">
                <button
                  type="button"
                  aria-expanded={mobilePracticesOpen}
                  onClick={() => setMobilePracticesOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-2 pl-3 text-left font-[family-name:var(--font-inter),system-ui,sans-serif] text-sm tracking-[0.22em] text-[#e8edf5] transition-colors hover:text-white"
                >
                  <span>PRACTICES</span>
                  <span className={`text-[#00d4ff] transition-transform ${mobilePracticesOpen ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {mobilePracticesOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1 pb-2 pt-2 pl-4">
                        {practiceLinks.map((p, i) => (
                          <motion.a
                            key={p.href}
                            href={p.href}
                            className="block border-l border-[#00d4ff]/25 py-2.5 pl-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] tracking-[0.08em] text-[#cbd5e1] transition-colors hover:border-[#00d4ff]/50 hover:text-white"
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.04 * i }}
                            onClick={() => {
                              setOpen(false);
                              setMobilePracticesOpen(false);
                            }}
                          >
                            {p.label}
                            <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-[#b8c0cc]">
                              {p.hint}
                            </span>
                          </motion.a>
                        ))}
                        <a
                          href="#practices"
                          className="block py-2 pl-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.22em] text-[#00d4ff]"
                          onClick={() => {
                            setOpen(false);
                            setMobilePracticesOpen(false);
                          }}
                        >
                          View all practices →
                        </a>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={
                  l.label === "WORK" || l.label === "CAREERS"
                    ? l.href
                    : resolveHashHref(pathname, l.href)
                }
                  className="group relative border-b border-white/[0.06] py-5 pl-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-sm tracking-[0.22em] text-[#e8edf5] transition-colors hover:text-white"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * (i + 4), duration: 0.25 }}
                  onClick={() => setOpen(false)}
                >
                  <span className="absolute left-0 top-1/2 h-0 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#00d4ff] to-[#7ee8ff] opacity-0 shadow-[0_0_12px_rgba(0,212,255,0.6)] transition-all duration-300 group-hover:h-8 group-hover:opacity-100" />
                  <span className="relative">{l.label}</span>
                </motion.a>
              ))}
              <motion.a
                href={resolveHashHref(pathname, "#contact")}
                className="group relative mt-10 inline-flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] to-[#0088b8] px-5 py-3.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.35),0_14px_44px_rgba(0,212,255,0.48)]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.28 }}
                onClick={() => setOpen(false)}
              >
                <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[100%]" />
                BEGIN A CONVERSATION
              </motion.a>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
