import Link from "next/link";
import { BookOpenText, Home, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function NotFoundView() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="max-w-xl p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-surface-blue text-primary">
          <SearchX className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="mt-5 flex items-center justify-center gap-2">
          <BookOpenText className="h-5 w-5 text-primary" aria-hidden="true" />
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">CariDosen</p>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-normal text-gray-950">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm leading-7 text-gray-500">
          Route ini tidak tersedia di prototype. Dua fitur utama yang aktif adalah RuangMahasiswa dan RuangDosen.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/app">
              <Home className="h-4 w-4" aria-hidden="true" />
              RuangMahasiswa
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/lecturers">Cari Dosen</Link>
          </Button>
        </div>
      </Card>
    </main>
  );
}
