"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import { CTAButton } from "@/components/ui-custom/CTAButton";
import { SectionHeader } from "@/components/ui-custom/SectionHeader";
import { TrustBadge } from "@/components/ui-custom/TrustBadge";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 }
};

const problemItems = [
  "Mahasiswa sering mengambil kelas tanpa informasi memadai.",
  "Evaluasi internal kampus tidak selalu transparan bagi mahasiswa berikutnya.",
  "Review mentah tanpa verifikasi berisiko bias dan fitnah."
];

const solutionItems = [
  "RuangMahasiswa untuk diskusi akademik yang terlihat konteks kampus dan fakultasnya.",
  "RuangDosen untuk evaluasi dosen multidimensi berbasis pengalaman perkuliahan.",
  "Verifikasi, AI screening, dan human moderation untuk menjaga ruang tetap sehat."
];

const trustItems = [
  "Identity verification",
  "Eligibility check",
  "AI anomaly detection",
  "Human moderation",
  "Minimum review threshold"
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-white/88 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="CariDosen">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
              <BookOpenText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-950">CariDosen</p>
              <p className="hidden text-xs text-gray-500 sm:block">Platform pengalaman akademik mahasiswa</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 md:flex" aria-label="Landing navigation">
            <Link href="#features" className="rounded-full px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100">
              Fitur
            </Link>
            <Link href="#trust" className="rounded-full px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100">
              Trust
            </Link>
          </nav>
          <Button asChild>
            <Link href="/app">
              Mulai Jelajahi
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <section className="relative px-4 py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-x-0 top-0 h-[620px] bg-[linear-gradient(135deg,rgba(39,57,132,0.10),rgba(246,195,67,0.10),rgba(59,170,93,0.08))]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div {...fadeUp} transition={{ duration: 0.45 }} className="max-w-3xl">
            <BadgePill tone="blue">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Platform pengalaman akademik mahasiswa
            </BadgePill>
            <h1 className="mt-6 max-w-4xl text-balance text-[2.15rem] font-bold leading-tight tracking-normal text-gray-950 sm:text-5xl">
              Sebelum ambil kelas, pahami dulu pengalamannya.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              CariDosen membantu mahasiswa berbagi pengalaman kuliah, membaca evaluasi dosen terverifikasi, dan
              mengambil keputusan akademik dengan lebih rasional.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/app">Masuk ke RuangMahasiswa</CTAButton>
              <CTAButton href="/lecturers" variant="outline">Cari Dosen</CTAButton>
            </div>
            <p className="mt-5 text-sm font-semibold text-primary">Anonim untuk publik, terverifikasi untuk sistem.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative min-h-[520px]"
            aria-label="Mockup feed dan profil dosen CariDosen"
          >
            <div className="absolute left-0 top-6 w-[86%] rounded-3xl border border-white/70 bg-white p-5 shadow-lift sm:w-[72%]">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  NA
                </div>
                <div>
                  <p className="font-bold text-gray-950">Nadya</p>
                  <p className="text-xs text-gray-500">Mahasiswa Aktif - FEB UM</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-700">
                Ada yang pernah ambil Manajemen Keuangan Lanjutan? Workload-nya seberat apa kalau sambil ambil
                Metopen?
              </p>
              <div className="mt-4 flex gap-2">
                <BadgePill tone="gold">KRS</BadgePill>
                <BadgePill tone="blue">FEB</BadgePill>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-gray-500">
                <div className="rounded-2xl bg-gray-50 p-3">
                  <MessageCircle className="mx-auto mb-1 h-4 w-4" aria-hidden="true" />
                  18 komentar
                </div>
                <div className="rounded-2xl bg-surface-green p-3 text-green-700">42 helpful</div>
                <div className="rounded-2xl bg-surface-blue p-3 text-primary">13 save</div>
              </div>
            </div>

            <div className="absolute bottom-10 right-0 w-[88%] rounded-3xl border border-white/70 bg-white p-5 shadow-lift sm:w-[68%]">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-royal font-bold text-white">
                  AP
                </div>
                <div>
                  <p className="font-bold text-gray-950">Dr. Arif Pratama, M.M.</p>
                  <p className="text-xs text-gray-500">FEB - Manajemen</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <TrustBadge type="verifiedData" />
                    <TrustBadge type="enoughReviews" />
                  </div>
                </div>
              </div>
              <div className="mt-5 rounded-2xl bg-surface-blue p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Ringkasan pengalaman</p>
                <p className="mt-2 text-sm leading-6 text-gray-700">
                  Kuat dalam kejelasan konsep dan relevansi materi. Catatan utama muncul pada workload riset.
                </p>
              </div>
            </div>

            <div className="absolute right-6 top-0 hidden rounded-2xl bg-accent-gold px-4 py-3 text-sm font-bold text-gray-950 shadow-soft sm:block">
              Verified, moderated, multidimensi
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Problem"
            title="Keputusan akademik sering dibuat dengan informasi yang setengah gelap."
            description="CariDosen menjaga diskusi tetap akademik: pengalaman dibagikan dengan konteks, bukan sebagai ruang gosip."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {problemItems.map((item) => (
              <motion.div key={item} whileHover={{ y: -3 }} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                <Search className="h-6 w-6 text-primary" aria-hidden="true" />
                <p className="mt-4 text-sm leading-6 text-gray-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Solution" title="Dua ruang utama untuk pengalaman akademik yang lebih sehat." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {solutionItems.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-background p-5">
                <CheckCircle2 className="h-6 w-6 text-accent-green" aria-hidden="true" />
                <p className="mt-4 text-sm leading-6 text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Two Core Features" title="Fokus pada RuangMahasiswa dan RuangDosen." />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
              <UsersRound className="h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-gray-950">RuangMahasiswa</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Forum akademik untuk berbagi pengalaman kuliah, bertanya soal KRS, skripsi, tugas, UTS/UAS, dan
                kehidupan perkuliahan.
              </p>
              <Button asChild variant="secondary" className="mt-5">
                <Link href="/app">Masuk forum</Link>
              </Button>
            </div>
            <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
              <GraduationCap className="h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-gray-950">RuangDosen</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Profil dosen dengan data objektif, review anonim terverifikasi, rating multidimensi, AI summary, dan
                human moderation.
              </p>
              <Button asChild variant="secondary" className="mt-5">
                <Link href="/lecturers">Cari dosen</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="trust" className="bg-primary px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Trust System"
            title="Anonim untuk publik, terverifikasi untuk sistem."
            description="Review harus fokus pada proses pembelajaran, komunikasi, tugas, penilaian, dan feedback."
            tone="inverse"
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {trustItems.map((item) => (
              <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-5 w-5 text-accent-gold" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <p className="max-w-3xl text-2xl font-bold">Bangun ekosistem akademik yang lebih transparan.</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
              Future roadmap kecil: kalender akademik, insight agregat, dan course map hanya akan muncul setelah dua
              fitur utama stabil dan aman.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/app" variant="gold">Mulai Jelajahi</CTAButton>
              <CTAButton href="/lecturers" variant="outline">Cari Dosen</CTAButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-xs font-medium text-gray-500">
        Prototype menggunakan data dummy. Tidak merepresentasikan dosen atau mahasiswa nyata.
      </footer>
    </main>
  );
}
