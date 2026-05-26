import { Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";

const editorial = Instrument_Serif({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400"],
});

export default function CareersLayout({ children }: { children: ReactNode }) {
  return <div className={`${editorial.variable} min-h-[100dvh]`}>{children}</div>;
}
