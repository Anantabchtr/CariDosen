import Link from "next/link";
import { Home } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function NotFoundView() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="max-w-xl p-8 text-center">
        <div className="flex justify-center">
          <LogoMark size={80} priority />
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
