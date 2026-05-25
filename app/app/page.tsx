"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, Flame, GraduationCap, PenLine, ShieldCheck, X } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { ComposerCard } from "@/components/ui-custom/ComposerCard";
import { EmptyState } from "@/components/ui-custom/EmptyState";
import { FilterChips } from "@/components/ui-custom/FilterChips";
import { PostCard } from "@/components/ui-custom/PostCard";
import { SearchBar } from "@/components/ui-custom/SearchBar";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { lecturerReviews, lecturers, posts as initialPosts } from "@/lib/data";
import type { Faculty, Post, PostTopic } from "@/lib/types";
import { calculateAverageRating, getLecturerReviews, searchPosts } from "@/lib/utils";

const tabs = ["Untuk Kamu", "Kampusku", "KRS", "Skripsi", "Mata Kuliah", "UTS/UAS"];
const facultyChips = ["Semua", "UM", "FEB", "FMIPA", "Teknik", "Psikologi", "Sastra"];

export default function AppHomePage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("Untuk Kamu");
  const [faculty, setFaculty] = useState("Semua");
  const [isComposerModalOpen, setIsComposerModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("compose=true")) {
      const timer = window.setTimeout(() => setIsComposerModalOpen(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const visiblePosts = useMemo(() => searchPosts(posts, query, faculty, tab), [posts, query, faculty, tab]);

  const suggestedLecturers = lecturers
    .map((lecturer) => ({
      lecturer,
      score: calculateAverageRating(getLecturerReviews(lecturerReviews, lecturer.id))
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  function addPost(content: string, topic: PostTopic, selectedFaculty: Faculty) {
    const newPost: Post = {
      id: `thread-local-${Date.now()}`,
      author: {
        name: "Anan",
        avatarLabel: "AN",
        status: "Mahasiswa Aktif",
        campus: "Universitas Negeri Malang",
        faculty: selectedFaculty,
        program: "Manajemen",
        verified: true
      },
      createdAt: new Date().toISOString(),
      content,
      tags: [topic, "UM"],
      topic,
      campus: "Universitas Negeri Malang",
      faculty: selectedFaculty,
      commentsCount: 0,
      helpfulCount: 0,
      savedCount: 0
    };
    setPosts((current) => [newPost, ...current]);
  }

  return (
    <AppShell
      rightRail={
        <>
          <Card className="p-5">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-accent-gold" aria-hidden="true" />
              <h2 className="font-bold text-gray-950">Topik ramai</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["KRS", "Skripsi", "UTS", "Metopen", "Rubrik", "Feedback"].map((item) => (
                <BadgePill key={item} tone={item === "KRS" ? "gold" : "blue"}>
                  #{item}
                </BadgePill>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="font-bold text-gray-950">Dosen disarankan</h2>
            </div>
            <div className="mt-4 space-y-4">
              {suggestedLecturers.map(({ lecturer, score }) => (
                <a
                  key={lecturer.id}
                  href={`/lecturers/${lecturer.id}`}
                  className="block rounded-2xl border border-border bg-gray-50 p-4 transition hover:border-primary/25 hover:bg-surface-blue"
                >
                  <p className="font-semibold text-gray-950">{lecturer.name}</p>
                  <p className="mt-1 text-xs text-gray-500">{lecturer.faculty}</p>
                  <p className="mt-2 text-sm font-bold text-primary">{score ? score.toFixed(1) : "Data awal"} rating</p>
                </a>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <ShieldCheck className="h-6 w-6 text-accent-green" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-gray-950">Ruang aman akademik</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              RuangMahasiswa tidak anonim penuh. Kampus, fakultas, dan status komunitas tetap terlihat agar diskusi
              lebih bertanggung jawab.
            </p>
          </Card>
        </>
      }
    >
      <div className="space-y-5">
        <SectionHeader
          eyebrow="RuangMahasiswa"
          title="Feed akademik yang cepat, sopan, dan berguna sebelum KRS."
          description="Diskusi kampus, tugas, skripsi, UTS/UAS, dan pengalaman kelas dengan identitas komunitas yang jelas."
        />

        <div className="sticky top-[73px] z-20 -mx-4 border-y border-border bg-background/92 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border lg:top-4">
          <SearchBar value={query} onChange={setQuery} placeholder="Cari pengalaman, topik, atau mata kuliah..." />
          <div className="mt-3">
            <FilterChips options={tabs} value={tab} onChange={setTab} label="Tab RuangMahasiswa" />
          </div>
          <div className="mt-2">
            <FilterChips options={facultyChips} value={faculty} onChange={setFaculty} label="Filter fakultas" />
          </div>
        </div>

        <div className="hidden lg:block">
          <ComposerCard
            onPost={(content, topic, selectedFaculty) => {
              addPost(content, topic, selectedFaculty);
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => setIsComposerModalOpen(true)}
          className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lift transition hover:bg-primary-royal active:scale-95 lg:hidden"
          aria-label="Buat post RuangMahasiswa"
        >
          <PenLine className="h-6 w-6" aria-hidden="true" />
        </button>

        {isComposerModalOpen ? (
          <div
            className="fixed inset-0 z-[70] bg-gray-950/45 px-3 py-6 backdrop-blur-sm lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Buat post RuangMahasiswa"
          >
            <div className="mx-auto max-h-full max-w-lg overflow-y-auto rounded-3xl bg-background p-3 shadow-lift">
              <div className="mb-3 flex items-center justify-between px-2 pt-1">
                <div>
                  <p className="text-sm font-bold text-gray-950">Buat post</p>
                  <p className="text-xs text-gray-500">RuangMahasiswa tidak anonim penuh.</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsComposerModalOpen(false)}
                  aria-label="Tutup composer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
              <ComposerCard
                onPost={(content, topic, selectedFaculty) => {
                  addPost(content, topic, selectedFaculty);
                  setIsComposerModalOpen(false);
                }}
              />
            </div>
          </div>
        ) : null}

        <div className="grid gap-4">
          {visiblePosts.length ? (
            visiblePosts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <EmptyState
              title="Belum ada diskusi yang cocok"
              description="Coba ubah kata kunci, tab, atau filter fakultas. Diskusi baru yang kamu buat akan langsung muncul di feed lokal."
            />
          )}
        </div>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-surface-blue p-2 text-primary">
              <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-bold text-gray-950">Future roadmap kecil</h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                Kalender akademik dan course map akan tetap menjadi placeholder sampai RuangMahasiswa dan RuangDosen
                stabil secara kualitas, keamanan, dan moderasi.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
