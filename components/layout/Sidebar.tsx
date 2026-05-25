"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenText, GraduationCap, Home, PenLine, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app", label: "RuangMahasiswa", icon: Home },
  { href: "/lecturers", label: "RuangDosen", icon: GraduationCap },
  { href: "/profile", label: "Profil", icon: UserRound },
  { href: "/moderation", label: "Moderasi", icon: ShieldCheck }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] border-r border-border bg-white/92 px-5 py-6 backdrop-blur lg:flex lg:flex-col">
      <Link href="/" className="flex items-center gap-3" aria-label="Kembali ke landing page CariDosen">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-royal text-white shadow-soft">
          <BookOpenText className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-lg font-bold text-gray-950">CariDosen</p>
          <p className="text-xs font-medium text-gray-500">Academic experience</p>
        </div>
      </Link>

      <nav className="mt-8 space-y-2" aria-label="Navigasi utama">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all",
                active ? "bg-surface-blue text-primary shadow-sm" : "text-gray-600 hover:bg-gray-50 hover:text-gray-950"
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Button asChild className="mt-6 w-full">
        <Link href="/app?compose=true">
          <PenLine className="h-4 w-4" aria-hidden="true" />
          Buat Post
        </Link>
      </Button>

      <div className="mt-6 rounded-2xl border border-border bg-gradient-to-br from-surface-blue to-white p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Trust system</p>
        <p className="mt-2 text-sm font-semibold text-gray-950">Anonim untuk publik, terverifikasi untuk sistem.</p>
        <p className="mt-1 text-xs leading-5 text-gray-500">
          Review dosen lolos eligibility check, screening awal, dan human moderation.
        </p>
      </div>

      <div className="mt-auto rounded-2xl border border-border bg-gray-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            AN
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-gray-950">Anan</p>
            <p className="truncate text-xs text-gray-500">Mahasiswa Aktif - FEB</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
