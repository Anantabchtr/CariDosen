import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoMarkVariant = "default" | "navy" | "white" | "black";

const logoMarkSrc: Record<LogoMarkVariant, string> = {
  default: "/brand/svg/caridosen-logo-mark.svg",
  navy: "/brand/svg/caridosen-logo-mark-navy.svg",
  white: "/brand/svg/caridosen-logo-mark-white.svg",
  black: "/brand/svg/caridosen-logo-mark-black.svg"
};

interface LogoMarkProps {
  size?: number;
  variant?: LogoMarkVariant;
  className?: string;
  priority?: boolean;
}

export function LogoMark({ size = 32, variant = "default", className, priority = false }: LogoMarkProps) {
  return (
    <Image
      src={logoMarkSrc[variant]}
      alt="CariDosen logo"
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 object-contain", className)}
      style={{ width: size, height: size }}
      unoptimized
    />
  );
}
