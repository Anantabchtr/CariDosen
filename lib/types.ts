export type Campus = "Universitas Negeri Malang";

export type Faculty =
  | "Fakultas Ekonomi dan Bisnis"
  | "Fakultas Teknik"
  | "Fakultas Ilmu Pendidikan"
  | "Fakultas Sastra"
  | "Fakultas Matematika dan IPA"
  | "Fakultas Psikologi";

export type Program =
  | "Manajemen"
  | "Akuntansi"
  | "Pendidikan Ekonomi"
  | "Teknik Informatika"
  | "Pendidikan Bahasa Inggris"
  | "Psikologi"
  | "Matematika";

export type PostTopic =
  | "KRS"
  | "Mata Kuliah"
  | "Skripsi"
  | "UTS/UAS"
  | "Organisasi"
  | "Umum";

export type UserStatus = "Mahasiswa Aktif" | "Alumni" | "Verified";

export type ReviewStatus = "verified" | "moderation" | "revision" | "rejected";

export interface AcademicIdentity {
  name: string;
  avatarLabel: string;
  status: UserStatus;
  campus: Campus;
  faculty: Faculty;
  program?: Program;
  verified: boolean;
}

export interface Post {
  id: string;
  author: AcademicIdentity;
  createdAt: string;
  content: string;
  tags: string[];
  topic: PostTopic;
  campus: Campus;
  faculty: Faculty;
  commentsCount: number;
  helpfulCount: number;
  savedCount: number;
  isPinned?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  author: AcademicIdentity;
  createdAt: string;
  content: string;
  helpfulCount: number;
  replies?: Comment[];
}

export interface RatingDimensions {
  clarity: number;
  fairness: number;
  responsiveness: number;
  workload: number;
  gradingTransparency: number;
  learningValue: number;
  wouldTakeAgain: number;
}

export interface Lecturer {
  id: string;
  name: string;
  title: string;
  campus: Campus;
  faculty: Faculty;
  program: Program;
  expertise: string[];
  courses: string[];
  verifiedData: boolean;
  claimed: boolean;
  education: string[];
  publications: string[];
  scholarUrl: string;
  sintaUrl: string;
}

export interface LecturerReview {
  id: string;
  lecturerId: string;
  course: string;
  semesterTaken: string;
  academicYear: string;
  gradeReleased: boolean;
  ratings: RatingDimensions;
  text: string;
  helpfulCount: number;
  status: ReviewStatus;
  createdAt: string;
}

export interface ModerationItem {
  id: string;
  type: "post" | "review";
  authorLabel: string;
  content: string;
  label:
    | "Possible personal attack"
    | "Too vague"
    | "AI-generated suspicion"
    | "Duplicate pattern"
    | "Verified";
  riskScore: number;
  status: "pending" | "approved" | "revision" | "rejected";
}

export interface ProfileActivity {
  id: string;
  type: "post" | "comment" | "review" | "save";
  title: string;
  timestamp: string;
}

export interface UserProfile {
  displayName: string;
  status: UserStatus;
  campus: Campus;
  faculty: Faculty;
  program: Program;
  badges: string[];
  stats: {
    posts: number;
    comments: number;
    lecturerReviews: number;
    helpfulReceived: number;
  };
  savedLecturerIds: string[];
  savedThreadIds: string[];
  recentActivity: ProfileActivity[];
}

export interface LecturerFilterState {
  query: string;
  campus: string;
  faculty: string;
  program: string;
  course: string;
  ratingMinimum: number;
  reviewCountMinimum: number;
  sortBy:
    | "relevance"
    | "highestRating"
    | "mostReviews"
    | "learningValue"
    | "lightestWorkload";
}
