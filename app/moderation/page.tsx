"use client";

import { useState } from "react";
import { BrainCircuit, CheckCircle2, RotateCcw, ShieldCheck, XCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { ModerationQueueCard } from "@/components/ui-custom/ModerationQueueCard";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { StatsCard } from "@/components/ui-custom/StatsCard";
import { moderationItems as initialItems } from "@/lib/data";
import type { ModerationItem } from "@/lib/types";

export default function ModerationPage() {
  const [items, setItems] = useState<ModerationItem[]>(initialItems);

  return (
    <AppShell
      rightRail={
        <Card className="p-5">
          <BrainCircuit className="h-6 w-6 text-primary" aria-hidden="true" />
          <h2 className="mt-3 font-bold text-gray-950">Batas AI screening</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            AI hanya membantu menemukan sinyal awal seperti personal attack, duplikasi, atau vague review. Keputusan
            final tetap human moderation.
          </p>
        </Card>
      }
    >
      <div className="space-y-5">
        <SectionHeader
          eyebrow="Moderation Center Dummy"
          title="Simulasi trust system untuk review dan post."
          description="Halaman ini menunjukkan bagaimana CariDosen menjaga kualitas konten tanpa menjadikan platform sebagai ruang menyerang dosen."
        />

        <section className="grid gap-4 sm:grid-cols-3">
          <StatsCard label="Review lolos" value="86%" description="Konten valid setelah screening dan moderasi." icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Perlu revisi" value="9%" description="Konten perlu dibuat lebih spesifik atau lebih netral." icon={<RotateCcw className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Ditolak" value="5%" description="Konten berisiko fitnah, doxxing, atau serangan personal." icon={<XCircle className="h-5 w-5" aria-hidden="true" />} />
        </section>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-surface-green p-2 text-accent-green">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-bold text-gray-950">Explain card</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                AI hanya membantu screening awal. Keputusan akhir tetap melalui human moderation. Moderator menilai
                konteks akademik, spesifisitas pengalaman, risiko informasi pribadi, dan kepatuhan terhadap standar
                komunitas.
              </p>
            </div>
          </div>
        </Card>

        <section className="space-y-4">
          <SectionHeader title="Queue post/review" description="Aksi di bawah disimulasikan dengan state lokal." />
          {items.map((item) => (
            <ModerationQueueCard
              key={item.id}
              item={item}
              onAction={(id, status) =>
                setItems((current) => current.map((queueItem) => (queueItem.id === id ? { ...queueItem, status } : queueItem)))
              }
            />
          ))}
        </section>
      </div>
    </AppShell>
  );
}
