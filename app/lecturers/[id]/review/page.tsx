"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ShieldAlert, ShieldCheck, Send } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { EmptyState } from "@/components/ui-custom/EmptyState";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { lecturers } from "@/lib/data";
import type { RatingDimensions } from "@/lib/types";
import { containsUnsafeLanguage, ratingLabels } from "@/lib/utils";

const ratingKeys: (keyof RatingDimensions)[] = [
  "clarity",
  "fairness",
  "responsiveness",
  "workload",
  "gradingTransparency",
  "learningValue",
  "wouldTakeAgain"
];

const defaultRatings: RatingDimensions = {
  clarity: 4,
  fairness: 4,
  responsiveness: 4,
  workload: 3,
  gradingTransparency: 4,
  learningValue: 4,
  wouldTakeAgain: 4
};

export default function CreateReviewPage() {
  const params = useParams<{ id: string }>();
  const lecturer = lecturers.find((item) => item.id === params.id);
  const [course, setCourse] = useState(lecturer?.courses[0] ?? "");
  const [semesterTaken, setSemesterTaken] = useState("Ganjil");
  const [academicYear, setAcademicYear] = useState("2025/2026");
  const [gradeReleased, setGradeReleased] = useState("Ya");
  const [ratings, setRatings] = useState<RatingDimensions>(defaultRatings);
  const [text, setText] = useState("");
  const [truthful, setTruthful] = useState(false);
  const [verified, setVerified] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const characterCount = text.trim().length;
  const average = useMemo(() => {
    const values = Object.values(ratings);
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  }, [ratings]);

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (characterCount < 80) {
      setError("Review minimal 80 karakter agar pengalaman akademik cukup spesifik.");
      return;
    }

    if (containsUnsafeLanguage(text)) {
      setError("Review mengandung kata kasar ekstrem. Fokus pada pengalaman akademik, bukan serangan personal.");
      return;
    }

    if (!truthful || !verified) {
      setError("Centang dua pernyataan keamanan sebelum mengirim review.");
      return;
    }

    setSubmitted(true);
  }

  return (
    <AppShell
      rightRail={
        <Card className="p-5">
          <ShieldCheck className="h-6 w-6 text-accent-green" aria-hidden="true" />
          <h2 className="mt-3 font-bold text-gray-950">Prinsip review aman</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Fokus pada pengalaman akademik, bukan serangan personal. Review anonim untuk publik, bukan anonim untuk
            sistem.
          </p>
        </Card>
      }
    >
      <div className="space-y-5">
        <Button asChild variant="ghost">
          <Link href={`/lecturers/${lecturer.id}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke profil
          </Link>
        </Button>

        {submitted ? (
          <Card className="p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-surface-green text-accent-green">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-2xl font-bold text-gray-950">Review masuk ke proses moderasi.</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500">
              Review akan tampil setelah lolos pemeriksaan keamanan dan jumlah review mencukupi. Jika nilai belum keluar,
              review disimpan tetapi baru diproses setelah nilai keluar.
            </p>
            <Button asChild className="mt-6">
              <Link href={`/lecturers/${lecturer.id}`}>Lihat profil dosen</Link>
            </Button>
          </Card>
        ) : (
          <>
            <SectionHeader
              eyebrow="Create Review"
              title={`Tulis review untuk ${lecturer.name}`}
              description="Review harus spesifik pada proses pembelajaran, komunikasi, tugas, penilaian, dan feedback."
            />

            <form onSubmit={handleSubmit} className="space-y-5">
              <Card className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <BadgePill tone="green">Anonim untuk publik</BadgePill>
                  <BadgePill tone="blue">Diverifikasi sistem</BadgePill>
                  <BadgePill tone="gold">Human moderation</BadgePill>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <FieldSelect label="Pilih mata kuliah" value={course} options={lecturer.courses} onChange={setCourse} />
                  <FieldSelect label="Semester mengambil kelas" value={semesterTaken} options={["Ganjil", "Genap", "Pendek"]} onChange={setSemesterTaken} />
                  <FieldSelect label="Tahun akademik" value={academicYear} options={["2025/2026", "2024/2025", "2023/2024", "2022/2023"]} onChange={setAcademicYear} />
                  <FieldSelect label="Apakah nilai sudah keluar?" value={gradeReleased} options={["Ya", "Tidak"]} onChange={setGradeReleased} />
                </div>
                {gradeReleased === "Tidak" ? (
                  <div className="mt-4 flex items-start gap-2 rounded-2xl bg-surface-gold p-4 text-sm leading-6 text-amber-900">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    Untuk keamanan dan objektivitas, review akan disimpan tetapi baru diproses setelah nilai keluar.
                  </div>
                ) : null}
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-gray-950">Rating sliders</h2>
                  <p className="rounded-full bg-surface-blue px-3 py-1 text-sm font-bold text-primary">{average.toFixed(1)} rata-rata</p>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {ratingKeys.map((key) => (
                    <div key={key} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor={key}>{ratingLabels[key]}</Label>
                        <span className="text-sm font-bold text-primary">{ratings[key]}</span>
                      </div>
                      <input
                        id={key}
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={ratings[key]}
                        onChange={(event) =>
                          setRatings((current) => ({ ...current, [key]: Number(event.target.value) }))
                        }
                        className="w-full accent-[#273984]"
                      />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <div className="space-y-2">
                  <Label htmlFor="review">Text review</Label>
                  <Textarea
                    id="review"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Ceritakan pengalaman akademikmu secara spesifik. Fokus pada proses pembelajaran, komunikasi, tugas, penilaian, dan feedback. Hindari serangan personal."
                    className="min-h-[180px]"
                  />
                  <p className="text-xs font-medium text-gray-500">{characterCount}/80 karakter minimum</p>
                </div>
                <div className="mt-5 space-y-3">
                  <label className="flex items-start gap-3 rounded-2xl border border-border bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                    <input
                      type="checkbox"
                      checked={truthful}
                      onChange={(event) => setTruthful(event.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-border text-primary"
                    />
                    Saya menyatakan review ini berdasarkan pengalaman pribadi dan bukan fitnah.
                  </label>
                  <label className="flex items-start gap-3 rounded-2xl border border-border bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                    <input
                      type="checkbox"
                      checked={verified}
                      onChange={(event) => setVerified(event.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-border text-primary"
                    />
                    Saya memahami identitas saya tidak ditampilkan publik, tetapi tetap diverifikasi oleh sistem.
                  </label>
                </div>
                {error ? <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
                <div className="mt-5 flex justify-end">
                  <Button type="submit">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Kirim untuk Ditinjau
                  </Button>
                </div>
              </Card>
            </form>
          </>
        )}
      </div>
    </AppShell>
  );
}

interface FieldSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function FieldSelect({ label, value, options, onChange }: FieldSelectProps) {
  const id = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm font-medium text-gray-700"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
