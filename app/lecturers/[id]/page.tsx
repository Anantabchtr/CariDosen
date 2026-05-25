"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, BookOpen, FileText, GraduationCap, ShieldCheck, Star, UsersRound } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui-custom/EmptyState";
import { LecturerHeader } from "@/components/ui-custom/LecturerHeader";
import { RatingBar } from "@/components/ui-custom/RatingBar";
import { RatingRadarChart } from "@/components/ui-custom/RatingRadarChart";
import { ReviewCard } from "@/components/ui-custom/ReviewCard";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { StatsCard } from "@/components/ui-custom/StatsCard";
import { lecturerReviews, lecturers } from "@/lib/data";
import type { RatingDimensions } from "@/lib/types";
import {
  calculateDimensionAverage,
  getLecturerReviews,
  getVerifiedReviews,
  hasReviewThreshold,
  ratingLabels
} from "@/lib/utils";

const ratingKeys: (keyof RatingDimensions)[] = [
  "clarity",
  "fairness",
  "responsiveness",
  "workload",
  "gradingTransparency",
  "learningValue",
  "wouldTakeAgain"
];

export default function LecturerDetailPage() {
  const params = useParams<{ id: string }>();
  const lecturer = lecturers.find((item) => item.id === params.id);

  if (!lecturer) {
    return (
      <AppShell>
        <EmptyState
          title="Profil dosen tidak ditemukan"
          description="Data dummy ini tidak memiliki profil dengan ID tersebut."
          action={
            <Button asChild>
              <Link href="/lecturers">Kembali ke RuangDosen</Link>
            </Button>
          }
        />
      </AppShell>
    );
  }

  const reviews = getLecturerReviews(lecturerReviews, lecturer.id);
  const verifiedReviews = getVerifiedReviews(reviews);
  const enoughData = hasReviewThreshold(reviews);
  const moderationCount = reviews.filter((review) => review.status === "moderation").length;
  const semesterMode = getSemesterMode(verifiedReviews.map((review) => review.semesterTaken));
  const distribution = [1, 2, 3, 4, 5].map((rating) => ({
    rating: `${rating}`,
    count: verifiedReviews.filter((review) => {
      const average =
        Object.values(review.ratings).reduce((sum, value) => sum + value, 0) / Object.values(review.ratings).length;
      return Math.round(average) === rating;
    }).length
  }));

  return (
    <AppShell
      rightRail={
        <>
          <Card className="p-5">
            <ShieldCheck className="h-6 w-6 text-accent-green" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-gray-950">Hak Dosen</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Dosen dapat mengklaim profil, mengoreksi data faktual, memberi tanggapan resmi, dan meminta review
              ditinjau ulang. Dosen tidak dapat menghapus review hanya karena negatif.
            </p>
          </Card>
          <Card className="p-5">
            <BookOpen className="h-6 w-6 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-gray-950">Mata kuliah terkait</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {lecturer.courses.map((course) => (
                <span key={course} className="rounded-full bg-surface-blue px-3 py-1.5 text-xs font-semibold text-primary">
                  {course}
                </span>
              ))}
            </div>
          </Card>
        </>
      }
    >
      <div className="space-y-6">
        <Button asChild variant="ghost">
          <Link href="/lecturers">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke daftar dosen
          </Link>
        </Button>

        <LecturerHeader lecturer={lecturer} reviews={reviews} />

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-surface-blue p-2 text-primary">
              <Star className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-950">Ringkasan Pengalaman Mahasiswa</h2>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                {enoughData
                  ? "Berdasarkan review terverifikasi, mahasiswa banyak menilai dosen ini kuat dalam kejelasan konsep dan relevansi materi. Beberapa catatan muncul pada beban tugas dan transparansi rubrik penilaian."
                  : "Data review terverifikasi belum cukup banyak, sehingga ringkasan hanya ditampilkan sebagai gambaran awal dan tidak boleh dipakai sebagai penilaian absolut."}
              </p>
              <p className="mt-3 rounded-2xl bg-surface-gold p-3 text-xs leading-5 text-amber-900">
                Ringkasan ini dibuat dari pola review agregat dan dapat berubah seiring bertambahnya data. Ringkasan ini
                dibuat dari data agregat dan bukan penilaian absolut.
              </p>
            </div>
          </div>
        </Card>

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <Card className="p-5">
            <SectionHeader title="Rating Multidimensi" description="Skor dinilai dari pengalaman akademik, bukan opini personal di luar kelas." />
            {!enoughData ? (
              <div className="mt-5 rounded-2xl bg-surface-gold p-4 text-sm leading-6 text-amber-900">
                Data belum cukup untuk menampilkan skor agregat secara aman. Minimal 20 review terverifikasi diperlukan.
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {ratingKeys.map((key) => (
                  <RatingBar key={key} label={ratingLabels[key]} value={calculateDimensionAverage(reviews, key)} />
                ))}
              </div>
            )}
          </Card>
          <Card className="p-5">
            {enoughData ? (
              <RatingRadarChart reviews={reviews} />
            ) : (
              <div className="flex h-[320px] flex-col items-center justify-center rounded-2xl bg-gray-50 p-6 text-center">
                <ShieldCheck className="h-8 w-8 text-gray-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-gray-700">Radar chart menunggu threshold review.</p>
              </div>
            )}
          </Card>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatsCard label="Total review" value={reviews.length} icon={<UsersRound className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Review valid" value={verifiedReviews.length} icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Dalam moderasi" value={moderationCount} icon={<FileText className="h-5 w-5" aria-hidden="true" />} />
          <StatsCard label="Semester terbanyak" value={semesterMode || "-"} icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />} />
        </section>

        <Card className="p-5">
          <SectionHeader title="Statistik Review" description="Distribusi rating dibulatkan dari rata-rata multidimensi tiap review." />
          <div className="mt-5 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distribution}>
                <XAxis dataKey="rating" tick={{ fill: "#6B7280", fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 16, borderColor: "#E5E7EB" }} />
                <Bar dataKey="count" fill="#2F4BB8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeader title="Data Objektif Dosen" description="Data faktual dummy untuk menunjukkan struktur profil yang bisa dikoreksi." />
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <InfoBlock title="Riwayat pendidikan" items={lecturer.education} />
            <InfoBlock title="Bidang keahlian" items={lecturer.expertise} />
            <InfoBlock title="Publikasi/jurnal dummy" items={lecturer.publications} />
            <InfoBlock title="Mata kuliah pernah diampu" items={lecturer.courses} />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href={lecturer.scholarUrl} target="_blank" rel="noreferrer">
                Google Scholar dummy
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={lecturer.sintaUrl} target="_blank" rel="noreferrer">
                SINTA dummy
              </a>
            </Button>
          </div>
        </Card>

        <section className="space-y-4">
          <SectionHeader
            title="Review Mahasiswa"
            description="Identitas asli reviewer tidak tampil. Anonim untuk publik, bukan anonim untuk sistem."
            action={
              <Button asChild>
                <Link href={`/lecturers/${lecturer.id}/review`}>Tulis Review</Link>
              </Button>
            }
          />
          {verifiedReviews.length ? (
            verifiedReviews.slice(0, 8).map((review) => <ReviewCard key={review.id} review={review} />)
          ) : (
            <EmptyState
              title="Belum ada review valid"
              description="Review akan tampil setelah lolos pemeriksaan keamanan dan jumlah review mencukupi."
            />
          )}
        </section>
      </div>
    </AppShell>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-gray-50 p-4">
      <h3 className="font-bold text-gray-950">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function getSemesterMode(items: string[]) {
  const counts = items.reduce<Record<string, number>>((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
}
