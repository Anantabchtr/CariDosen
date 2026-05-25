import Link from "next/link";
import { Bookmark, MessageCircle, Star, ThumbsUp } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { ProfileCard } from "@/components/ui-custom/ProfileCard";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { StatsCard } from "@/components/ui-custom/StatsCard";
import { lecturerReviews, lecturers, posts, userProfile } from "@/lib/data";
import { calculateAverageRating, formatRelativeDate, getLecturerReviews } from "@/lib/utils";

export default function ProfilePage() {
  const savedLecturers = lecturers.filter((lecturer) => userProfile.savedLecturerIds.includes(lecturer.id));
  const savedThreads = posts.filter((post) => userProfile.savedThreadIds.includes(post.id));

  return (
    <AppShell>
      <div className="space-y-5">
        <ProfileCard profile={userProfile} />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatsCard label="Post" value={userProfile.stats.posts} icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Komentar" value={userProfile.stats.comments} icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Review dosen" value={userProfile.stats.lecturerReviews} icon={<Star className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Helpful received" value={userProfile.stats.helpfulReceived} icon={<ThumbsUp className="h-5 w-5" aria-hidden="true" />} />
        </section>

        <section className="grid gap-5 xl:grid-cols-2">
          <Card className="p-5">
            <SectionHeader title="Saved lecturers" description="Profil dosen yang disimpan untuk pertimbangan akademik." />
            <div className="mt-5 space-y-3">
              {savedLecturers.map((lecturer) => {
                const rating = calculateAverageRating(getLecturerReviews(lecturerReviews, lecturer.id));
                return (
                  <Link
                    key={lecturer.id}
                    href={`/lecturers/${lecturer.id}`}
                    className="block rounded-2xl border border-border bg-gray-50 p-4 transition hover:border-primary/25 hover:bg-surface-blue"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-gray-950">{lecturer.name}</p>
                        <p className="mt-1 text-xs text-gray-500">{lecturer.faculty}</p>
                      </div>
                      <BadgePill tone={rating ? "blue" : "gray"}>{rating ? rating.toFixed(1) : "Data awal"}</BadgePill>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>

          <Card className="p-5">
            <SectionHeader title="Saved threads" description="Diskusi akademik yang ingin dibaca ulang sebelum KRS atau tugas." />
            <div className="mt-5 space-y-3">
              {savedThreads.map((post) => (
                <Link
                  key={post.id}
                  href={`/app/thread/${post.id}`}
                  className="block rounded-2xl border border-border bg-gray-50 p-4 transition hover:border-primary/25 hover:bg-surface-blue"
                >
                  <div className="flex items-start gap-3">
                    <Bookmark className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="line-clamp-2 text-sm font-semibold leading-6 text-gray-800">{post.content}</p>
                      <p className="mt-2 text-xs text-gray-500">{post.commentsCount} komentar - {post.helpfulCount} helpful</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </section>

        <Card className="p-5">
          <SectionHeader title="Recent activity" description="Aktivitas kontribusi tanpa menampilkan NIM atau data sensitif." />
          <div className="mt-5 divide-y divide-border">
            {userProfile.recentActivity.map((activity) => (
              <div key={activity.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <BadgePill tone={activity.type === "review" ? "gold" : "blue"}>{activity.type}</BadgePill>
                  <p className="mt-2 font-semibold text-gray-950">{activity.title}</p>
                </div>
                <p className="text-sm text-gray-500">{formatRelativeDate(activity.timestamp)}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-surface-green p-4 text-sm leading-6 text-green-800">
            Identitas komunitas membantu menjaga diskusi bertanggung jawab, tetapi NIM dan identitas sensitif tidak
            ditampilkan publik.
          </div>
        </Card>

        <div className="flex justify-end">
          <Button asChild variant="secondary">
            <Link href="/app">Kembali ke RuangMahasiswa</Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
