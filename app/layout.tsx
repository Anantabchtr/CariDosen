import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://caridosen.app"),
  title: {
    default: "CariDosen - Platform pengalaman akademik mahasiswa",
    template: "%s | CariDosen"
  },
  description:
    "CariDosen membantu mahasiswa berbagi pengalaman kuliah, membaca evaluasi dosen terverifikasi, dan mengambil keputusan akademik dengan lebih rasional.",
  applicationName: "CariDosen",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" }
    ],
    shortcut: "/favicon/favicon.ico",
    apple: [
      { url: "/brand/png/caridosen-app-icon-180.png", sizes: "180x180", type: "image/png" },
      { url: "/brand/png/caridosen-app-icon-152.png", sizes: "152x152", type: "image/png" },
      { url: "/brand/png/caridosen-app-icon-120.png", sizes: "120x120", type: "image/png" }
    ]
  },
  openGraph: {
    title: "CariDosen - Platform Pengalaman Akademik Mahasiswa",
    description:
      "Sebelum ambil kelas, pahami dulu pengalamannya. Baca evaluasi dosen terverifikasi dan diskusi akademik mahasiswa.",
    url: "https://caridosen.app",
    siteName: "CariDosen",
    images: [
      {
        url: "/brand/png/caridosen-og-image.png",
        width: 1200,
        height: 630,
        alt: "CariDosen logo"
      }
    ],
    locale: "id_ID",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "CariDosen - Platform Pengalaman Akademik Mahasiswa",
    description: "CariDosen membantu mahasiswa memahami pengalaman akademik sebelum mengambil keputusan perkuliahan.",
    images: ["/brand/png/caridosen-og-image.png"]
  }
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
