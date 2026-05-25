import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  label: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
}

export function StatsCard({ label, value, description, icon }: StatsCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-gray-950">{value}</p>
          {description ? <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p> : null}
        </div>
        {icon ? <div className="rounded-2xl bg-surface-blue p-2 text-primary">{icon}</div> : null}
      </div>
    </Card>
  );
}
