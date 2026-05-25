"use client";

import { AlertTriangle, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import type { ModerationItem } from "@/lib/types";

interface ModerationQueueCardProps {
  item: ModerationItem;
  onAction: (id: string, status: ModerationItem["status"]) => void;
}

export function ModerationQueueCard({ item, onAction }: ModerationQueueCardProps) {
  const tone = item.label === "Verified" ? "green" : item.riskScore > 70 ? "red" : "gold";

  return (
    <article className="card-border rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <BadgePill tone={tone}>{item.label}</BadgePill>
            <BadgePill tone="gray">{item.type === "post" ? "Post" : "Review"}</BadgePill>
            <BadgePill tone={item.status === "approved" ? "green" : item.status === "pending" ? "gold" : "gray"}>
              {item.status}
            </BadgePill>
          </div>
          <p className="mt-3 text-sm font-semibold text-gray-950">{item.authorLabel}</p>
        </div>
        <div className="rounded-2xl bg-gray-50 px-4 py-3 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Risk score</p>
          <p className="mt-1 text-2xl font-bold text-gray-950">{item.riskScore}%</p>
        </div>
      </div>
      <p className="mt-4 rounded-2xl bg-gray-50 p-4 text-sm leading-6 text-gray-700">{item.content}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => onAction(item.id, "approved")}>
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Approve
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => onAction(item.id, "revision")}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Request Revision
        </Button>
        <Button type="button" size="sm" variant="destructive" onClick={() => onAction(item.id, "rejected")}>
          <XCircle className="h-4 w-4" aria-hidden="true" />
          Reject
        </Button>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-gray-500">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-status-warning" aria-hidden="true" />
        AI hanya membantu screening awal. Keputusan akhir tetap melalui human moderation.
      </p>
    </article>
  );
}
