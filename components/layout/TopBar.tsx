"use client";

import Link from "next/link";
import { BookOpenText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/92 px-4 py-3 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="CariDosen">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
            <BookOpenText className="h-5 w-5" aria-hidden="true" />
          </div>
        </Link>
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <Input
            className="h-10 rounded-2xl bg-gray-50 pl-9"
            placeholder="Cari diskusi atau dosen..."
            aria-label="Cari diskusi atau dosen"
          />
        </div>
      </div>
    </header>
  );
}
