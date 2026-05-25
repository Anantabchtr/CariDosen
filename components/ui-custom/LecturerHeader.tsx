import Link from "next/link";
import { Edit3, Share2, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { TrustBadge } from "@/components/ui-custom/TrustBadge";
import type { Lecturer, LecturerReview } from "@/lib/types";
import { calculateAverageRating, getInitials, getVerifiedReviews, hasReviewThreshold } from "@/lib/utils";

interface LecturerHeaderProps {
  lecturer: Lecturer;
  reviews: LecturerReview[];
}

export function LecturerHeader({ lecturer, reviews }: LecturerHeaderProps) {
  const enoughData = hasReviewThreshold(reviews);
  const verifiedCount = getVerifiedReviews(reviews).length;

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-royal to-[#1d2b67] p-5 text-white shadow-lift sm:p-7">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/15 text-2xl font-bold backdrop-blur">
            {getInitials(lecturer.name)}
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <BadgePill tone={lecturer.claimed ? "gold" : "gray"}>
                {lecturer.claimed ? "Profil Diklaim" : "Belum Diklaim"}
              </BadgePill>
              <BadgePill tone="green">Data Terverifikasi</BadgePill>
            </div>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-normal sm:text-4xl">{lecturer.name}</h1>
            <p className="mt-2 text-sm font-medium text-white/80">
              {lecturer.title} - {lecturer.campus} - {lecturer.faculty} - {lecturer.program}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {lecturer.expertise.map((item) => (
                <span key={item} className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white/90">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 md:min-w-[360px] md:grid-cols-1">
          <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">Skor</p>
            <p className="mt-2 text-3xl font-bold">{enoughData ? calculateAverageRating(reviews).toFixed(1) : "-"}</p>
            <p className="mt-1 text-xs text-white/70">
              {enoughData ? `${verifiedCount} review terverifikasi` : "Skor agregat akan tampil setelah minimal 20 review terverifikasi."}
            </p>
          </div>
          <Button asChild variant="gold">
            <Link href={`/lecturers/${lecturer.id}/review`}>
              <Edit3 className="h-4 w-4" aria-hidden="true" />
              Tulis Review
            </Link>
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
              <ShieldQuestion className="h-4 w-4" aria-hidden="true" />
              Koreksi
            </Button>
            <Button type="button" variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/15">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Bagikan
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <TrustBadge type="moderated" />
        <TrustBadge type="aiScreened" />
        {enoughData ? <TrustBadge type="enoughReviews" /> : null}
      </div>
    </section>
  );
}
