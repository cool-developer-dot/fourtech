"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";

const TO = "hello@fourtech.solutions";

type ContactFormState = "idle" | "opened";

type Fields = {
  name: string;
  email: string;
  organisation: string;
  subject: string;
  message: string;
};

const initial: Fields = {
  name: "",
  email: "",
  organisation: "",
  subject: "",
  message: "",
};

function buildMailto(f: Fields): string {
  const sub = `[FourTech] ${f.subject.trim() || "Inquiry"}`;
  const body = [
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    `Organisation: ${f.organisation.trim() || "—"}`,
    "",
    f.message.trim(),
  ].join("\n");
  return `mailto:${TO}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  "w-full min-h-[48px] rounded-[2px] border border-white/[0.1] bg-white/[0.035] px-4 py-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] text-[#f4f0e8] outline-none transition-[border-color,box-shadow] placeholder:text-[#b8c0cc]/65 focus:border-[#00d4ff]/40 focus:shadow-[0_0_0_1px_rgba(0,212,255,0.25)]";

const labelClass =
  "mb-2 block font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#00d4ff]";

export function ContactForm() {
  const [f, setF] = useState<Fields>(initial);
  const [status, setStatus] = useState<ContactFormState>("idle");

  const update = useCallback((k: keyof Fields, v: string) => {
    setF((p) => ({ ...p, [k]: v }));
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.message.trim()) return;
    const href = buildMailto(f);
    if (href.length > 1900) {
      window.alert("Message is too long for your mail client. Please shorten it slightly.");
      return;
    }
    window.location.href = href;
    setStatus("opened");
  }

  return (
    <motion.form
      layout
      onSubmit={onSubmit}
      className="relative overflow-hidden rounded-[3px] border border-white/[0.08] bg-white/[0.02] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,212,255,0.06),transparent_45%)]" />
      <div className="relative">
        <div className="mb-8 flex flex-col gap-2 border-b border-[#00d4ff]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-2xl font-normal tracking-[-0.02em] text-[#f4f0e8] sm:text-[1.65rem]">
              Write directly
            </h3>
            <p className="mt-2 max-w-[42ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.65] text-[#b8c0cc]">
              Opens your email client with this message addressed to our team. No data is stored on this site.
            </p>
          </div>
          <p className="shrink-0 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.2em] text-[#00d4ff]/80">
            {TO}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6">
          <div className="sm:col-span-1">
            <label htmlFor="ft-c-name" className={labelClass}>
              Full name
            </label>
            <input
              id="ft-c-name"
              name="name"
              autoComplete="name"
              required
              value={f.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass}
              placeholder="Jordan Mercer"
            />
          </div>
          <div className="sm:col-span-1">
            <label htmlFor="ft-c-email" className={labelClass}>
              Work email
            </label>
            <input
              id="ft-c-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={f.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
              placeholder="you@organisation.com"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ft-c-org" className={labelClass}>
              Organisation <span className="font-normal normal-case tracking-normal text-[#b8c0cc]/70">(optional)</span>
            </label>
            <input
              id="ft-c-org"
              name="organisation"
              autoComplete="organization"
              value={f.organisation}
              onChange={(e) => update("organisation", e.target.value)}
              className={inputClass}
              placeholder="Company or institution"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ft-c-subject" className={labelClass}>
              Subject
            </label>
            <input
              id="ft-c-subject"
              name="subject"
              value={f.subject}
              onChange={(e) => update("subject", e.target.value)}
              className={inputClass}
              placeholder="Platform assessment, engagement scope, …"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ft-c-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="ft-c-message"
              name="message"
              required
              rows={5}
              value={f.message}
              onChange={(e) => update("message", e.target.value)}
              className={`${inputClass} min-h-[140px] resize-y py-3 sm:min-h-[160px]`}
              placeholder="Context, timeline, constraints, and what a successful outcome looks like."
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="order-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] leading-relaxed text-[#b8c0cc]/75 sm:order-1 sm:max-w-[28ch]">
            By sending, you confirm this inquiry is professional in nature. We review every note — selectively.
          </p>
          <button
            type="submit"
            className="order-1 group relative min-h-[48px] w-full shrink-0 overflow-hidden rounded-[2px] border border-[#00d4ff]/40 bg-gradient-to-b from-white/[0.08] to-white/[0.02] px-8 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f4f0e8] shadow-[0_0_0_1px_rgba(0,212,255,0.12),0_16px_40px_rgba(0,0,0,0.35)] transition-[transform,box-shadow,border-color] duration-300 hover:border-[#00d4ff]/60 hover:shadow-[0_0_0_1px_rgba(0,212,255,0.2),0_20px_48px_rgba(0,0,0,0.45)] active:scale-[0.99] sm:order-2 sm:w-auto"
          >
            <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[100%]" />
            <span className="relative z-10">Compose in mail</span>
          </button>
        </div>

        {status === "opened" ? (
          <p className="mt-5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[12px] text-[#00d4ff]/95">
            If your mail program did not open, check pop‑up blockers or copy {TO} manually.
          </p>
        ) : null}
      </div>
    </motion.form>
  );
}
