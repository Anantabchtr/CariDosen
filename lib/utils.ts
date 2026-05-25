import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type {
  Lecturer,
  LecturerFilterState,
  LecturerReview,
  Post,
  RatingDimensions,
  ReviewStatus
} from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ratingLabels: Record<keyof RatingDimensions, string> = {
  clarity: "Clarity",
  fairness: "Fairness",
  responsiveness: "Responsiveness",
  workload: "Workload",
  gradingTransparency: "Grading Transparency",
  learningValue: "Learning Value",
  wouldTakeAgain: "Would Take Again"
};

export function formatRelativeDate(value: string) {
  const date = new Date(value);
  const now = new Date("2026-05-25T12:00:00+07:00");
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.max(1, Math.round(diffMs / (1000 * 60 * 60)));

  if (diffHours < 24) return `${diffHours} jam lalu`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

export function getLecturerReviews(reviews: LecturerReview[], lecturerId: string) {
  return reviews.filter((review) => review.lecturerId === lecturerId);
}

export function getVerifiedReviews(reviews: LecturerReview[]) {
  return reviews.filter((review) => review.status === "verified");
}

export function hasReviewThreshold(reviews: LecturerReview[], minimum = 20) {
  return getVerifiedReviews(reviews).length >= minimum;
}

export function calculateDimensionAverage(
  reviews: LecturerReview[],
  dimension: keyof RatingDimensions
) {
  const verified = getVerifiedReviews(reviews);
  if (!verified.length) return 0;

  const total = verified.reduce((sum, review) => sum + review.ratings[dimension], 0);
  return roundRating(total / verified.length);
}

export function calculateAverageRating(reviews: LecturerReview[]) {
  const verified = getVerifiedReviews(reviews);
  if (!verified.length) return 0;

  const total = verified.reduce((sum, review) => {
    const values = Object.values(review.ratings);
    return sum + values.reduce((innerSum, value) => innerSum + value, 0) / values.length;
  }, 0);

  return roundRating(total / verified.length);
}

export function ratingToPercent(value: number) {
  return Math.min(100, Math.max(0, (value / 5) * 100));
}

export function roundRating(value: number) {
  return Math.round(value * 10) / 10;
}

export function getStatusLabel(status: ReviewStatus) {
  const map: Record<ReviewStatus, string> = {
    verified: "Verified",
    moderation: "Dalam Moderasi",
    revision: "Perlu Revisi",
    rejected: "Ditolak"
  };

  return map[status];
}

export function getInitials(name: string) {
  return name
    .replace(/Dr\.|Prof\.|S\.E\.|M\.M\.|M\.Si\.|M\.Pd\.|M\.A\.|M\.Kom\.|M\.Psi\.|M\.T\.|Ph\.D\./g, "")
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function searchPosts(posts: Post[], query: string, faculty: string, topic: string) {
  const normalizedQuery = query.trim().toLowerCase();
  const facultyAliases: Record<string, (post: Post) => boolean> = {
    Semua: () => true,
    UM: () => true,
    FEB: (post) => post.faculty === "Fakultas Ekonomi dan Bisnis",
    FMIPA: (post) => post.faculty === "Fakultas Matematika dan IPA",
    Teknik: (post) => post.faculty === "Fakultas Teknik",
    Psikologi: (post) => post.faculty === "Fakultas Psikologi",
    Sastra: (post) => post.faculty === "Fakultas Sastra"
  };

  return posts.filter((post) => {
    const matchesQuery =
      !normalizedQuery ||
      post.content.toLowerCase().includes(normalizedQuery) ||
      post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
    const matchesFaculty = (facultyAliases[faculty] ?? ((item: Post) => item.faculty.includes(faculty)))(post);
    const matchesTopic = topic === "Untuk Kamu" || topic === "Kampusku" || post.topic === topic;

    return matchesQuery && matchesFaculty && matchesTopic;
  });
}

export function filterLecturers(
  lecturers: Lecturer[],
  reviews: LecturerReview[],
  filters: LecturerFilterState
) {
  const query = filters.query.trim().toLowerCase();

  const result = lecturers.filter((lecturer) => {
    const lecturerReviews = getLecturerReviews(reviews, lecturer.id);
    const verifiedCount = getVerifiedReviews(lecturerReviews).length;
    const average = calculateAverageRating(lecturerReviews);

    const matchesQuery =
      !query ||
      lecturer.name.toLowerCase().includes(query) ||
      lecturer.expertise.some((item) => item.toLowerCase().includes(query)) ||
      lecturer.courses.some((course) => course.toLowerCase().includes(query));
    const matchesCampus = filters.campus === "Semua" || lecturer.campus === filters.campus;
    const matchesFaculty = filters.faculty === "Semua" || lecturer.faculty === filters.faculty;
    const matchesProgram = filters.program === "Semua" || lecturer.program === filters.program;
    const matchesCourse =
      filters.course === "Semua" || lecturer.courses.some((course) => course === filters.course);
    const matchesRating = !filters.ratingMinimum || average >= filters.ratingMinimum;
    const matchesReviewCount = verifiedCount >= filters.reviewCountMinimum;

    return (
      matchesQuery &&
      matchesCampus &&
      matchesFaculty &&
      matchesProgram &&
      matchesCourse &&
      matchesRating &&
      matchesReviewCount
    );
  });

  return result.sort((a, b) => {
    const reviewsA = getLecturerReviews(reviews, a.id);
    const reviewsB = getLecturerReviews(reviews, b.id);

    switch (filters.sortBy) {
      case "highestRating":
        return calculateAverageRating(reviewsB) - calculateAverageRating(reviewsA);
      case "mostReviews":
        return getVerifiedReviews(reviewsB).length - getVerifiedReviews(reviewsA).length;
      case "learningValue":
        return (
          calculateDimensionAverage(reviewsB, "learningValue") -
          calculateDimensionAverage(reviewsA, "learningValue")
        );
      case "lightestWorkload":
        return (
          calculateDimensionAverage(reviewsB, "workload") -
          calculateDimensionAverage(reviewsA, "workload")
        );
      case "relevance":
      default:
        return Number(b.verifiedData) - Number(a.verifiedData);
    }
  });
}

export function containsUnsafeLanguage(text: string) {
  const unsafeWords = ["anjing", "bangsat", "goblok", "tolol", "bego", "bodoh banget"];
  const lowered = text.toLowerCase();
  return unsafeWords.some((word) => lowered.includes(word));
}
