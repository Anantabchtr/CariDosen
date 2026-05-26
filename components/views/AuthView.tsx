"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { AppIconPreview } from "@/components/brand/AppIconPreview";
import { BrandHeader } from "@/components/brand/BrandHeader";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BadgePill } from "@/components/ui-custom/BadgePill";

interface AuthViewProps {
  mode: "login" | "register";
}

export function AuthView({ mode }: AuthViewProps) {
  const isRegister = mode === "register";

  return (
    <main className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-border bg-white shadow-lift lg:grid-cols-[1fr_0.92fr]">
          <section className="relative hidden bg-primary px-10 py-12 text-white lg:block">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_45%,rgba(246,195,67,0.16))]" />
            <div className="relative flex h-full flex-col">
              <BrandHeader logoHeight={40} horizontalVariant="light" priority />
              <div className="mt-16 max-w-md">
                <AppIconPreview size={120} className="rounded-3xl" />
                <h1 className="mt-8 text-4xl font-bold leading-tight tracking-normal">
                  Platform pengalaman akademik yang lebih aman.
                </h1>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  Masuk untuk berbagi pengalaman kuliah, menyimpan dosen, dan menulis review yang tetap diverifikasi
                  sistem.
                </p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                <BadgePill tone="gold">Anonim untuk publik</BadgePill>
                <BadgePill tone="green">Human moderation</BadgePill>
              </div>
            </div>
          </section>

          <section className="px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
            <div className="flex items-center justify-between gap-4">
              <BrandHeader logoHeight={36} className="lg:hidden" priority />
              <LogoMark size={32} className="hidden lg:block" priority />
              <Link href={isRegister ? "/login" : "/register"} className="text-sm font-semibold text-primary hover:text-primary-royal">
                {isRegister ? "Masuk" : "Daftar"}
              </Link>
            </div>

            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                {isRegister ? "Register" : "Login"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-normal text-gray-950">
                {isRegister ? "Buat akun komunitas." : "Masuk ke CariDosen."}
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                Simulasi autentikasi lokal untuk prototype. NIM tidak ditampilkan publik.
              </p>
            </div>

            <Card className="mt-8 p-5 shadow-none">
              <form className="space-y-4">
                {isRegister ? (
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama tampilan</Label>
                    <div className="relative">
                      <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                      <Input id="name" className="pl-11" placeholder="Anan" />
                    </div>
                  </div>
                ) : null}
                <div className="space-y-2">
                  <Label htmlFor="email">Email kampus</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <Input id="email" type="email" className="pl-11" placeholder="nama@student.um.ac.id" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <Input id="password" type="password" className="pl-11" placeholder="Minimal 8 karakter" />
                  </div>
                </div>
                <Button type="button" className="w-full">
                  {isRegister ? "Buat akun" : "Masuk"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </Card>

            <p className="mt-5 rounded-2xl bg-surface-blue p-4 text-xs leading-5 text-primary">
              Prototype menggunakan data dummy. Autentikasi, verifikasi, dan review disimulasikan dengan state lokal.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
