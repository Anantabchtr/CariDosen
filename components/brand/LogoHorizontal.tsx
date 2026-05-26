import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoHorizontalVariant = "default" | "dark" | "light";

const logoHorizontalSrc: Record<LogoHorizontalVariant, string> = {
  default: "/brand/svg/caridosen-logo-horizontal.svg",
  dark: "/brand/svg/caridosen-logo-horizontal-dark.svg",
  light: "/brand/svg/caridosen-logo-horizontal-light.svg"
};

interface LogoHorizontalProps {
  height?: number;
  variant?: LogoHorizontalVariant;
  className?: string;
  priority?: boolean;
}

export function LogoHorizontal({
  height = 36,
  variant = "default",
  className,
  priority = false
}: LogoHorizontalProps) {
  return (
    <Image
      src={logoHorizontalSrc[variant]}
      alt="CariDosen logo"
      width={Math.round(height * 3.5)}
      height={height}
      priority={priority}
      className={cn("block w-auto shrink-0 object-contain", className)}
      style={{ height }}
      unoptimized
    />
  );
}
