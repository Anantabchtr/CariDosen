import { LogoMark } from "@/components/brand/LogoMark";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="flex flex-col items-center text-center">
        <LogoMark size={96} priority />
        <p className="mt-6 text-sm font-semibold text-primary">Memuat CariDosen...</p>
      </div>
    </main>
  );
}
