"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Home, PenLine, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const mobileItems = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/lecturers", label: "Dosen", icon: GraduationCap },
  { href: "/app?compose=true", label: "Buat", icon: PenLine },
  { href: "/profile", label: "Profil", icon: UserRound }
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/94 px-3 pb-3 pt-2 backdrop-blur lg:hidden"
      aria-label="Navigasi mobile"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          const active = item.href !== "/app?compose=true" && (pathname === item.href || pathname.startsWith(`${item.href}/`));
          return (
            <Link
              href={item.href}
              key={item.label}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold transition-colors",
                item.label === "Buat"
                  ? "bg-primary text-white shadow-soft"
                  : active
                    ? "bg-surface-blue text-primary"
                    : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
