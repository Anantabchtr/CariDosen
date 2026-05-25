import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "default" | "secondary" | "outline" | "gold";
}

export function CTAButton({ href, children, variant = "default" }: CTAButtonProps) {
  return (
    <Button asChild variant={variant} size="lg">
      <Link href={href}>
        {children}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Button>
  );
}
