"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import type { LecturerReview, RatingDimensions } from "@/lib/types";
import { calculateDimensionAverage, ratingLabels } from "@/lib/utils";

interface RatingRadarChartProps {
  reviews: LecturerReview[];
}

const keys: (keyof RatingDimensions)[] = [
  "clarity",
  "fairness",
  "responsiveness",
  "workload",
  "gradingTransparency",
  "learningValue",
  "wouldTakeAgain"
];

export function RatingRadarChart({ reviews }: RatingRadarChartProps) {
  const data = keys.map((key) => ({
    metric: ratingLabels[key],
    value: calculateDimensionAverage(reviews, key)
  }));

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="#E5E7EB" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "#6B7280", fontSize: 11 }} />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(1)} / 5`, "Skor"]}
            contentStyle={{ borderRadius: 16, borderColor: "#E5E7EB" }}
          />
          <Radar name="Rating" dataKey="value" stroke="#273984" fill="#2F4BB8" fillOpacity={0.22} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
