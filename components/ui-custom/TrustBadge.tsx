import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { BadgePill } from "@/components/ui-custom/BadgePill";

interface TrustBadgeProps {
  type: "verifiedData" | "enoughReviews" | "claimed" | "moderated" | "aiScreened";
}

const config = {
  verifiedData: { label: "Data Terverifikasi", icon: CheckCircle2, tone: "green" as const },
  enoughReviews: { label: "Review Cukup", icon: ShieldCheck, tone: "blue" as const },
  claimed: { label: "Profil Diklaim", icon: CheckCircle2, tone: "gold" as const },
  moderated: { label: "Human Moderated", icon: ShieldCheck, tone: "green" as const },
  aiScreened: { label: "AI Screening", icon: Sparkles, tone: "blue" as const }
};

export function TrustBadge({ type }: TrustBadgeProps) {
  const item = config[type];
  const Icon = item.icon;

  return (
    <BadgePill tone={item.tone}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {item.label}
    </BadgePill>
  );
}
