import type { ReactNode } from "react";

export function WorkContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
}

export function WorkEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
      {children}
    </p>
  );
}

export function WorkRule({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block h-px bg-gradient-to-r from-[#00d4ff]/70 via-[#00d4ff]/25 to-transparent ${className}`}
      aria-hidden
    />
  );
}
