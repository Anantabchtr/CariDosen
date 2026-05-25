import { Flag, ShieldCheck, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { RatingBar } from "@/components/ui-custom/RatingBar";
import type { LecturerReview } from "@/lib/types";
import { formatRelativeDate, getStatusLabel } from "@/lib/utils";

interface ReviewCardProps {
  review: LecturerReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="card-border rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">
              AS
            </div>
            <p className="font-bold text-gray-950">Anonymous Student</p>
            <BadgePill tone={review.status === "verified" ? "green" : "gold"}>
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {getStatusLabel(review.status)}
            </BadgePill>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {review.course} - {review.semesterTaken} - {review.academicYear} - {formatRelativeDate(review.createdAt)}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-gray-700">{review.text}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <RatingBar label="Clarity" value={review.ratings.clarity} compact />
        <RatingBar label="Fairness" value={review.ratings.fairness} compact />
        <RatingBar label="Workload" value={review.ratings.workload} compact />
        <RatingBar label="Learning Value" value={review.ratings.learningValue} compact />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button type="button" variant="ghost" size="sm">
          <ThumbsUp className="h-4 w-4" aria-hidden="true" />
          {review.helpfulCount} helpful
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Laporkan review yang mengandung fitnah, doxxing, ujaran kebencian, atau informasi pribadi."
        >
          <Flag className="h-4 w-4" aria-hidden="true" />
          Report
        </Button>
      </div>
    </article>
  );
}
