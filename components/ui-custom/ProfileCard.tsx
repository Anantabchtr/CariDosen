import { Award, Bookmark, GraduationCap, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import type { UserProfile } from "@/lib/types";

interface ProfileCardProps {
  profile: UserProfile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="h-28 bg-gradient-to-r from-primary via-primary-royal to-primary-sky" />
      <div className="-mt-10 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white bg-primary text-2xl font-bold text-white shadow-soft">
              AN
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-950">{profile.displayName}</h1>
              <p className="mt-1 text-sm font-medium text-gray-500">
                {profile.status} - {profile.faculty} - {profile.program}
              </p>
            </div>
          </div>
          <BadgePill tone="green">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified Student
          </BadgePill>
        </div>
        <p className="mt-4 text-sm text-gray-500">{profile.campus}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {profile.badges.map((badge) => (
            <BadgePill key={badge} tone={badge.includes("Helpful") ? "gold" : "blue"}>
              {badge.includes("Helpful") ? <Award className="h-3.5 w-3.5" aria-hidden="true" /> : <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />}
              {badge}
            </BadgePill>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          {[
            ["Post", profile.stats.posts],
            ["Komentar", profile.stats.comments],
            ["Review dosen", profile.stats.lecturerReviews],
            ["Helpful", profile.stats.helpfulReceived]
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-gray-50 p-4">
              <p className="text-2xl font-bold text-gray-950">{value}</p>
              <p className="mt-1 text-xs font-semibold text-gray-500">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-surface-blue p-4 text-sm leading-6 text-primary">
          <Bookmark className="mb-2 h-5 w-5" aria-hidden="true" />
          NIM tidak ditampilkan publik. Aktivitas kontribusi hanya memakai identitas komunitas yang aman.
        </div>
      </div>
    </Card>
  );
}
