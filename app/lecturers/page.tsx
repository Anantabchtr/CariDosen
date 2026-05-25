"use client";

import { useMemo, useState } from "react";
import { Filter, SearchCheck, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/ui-custom/EmptyState";
import { LecturerCard } from "@/components/ui-custom/LecturerCard";
import { SearchBar } from "@/components/ui-custom/SearchBar";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { courses, faculties, lecturerReviews, lecturers, programs } from "@/lib/data";
import type { LecturerFilterState } from "@/lib/types";
import { filterLecturers, getLecturerReviews } from "@/lib/utils";

const sortOptions = [
  { value: "relevance", label: "Paling relevan" },
  { value: "highestRating", label: "Rating tertinggi" },
  { value: "mostReviews", label: "Review terbanyak" },
  { value: "learningValue", label: "Learning value tertinggi" },
  { value: "lightestWorkload", label: "Workload teringan" }
] as const;

export default function LecturersPage() {
  const [filters, setFilters] = useState<LecturerFilterState>({
    query: "",
    campus: "Semua",
    faculty: "Semua",
    program: "Semua",
    course: "Semua",
    ratingMinimum: 0,
    reviewCountMinimum: 0,
    sortBy: "relevance"
  });

  const result = useMemo(() => filterLecturers(lecturers, lecturerReviews, filters), [filters]);

  return (
    <AppShell
      rightRail={
        <>
          <Card className="p-5">
            <SearchCheck className="h-6 w-6 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-gray-950">Cara membaca profil</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Prioritaskan pola agregat, jumlah review valid, dan data objektif. Skor mentah tidak tampil jika review
              terverifikasi belum mencapai threshold.
            </p>
          </Card>
          <Card className="p-5">
            <ShieldCheck className="h-6 w-6 text-accent-green" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-gray-950">Hak dosen</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Dosen dapat mengklaim profil, mengoreksi data faktual, memberi tanggapan resmi, dan meminta review
              ditinjau ulang.
            </p>
          </Card>
        </>
      }
    >
      <div className="space-y-5">
        <SectionHeader
          eyebrow="RuangDosen"
          title="Cari dosen berdasarkan data objektif dan pengalaman mahasiswa."
          description="Review anonim hanya tampil setelah verifikasi, moderasi, dan cukup data untuk mengurangi bias."
        />

        <Card className="p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-bold text-gray-950">Search dan filter</h2>
          </div>
          <div className="mt-4 grid gap-4">
            <SearchBar
              value={filters.query}
              onChange={(query) => setFilters((current) => ({ ...current, query }))}
              placeholder="Cari nama dosen, mata kuliah, bidang..."
            />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <FilterSelect
                label="Fakultas"
                value={filters.faculty}
                options={["Semua", ...faculties]}
                onChange={(faculty) => setFilters((current) => ({ ...current, faculty }))}
              />
              <FilterSelect
                label="Prodi"
                value={filters.program}
                options={["Semua", ...programs]}
                onChange={(program) => setFilters((current) => ({ ...current, program }))}
              />
              <FilterSelect
                label="Mata kuliah"
                value={filters.course}
                options={["Semua", ...courses]}
                onChange={(course) => setFilters((current) => ({ ...current, course }))}
              />
              <FilterSelect
                label="Rating minimum"
                value={String(filters.ratingMinimum)}
                options={["0", "3", "3.5", "4", "4.5"]}
                onChange={(ratingMinimum) =>
                  setFilters((current) => ({ ...current, ratingMinimum: Number(ratingMinimum) }))
                }
              />
              <FilterSelect
                label="Review count"
                value={String(filters.reviewCountMinimum)}
                options={["0", "1", "5", "10", "20"]}
                onChange={(reviewCountMinimum) =>
                  setFilters((current) => ({ ...current, reviewCountMinimum: Number(reviewCountMinimum) }))
                }
              />
              <FilterSelect
                label="Sort"
                value={filters.sortBy}
                options={sortOptions.map((option) => option.value)}
                optionLabels={Object.fromEntries(sortOptions.map((option) => [option.value, option.label]))}
                onChange={(sortBy) =>
                  setFilters((current) => ({ ...current, sortBy: sortBy as LecturerFilterState["sortBy"] }))
                }
              />
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-gray-600">
            Menampilkan <span className="text-primary">{result.length}</span> dosen fiktif
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-gray-500 shadow-sm">
            <Filter className="h-4 w-4" aria-hidden="true" />
            Data dummy UM
          </div>
        </div>

        {result.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {result.map((lecturer) => (
              <LecturerCard key={lecturer.id} lecturer={lecturer} reviews={getLecturerReviews(lecturerReviews, lecturer.id)} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Dosen tidak ditemukan"
            description="Coba longgarkan filter rating, jumlah review, fakultas, atau kata kunci pencarian."
          />
        )}
      </div>
    </AppShell>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: string[];
  optionLabels?: Record<string, string>;
  onChange: (value: string) => void;
}

function FilterSelect({ label, value, options, optionLabels, onChange }: FilterSelectProps) {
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
          <option key={option} value={option}>
            {optionLabels?.[option] ?? option}
          </option>
        ))}
      </select>
    </div>
  );
}
