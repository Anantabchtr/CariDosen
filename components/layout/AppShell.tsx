"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "@/components/brand/LogoMark";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

interface AppShellProps {
  children: ReactNode;
  rightRail?: ReactNode;
}

export function AppShell({ children, rightRail }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[280px]">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-6 px-4 pb-28 pt-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8 lg:pb-10 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.main
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="min-w-0"
            >
              {children}
            </motion.main>
          </AnimatePresence>
          {rightRail ? (
            <aside className="hidden min-w-0 space-y-4 lg:block" aria-label="Panel tambahan">
              {rightRail}
            </aside>
          ) : null}
        </div>
      </div>
      <MobileBottomNav />
      <footer className="fixed inset-x-0 bottom-[76px] z-40 mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-white/95 px-3 py-2 text-center text-[11px] font-medium text-gray-500 shadow-sm backdrop-blur lg:bottom-4 lg:left-[280px]">
        <LogoMark size={32} />
        <span>Prototype menggunakan data dummy. Tidak merepresentasikan dosen atau mahasiswa nyata.</span>
      </footer>
    </div>
  );
}
