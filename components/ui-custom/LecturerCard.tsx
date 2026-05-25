"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, MessageSquareText, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { RatingBar } from "@/components/ui-custom/RatingBar";
import { TrustBadge } from "@/components/ui-custom/TrustBadge";
import type { Lecturer, LecturerReview } from "@/lib/types";
import {
  calculateAverageRating,
  calculateDimensionAverage,
  getInitials,
  getVerifiedReviews,
  hasReviewThreshold
} from "@/lib/utils";

interface LecturerCardProps {
  lecturer: Lecturer;
  reviews: LecturerReview[];
}

export function LecturerCard({ lecturer, reviews }: LecturerCardProps) {
  const verifiedReviews = getVerifiedReviews(reviews);
  const enoughData = hasReviewThreshold(reviews);
  const average = calculateAverageRating(reviews);

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      className="card-border flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-royal text-base font-bold text-white shadow-soft">
          {getInitials(lecturer.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-lg font-bold leading-6 text-gray-950">{lecturer.name}</h3>
          <p className="mt-1 text-sm font-medium text-gray-500">{lecturer.faculty}</p>
          <p className="mt-1 text-xs text-gray-500">{lecturer.program}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {lecturer.verifiedData ? <TrustBadge type="verifiedData" /> : null}
        {enoughData ? <TrustBadge type="enoughReviews" /> : <BadgePill tone="gray">Data awal</BadgePill>}
        {lecturer.claimed ? <TrustBadge type="claimed" /> : null}
      </div>

      <div className="mt-4 rounded-2xl bg-gray-50 p-4">
        {enoughData ? (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Overall</p>
              <p className="mt-1 flex items-center gap-1 text-2xl font-bold text-gray-950">
                {average.toFixed(1)}
                <Star className="h-5 w-5 fill-accent-gold text-accent-gold" aria-hidden="true" />
              </p>
            </div>
            <div className="text-right text-sm text-gray-500">
              <p className="font-bold text-gray-950">{verifiedReviews.length}</p>
              <p>review</p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold text-gray-950">Skor agregat belum tampil</p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Minimal 20 review terverifikasi diperlukan untuk menampilkan skor aman.
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-3">
        <RatingBar label="Clarity" value={enoughData ? calculateDimensionAverage(reviews, "clarity") : 0} compact muted={!enoughData} />
        <RatingBar label="Fairness" value={enoughData ? calculateDimensionAverage(reviews, "fairness") : 0} compact muted={!enoughData} />
        <RatingBar label="Workload" value={enoughData ? calculateDimensionAverage(reviews, "workload") : 0} compact muted={!enoughData} />
        <RatingBar label="Learning Value" value={enoughData ? calculateDimensionAverage(reviews, "learningValue") : 0} compact muted={!enoughData} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-surface-blue px-3 py-1.5 font-semibold text-primary">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          {lecturer.courses[0]}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-3 py-1.5 font-semibold text-gray-600">
          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
          {verifiedReviews.length} pengalaman
        </span>
      </div>

      <Button asChild className="mt-auto w-full translate-y-2" variant="secondary">
        <Link href={`/lecturers/${lecturer.id}`}>
          Lihat Profil
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
    </motion.article>
  );
}
