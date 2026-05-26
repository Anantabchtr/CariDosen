import Link from "next/link";
import { LogoHorizontal } from "@/components/brand/LogoHorizontal";
import { LogoMark } from "@/components/brand/LogoMark";
import { cn } from "@/lib/utils";

interface BrandHeaderProps {
  href?: string;
  logo?: "horizontal" | "mark";
  logoHeight?: number;
  markSize?: number;
  horizontalVariant?: "default" | "dark" | "light";
  markVariant?: "default" | "navy" | "white" | "black";
  subtitle?: string;
  className?: string;
  priority?: boolean;
}

export function BrandHeader({
  href = "/",
  logo = "horizontal",
  logoHeight = 36,
  markSize = 32,
  horizontalVariant = "default",
  markVariant = "default",
  subtitle,
  className,
  priority = false
}: BrandHeaderProps) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-3", className)} aria-label="CariDosen">
      {logo === "horizontal" ? (
        <LogoHorizontal height={logoHeight} variant={horizontalVariant} priority={priority} />
      ) : (
        <LogoMark size={markSize} variant={markVariant} priority={priority} />
      )}
      {subtitle ? <span className="sr-only">{subtitle}</span> : null}
    </Link>
  );
}
