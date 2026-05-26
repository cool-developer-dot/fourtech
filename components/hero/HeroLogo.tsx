import { FourTechLogo } from "@/components/brand/FourTechLogo";

type Props = {
  className?: string;
};

export function HeroLogo({ className }: Props) {
  return <FourTechLogo variant="onDark" className={className} priority />;
}
