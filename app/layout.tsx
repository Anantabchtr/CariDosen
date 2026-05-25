import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "CariDosen - Platform pengalaman akademik mahasiswa",
    template: "%s | CariDosen"
  },
  description:
    "CariDosen membantu mahasiswa berbagi pengalaman kuliah, membaca evaluasi dosen terverifikasi, dan mengambil keputusan akademik dengan lebih rasional."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#273984"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
