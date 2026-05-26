import Image from "next/image";
import { cn } from "@/lib/utils";

interface AppIconPreviewProps {
  size?: number;
  rounded?: boolean;
  className?: string;
}

export function AppIconPreview({ size = 120, rounded = true, className }: AppIconPreviewProps) {
  return (
    <Image
      src={rounded ? "/brand/png/caridosen-app-icon-rounded-192.png" : "/brand/png/caridosen-app-icon-192.png"}
      alt="CariDosen logo"
      width={size}
      height={size}
      className={cn("shrink-0 object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}
