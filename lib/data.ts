import type {
  Campus,
  Comment,
  Faculty,
  Lecturer,
  LecturerReview,
  ModerationItem,
  Post,
  Program,
  UserProfile
} from "@/lib/types";

export const campuses: Campus[] = ["Universitas Negeri Malang"];

export const faculties: Faculty[] = [
  "Fakultas Ekonomi dan Bisnis",
  "Fakultas Teknik",
  "Fakultas Ilmu Pendidikan",
  "Fakultas Sastra",
  "Fakultas Matematika dan IPA",
  "Fakultas Psikologi"
];

export const programs: Program[] = [
  "Manajemen",
  "Akuntansi",
  "Pendidikan Ekonomi",
  "Teknik Informatika",
  "Pendidikan Bahasa Inggris",
  "Psikologi",
  "Matematika"
];

export const courses = [
  "Manajemen Keuangan",
  "Manajemen Strategik",
  "Perilaku Organisasi",
  "Metodologi Penelitian",
  "Akuntansi Manajemen",
  "Ekonomi Mikro",
  "Statistika Bisnis",
  "Sistem Informasi Manajemen",
  "Psikologi Pendidikan",
  "Bahasa Inggris Akademik"
];

const umIdentity = {
  campus: "Universitas Negeri Malang" as const
};

export const posts: Post[] = [
  {
    id: "thread-krs-keuangan-lanjutan",
    author: {
      name: "Nadya",
      avatarLabel: "NA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-25T07:25:00+07:00",
    content:
      "Ada yang pernah ambil Manajemen Keuangan Lanjutan? Workload-nya seberat apa kalau sambil ambil Metopen?",
    tags: ["KRS", "Manajemen Keuangan", "FEB"],
    topic: "KRS",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 18,
    helpfulCount: 42,
    savedCount: 13,
    isPinned: true
  },
  {
    id: "thread-survive-semester-5",
    author: {
      name: "Arka",
      avatarLabel: "AR",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Akuntansi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-24T20:40:00+07:00",
    content:
      "Tips survive semester 5 FEB UM: jangan numpuk tugas riset di akhir. Cicil instrumen dan cari jurnal pembanding dari minggu pertama.",
    tags: ["FEB", "Semester 5", "Metodologi Penelitian"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 11,
    helpfulCount: 57,
    savedCount: 21
  },
  {
    id: "thread-tugas-berat-vs-santai",
    author: {
      name: "Bintang",
      avatarLabel: "BI",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-24T15:10:00+07:00",
    content:
      "Menurut kalian, lebih baik ambil dosen yang tugasnya berat tapi feedback jelas, atau dosen santai tapi nilai tidak transparan?",
    tags: ["Diskusi", "KRS", "Feedback"],
    topic: "KRS",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    commentsCount: 33,
    helpfulCount: 76,
    savedCount: 18
  },
  {
    id: "thread-jadwal-uts",
    author: {
      name: "Sasha",
      avatarLabel: "SA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Psikologi",
      program: "Psikologi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-23T12:05:00+07:00",
    content:
      "Reminder: minggu depan banyak kelas mulai UTS. Drop jadwal UTS prodi kalian di sini biar yang bentrok bisa siap-siap konsultasi.",
    tags: ["UTS", "Jadwal", "Kampusku"],
    topic: "UTS/UAS",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Psikologi",
    commentsCount: 27,
    helpfulCount: 64,
    savedCount: 9
  },
  {
    id: "thread-skripsi-pasar-modal",
    author: {
      name: "Reno",
      avatarLabel: "RE",
      status: "Alumni",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-22T19:20:00+07:00",
    content:
      "Aku alumni FEB. Kalau mau skripsi topik pasar modal, mulai baca laporan tahunan dari sekarang. Data cleaning-nya sering lebih lama dari nulis bab 4.",
    tags: ["Skripsi", "Pasar Modal", "FEB"],
    topic: "Skripsi",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 15,
    helpfulCount: 81,
    savedCount: 32
  },
  {
    id: "thread-sim-praktikum",
    author: {
      name: "Dika",
      avatarLabel: "DI",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-21T10:12:00+07:00",
    content:
      "Sistem Informasi Manajemen minggu ini praktikum studi kasus. Saran: baca brief sebelum masuk lab, jadi diskusinya tidak cuma ngejar template.",
    tags: ["SIM", "Praktikum", "Teknik"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    commentsCount: 8,
    helpfulCount: 29,
    savedCount: 6
  },
  {
    id: "thread-akuntansi-manajemen",
    author: {
      name: "Mira",
      avatarLabel: "MI",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Akuntansi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-20T18:42:00+07:00",
    content:
      "Akuntansi Manajemen kerasa lebih ringan kalau latihan soal varians biaya dicicil. Ada rekomendasi kanal belajar yang bahas pelan-pelan?",
    tags: ["Akuntansi", "Latihan Soal", "FEB"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 9,
    helpfulCount: 23,
    savedCount: 11
  },
  {
    id: "thread-bahasa-inggris-akademik",
    author: {
      name: "Irene",
      avatarLabel: "IR",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Sastra",
      program: "Pendidikan Bahasa Inggris",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-20T08:30:00+07:00",
    content:
      "Buat Bahasa Inggris Akademik, jangan takut minta feedback outline. Dosen biasanya lebih responsif kalau draft sudah punya argumen utama.",
    tags: ["Writing", "Feedback", "Sastra"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Sastra",
    commentsCount: 6,
    helpfulCount: 35,
    savedCount: 14
  },
  {
    id: "thread-metopen-sampel",
    author: {
      name: "Kevin",
      avatarLabel: "KE",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Matematika dan IPA",
      program: "Matematika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-19T21:15:00+07:00",
    content:
      "Metopen: kalau populasi penelitian belum jelas, jangan langsung bikin kuesioner. Konsultasikan operasional variabel dulu supaya revisinya tidak bolak-balik.",
    tags: ["Metodologi Penelitian", "Skripsi", "FMIPA"],
    topic: "Skripsi",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Matematika dan IPA",
    commentsCount: 13,
    helpfulCount: 49,
    savedCount: 20
  },
  {
    id: "thread-psikologi-pendidikan-observasi",
    author: {
      name: "Laras",
      avatarLabel: "LA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Psikologi",
      program: "Psikologi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-19T09:00:00+07:00",
    content:
      "Psikologi Pendidikan ada tugas observasi. Simpan informed consent dan catatan lapangan rapi dari awal, itu sering jadi penyelamat pas laporan.",
    tags: ["Psikologi Pendidikan", "Tugas", "Etik"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Psikologi",
    commentsCount: 7,
    helpfulCount: 38,
    savedCount: 16
  },
  {
    id: "thread-organisasi-vs-kelas-pagi",
    author: {
      name: "Gilang",
      avatarLabel: "GI",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ilmu Pendidikan",
      program: "Pendidikan Ekonomi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-18T16:48:00+07:00",
    content:
      "Ada yang pernah ngatur jadwal organisasi padat sambil kelas pagi? Aku lagi cari cara biar tugas kelompok tetap adil pembagiannya.",
    tags: ["Organisasi", "Manajemen Waktu"],
    topic: "Organisasi",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ilmu Pendidikan",
    commentsCount: 12,
    helpfulCount: 31,
    savedCount: 7
  },
  {
    id: "thread-statistika-bisnis",
    author: {
      name: "Putri",
      avatarLabel: "PU",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-18T11:35:00+07:00",
    content:
      "Statistika Bisnis lebih kebayang setelah latihan interpretasi output, bukan cuma hafal rumus. Ada yang punya contoh soal korelasi yang enak dibahas?",
    tags: ["Statistika Bisnis", "Latihan", "FEB"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 16,
    helpfulCount: 44,
    savedCount: 19
  },
  {
    id: "thread-rubrik-penilaian",
    author: {
      name: "Yoga",
      avatarLabel: "YO",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-17T22:10:00+07:00",
    content:
      "Cara sopan minta rubrik penilaian ke dosen gimana ya? Biar tidak terkesan menuntut, tapi kelompokku perlu arah yang lebih jelas.",
    tags: ["Rubrik", "Komunikasi", "Tugas Kelompok"],
    topic: "Umum",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    commentsCount: 19,
    helpfulCount: 58,
    savedCount: 22
  },
  {
    id: "thread-kelas-pengganti",
    author: {
      name: "Alya",
      avatarLabel: "AL",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Sastra",
      program: "Pendidikan Bahasa Inggris",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-17T14:05:00+07:00",
    content:
      "Kelas pengganti malam bikin capek, tapi diskusi bisa lebih fokus kalau moderator kelompok sudah siap. Ada format notulensi yang praktis?",
    tags: ["Kelas Pengganti", "Diskusi"],
    topic: "Umum",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Sastra",
    commentsCount: 5,
    helpfulCount: 18,
    savedCount: 4
  },
  {
    id: "thread-konsultasi-skripsi",
    author: {
      name: "Bagas",
      avatarLabel: "BA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-16T19:40:00+07:00",
    content:
      "Konsultasi skripsi paling produktif kalau kirim pertanyaan spesifik. Aku biasanya tulis 3 poin: masalah, opsi solusi, dan keputusan yang diminta.",
    tags: ["Skripsi", "Bimbingan", "FEB"],
    topic: "Skripsi",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 22,
    helpfulCount: 73,
    savedCount: 30
  },
  {
    id: "thread-ekonomi-mikro",
    author: {
      name: "Salma",
      avatarLabel: "SL",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ilmu Pendidikan",
      program: "Pendidikan Ekonomi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-15T13:22:00+07:00",
    content:
      "Ekonomi Mikro baru terasa nyambung setelah bikin contoh dari harga kos, kantin, dan transport. Konsep elastisitas jadi lebih gampang.",
    tags: ["Ekonomi Mikro", "Contoh Kasus"],
    topic: "Mata Kuliah",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ilmu Pendidikan",
    commentsCount: 10,
    helpfulCount: 28,
    savedCount: 8
  },
  {
    id: "thread-krs-jam-kosong",
    author: {
      name: "Fira",
      avatarLabel: "FI",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Matematika dan IPA",
      program: "Matematika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-14T18:00:00+07:00",
    content:
      "Strategi KRS: mending jadwal padat 3 hari atau nyebar tapi banyak jam kosong? Aku commuting, jadi lagi hitung energi juga.",
    tags: ["KRS", "Jadwal", "Commuting"],
    topic: "KRS",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Matematika dan IPA",
    commentsCount: 24,
    helpfulCount: 46,
    savedCount: 15
  },
  {
    id: "thread-feedback-presentasi",
    author: {
      name: "Dewi",
      avatarLabel: "DE",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Psikologi",
      program: "Psikologi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-13T08:16:00+07:00",
    content:
      "Kalau presentasi kelompok, rekam rehearsal sekali. Bukan buat perfeksionis, tapi biar tahu transisi antar anggota sudah mulus atau belum.",
    tags: ["Presentasi", "Tugas Kelompok"],
    topic: "Umum",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Psikologi",
    commentsCount: 4,
    helpfulCount: 21,
    savedCount: 5
  },
  {
    id: "thread-magang-vs-skripsi",
    author: {
      name: "Raka",
      avatarLabel: "RA",
      status: "Alumni",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-12T20:55:00+07:00",
    content:
      "Kalau magang beririsan dengan skripsi, dokumentasikan pekerjaan teknis dari awal. Nanti lebih mudah memilah mana yang bisa jadi kontribusi akademik.",
    tags: ["Magang", "Skripsi", "Teknik"],
    topic: "Skripsi",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    commentsCount: 17,
    helpfulCount: 61,
    savedCount: 26
  },
  {
    id: "thread-uas-open-book",
    author: {
      name: "Tania",
      avatarLabel: "TA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Akuntansi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-11T17:20:00+07:00",
    content:
      "UAS open book bukan berarti santai. Buat indeks materi sendiri, terutama untuk rumus dan studi kasus yang mirip-mirip.",
    tags: ["UAS", "Belajar", "Akuntansi"],
    topic: "UTS/UAS",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    commentsCount: 14,
    helpfulCount: 50,
    savedCount: 17
  }
];

export const comments: Comment[] = [
  {
    id: "comment-1",
    postId: "thread-krs-keuangan-lanjutan",
    author: {
      name: "Rani",
      avatarLabel: "RN",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-25T08:10:00+07:00",
    content:
      "Aku ambil semester lalu. Workload sedang-berat, tapi kalau catatan rasio keuangan rapi dari awal masih sangat manageable.",
    helpfulCount: 18,
    replies: [
      {
        id: "reply-1",
        postId: "thread-krs-keuangan-lanjutan",
        author: {
          name: "Nadya",
          avatarLabel: "NA",
          status: "Mahasiswa Aktif",
          faculty: "Fakultas Ekonomi dan Bisnis",
          program: "Manajemen",
          verified: true,
          ...umIdentity
        },
        createdAt: "2026-05-25T08:24:00+07:00",
        content: "Noted, berarti harus siap spreadsheet dari minggu pertama. Makasih!",
        helpfulCount: 4
      }
    ]
  },
  {
    id: "comment-2",
    postId: "thread-krs-keuangan-lanjutan",
    author: {
      name: "Hana",
      avatarLabel: "HA",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Akuntansi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-25T09:30:00+07:00",
    content:
      "Kalau bareng Metopen, usahakan kelompoknya solid. Dua-duanya butuh diskusi rutin, bukan tugas yang bisa dikebut sehari.",
    helpfulCount: 21
  },
  {
    id: "comment-3",
    postId: "thread-tugas-berat-vs-santai",
    author: {
      name: "Adit",
      avatarLabel: "AD",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-24T16:00:00+07:00",
    content:
      "Aku cenderung pilih tugas berat kalau feedback-nya jelas. Rasanya lebih aman untuk belajar dan menilai progres sendiri.",
    helpfulCount: 16
  },
  {
    id: "comment-4",
    postId: "thread-skripsi-pasar-modal",
    author: {
      name: "Naya",
      avatarLabel: "NY",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Ekonomi dan Bisnis",
      program: "Manajemen",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-22T21:00:00+07:00",
    content:
      "Setuju. Aku baru sadar annual report tiap emiten formatnya beda-beda, jadi cleaning variabel perlu waktu khusus.",
    helpfulCount: 12
  },
  {
    id: "comment-5",
    postId: "thread-rubrik-penilaian",
    author: {
      name: "Miko",
      avatarLabel: "MK",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Teknik",
      program: "Teknik Informatika",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-18T07:10:00+07:00",
    content:
      "Biasanya aku tanya: 'Pak/Bu, apakah ada aspek utama yang perlu kami prioritaskan agar hasil tugas sesuai capaian pembelajaran?'",
    helpfulCount: 30
  },
  {
    id: "comment-6",
    postId: "thread-jadwal-uts",
    author: {
      name: "Bella",
      avatarLabel: "BE",
      status: "Mahasiswa Aktif",
      faculty: "Fakultas Psikologi",
      program: "Psikologi",
      verified: true,
      ...umIdentity
    },
    createdAt: "2026-05-23T13:30:00+07:00",
    content: "Psikologi Pendidikan di kelasku Selasa pagi, Metopen Kamis siang. Semoga tidak ada susulan mendadak.",
    helpfulCount: 9
  }
];

export const lecturers: Lecturer[] = [
  {
    id: "dr-arif-pratama",
    name: "Dr. Arif Pratama, M.M.",
    title: "Lektor Kepala",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    program: "Manajemen",
    expertise: ["Manajemen Keuangan", "Pasar Modal", "Corporate Finance"],
    courses: ["Manajemen Keuangan", "Manajemen Strategik", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: true,
    education: ["S3 Ilmu Manajemen, universitas fiktif", "S2 Manajemen, universitas fiktif"],
    publications: [
      "Model literasi keuangan mahasiswa pada keputusan investasi awal",
      "Analisis risiko portofolio pada emiten sektor konsumer"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-arif",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-arif"
  },
  {
    id: "dr-ratna-wulandari",
    name: "Dr. Ratna Wulandari, S.E., M.Si.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    program: "Akuntansi",
    expertise: ["Akuntansi Manajemen", "Audit Internal", "Sistem Pengendalian"],
    courses: ["Akuntansi Manajemen", "Statistika Bisnis", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: false,
    education: ["S3 Akuntansi, universitas fiktif", "S2 Akuntansi, universitas fiktif"],
    publications: [
      "Penguatan akuntabilitas biaya pada unit usaha mahasiswa",
      "Rubrik penilaian proyek akuntansi berbasis kasus"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-ratna",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-ratna"
  },
  {
    id: "dr-bima-santoso",
    name: "Dr. Bima Santoso, M.Pd.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ilmu Pendidikan",
    program: "Pendidikan Ekonomi",
    expertise: ["Ekonomi Mikro", "Model Pembelajaran", "Asesmen Pendidikan"],
    courses: ["Ekonomi Mikro", "Psikologi Pendidikan", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: true,
    education: ["S3 Pendidikan Ekonomi, universitas fiktif", "S2 Pendidikan, universitas fiktif"],
    publications: [
      "Pembelajaran ekonomi kontekstual pada kelas besar",
      "Asesmen formatif untuk penguatan literasi ekonomi"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-bima",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-bima"
  },
  {
    id: "dr-lestari-ayuningtyas",
    name: "Dr. Lestari Ayuningtyas, M.A.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Sastra",
    program: "Pendidikan Bahasa Inggris",
    expertise: ["Academic Writing", "Applied Linguistics", "Feedback Literacy"],
    courses: ["Bahasa Inggris Akademik", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: false,
    education: ["S3 Linguistik Terapan, universitas fiktif", "S2 Kajian Bahasa, universitas fiktif"],
    publications: [
      "Peer feedback pada kelas penulisan akademik",
      "Strategi membaca jurnal untuk mahasiswa tingkat awal"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-lestari",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-lestari"
  },
  {
    id: "dr-dimas-mahendra",
    name: "Dr. Dimas Mahendra, M.Kom.",
    title: "Asisten Ahli",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    program: "Teknik Informatika",
    expertise: ["Sistem Informasi", "Human Computer Interaction", "Data Analytics"],
    courses: ["Sistem Informasi Manajemen", "Statistika Bisnis"],
    verifiedData: true,
    claimed: true,
    education: ["S3 Informatika, universitas fiktif", "S2 Ilmu Komputer, universitas fiktif"],
    publications: [
      "Evaluasi pengalaman pengguna pada sistem akademik",
      "Dashboard pembelajaran berbasis indikator partisipasi"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-dimas",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-dimas"
  },
  {
    id: "dr-nabila-safitri",
    name: "Dr. Nabila Safitri, M.Psi.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Psikologi",
    program: "Psikologi",
    expertise: ["Psikologi Pendidikan", "Motivasi Belajar", "Konseling Akademik"],
    courses: ["Psikologi Pendidikan", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: false,
    education: ["S3 Psikologi Pendidikan, universitas fiktif", "S2 Psikologi, universitas fiktif"],
    publications: [
      "Regulasi diri mahasiswa pada masa transisi akademik",
      "Intervensi feedback untuk meningkatkan motivasi belajar"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-nabila",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-nabila"
  },
  {
    id: "dr-eko-firmansyah",
    name: "Dr. Eko Firmansyah, M.Si.",
    title: "Lektor Kepala",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Matematika dan IPA",
    program: "Matematika",
    expertise: ["Statistika", "Riset Operasi", "Model Kuantitatif"],
    courses: ["Statistika Bisnis", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: true,
    education: ["S3 Statistika, universitas fiktif", "S2 Matematika, universitas fiktif"],
    publications: [
      "Model prediksi performa akademik berbasis data semester",
      "Pendekatan visual untuk pembelajaran statistika dasar"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-eko",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-eko"
  },
  {
    id: "dr-sinta-maharani",
    name: "Dr. Sinta Maharani, M.M.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Ekonomi dan Bisnis",
    program: "Manajemen",
    expertise: ["Perilaku Organisasi", "Leadership", "Manajemen Strategik"],
    courses: ["Perilaku Organisasi", "Manajemen Strategik"],
    verifiedData: true,
    claimed: false,
    education: ["S3 Manajemen, universitas fiktif", "S2 Manajemen, universitas fiktif"],
    publications: [
      "Dinamika kerja tim pada proyek bisnis mahasiswa",
      "Kepemimpinan partisipatif dalam organisasi kampus"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-sinta",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-sinta"
  },
  {
    id: "dr-fajar-nugroho",
    name: "Dr. Fajar Nugroho, M.T.",
    title: "Lektor",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Teknik",
    program: "Teknik Informatika",
    expertise: ["Software Engineering", "Manajemen Proyek TI", "Sistem Informasi"],
    courses: ["Sistem Informasi Manajemen", "Metodologi Penelitian"],
    verifiedData: true,
    claimed: true,
    education: ["S3 Rekayasa Perangkat Lunak, universitas fiktif", "S2 Teknologi Informasi, universitas fiktif"],
    publications: [
      "Rubrik proyek perangkat lunak untuk kelas kolaboratif",
      "Evaluasi sprint belajar pada praktikum sistem informasi"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-fajar",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-fajar"
  },
  {
    id: "dr-maya-kirana",
    name: "Dr. Maya Kirana, Ph.D.",
    title: "Lektor Kepala",
    campus: "Universitas Negeri Malang",
    faculty: "Fakultas Matematika dan IPA",
    program: "Matematika",
    expertise: ["Matematika Terapan", "Data Modeling", "Computational Thinking"],
    courses: ["Statistika Bisnis", "Ekonomi Mikro"],
    verifiedData: true,
    claimed: false,
    education: ["Ph.D. Applied Mathematics, universitas fiktif", "S2 Matematika, universitas fiktif"],
    publications: [
      "Model komputasional sederhana untuk pembelajaran matematika terapan",
      "Penguatan penalaran numerik melalui studi kasus ekonomi"
    ],
    scholarUrl: "https://scholar.google.com/citations?user=dummy-maya",
    sintaUrl: "https://sinta.kemdikbud.go.id/authors/profile/dummy-maya"
  }
];

export const lecturerReviews: LecturerReview[] = [
  {
    id: "review-arif-1",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Materi konsep time value of money dijelaskan runtut dan diberi contoh dari laporan keuangan. Tugasnya cukup padat, tetapi feedback pada spreadsheet membantu memahami kesalahan perhitungan.",
    helpfulCount: 24,
    status: "verified",
    createdAt: "2026-05-10T09:00:00+07:00"
  },
  {
    id: "review-arif-2",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Kelasnya menuntut persiapan sebelum pertemuan. Rubrik tugas akhir dibagikan jelas, meski beberapa feedback baru keluar mendekati UAS.",
    helpfulCount: 19,
    status: "verified",
    createdAt: "2026-05-08T10:00:00+07:00"
  },
  {
    id: "review-arif-3",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Strategik",
    semesterTaken: "Ganjil 2023",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Diskusi kasus perusahaan membuat materi strategik lebih hidup. Penilaian presentasi transparan karena aspek analisis, data, dan argumentasi dijelaskan sebelum tugas.",
    helpfulCount: 16,
    status: "verified",
    createdAt: "2026-04-30T14:10:00+07:00"
  },
  {
    id: "review-arif-4",
    lecturerId: "dr-arif-pratama",
    course: "Metodologi Penelitian",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 3, responsiveness: 3, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 4 },
    text: "Beban revisi proposal terasa berat, terutama untuk mahasiswa yang baru belajar variabel penelitian. Sisi baiknya, komentar beliau cukup spesifik sehingga arah revisi tidak mengambang.",
    helpfulCount: 22,
    status: "verified",
    createdAt: "2026-04-28T18:00:00+07:00"
  },
  {
    id: "review-arif-5",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 5, learningValue: 5, wouldTakeAgain: 5 },
    text: "Sangat kuat untuk konsep dan contoh numerik. Kuis mingguan membuat ritme belajar stabil, walaupun perlu disiplin karena materi bergerak cepat.",
    helpfulCount: 27,
    status: "verified",
    createdAt: "2026-04-25T13:22:00+07:00"
  },
  {
    id: "review-arif-6",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Genap 2023",
    academicYear: "2022/2023",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Kuliah cukup terstruktur. Saya terbantu dengan contoh soal bertahap dari mudah ke kompleks, terutama bagian analisis rasio.",
    helpfulCount: 15,
    status: "verified",
    createdAt: "2026-04-20T09:45:00+07:00"
  },
  {
    id: "review-arif-7",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Strategik",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 3, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Studi kasus aktual membuat kelas tidak monoton. Respons di luar kelas kadang tidak langsung, tetapi saat tatap muka pertanyaan dijawab detail.",
    helpfulCount: 13,
    status: "verified",
    createdAt: "2026-04-18T11:00:00+07:00"
  },
  {
    id: "review-arif-8",
    lecturerId: "dr-arif-pratama",
    course: "Metodologi Penelitian",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 3, responsiveness: 3, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 3 },
    text: "Materi sampling dan instrumen dijelaskan cukup jelas, tetapi tenggat revisi terasa berdekatan. Akan lebih nyaman jika timeline final dibagikan lebih awal.",
    helpfulCount: 17,
    status: "verified",
    createdAt: "2026-04-14T15:35:00+07:00"
  },
  {
    id: "review-arif-9",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 5, responsiveness: 4, workload: 3, gradingTransparency: 5, learningValue: 5, wouldTakeAgain: 5 },
    text: "Penilaian terasa fair karena komponen kuis, tugas, dan ujian dibahas terbuka. Beban tugas tinggi, tetapi relevan dengan capaian pembelajaran.",
    helpfulCount: 31,
    status: "verified",
    createdAt: "2026-04-12T12:00:00+07:00"
  },
  {
    id: "review-arif-10",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Strategik",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Cocok untuk yang suka diskusi dan membaca kasus sebelum kelas. Feedback presentasi diberikan langsung sehingga kelompok tahu area perbaikan.",
    helpfulCount: 18,
    status: "verified",
    createdAt: "2026-04-08T08:20:00+07:00"
  },
  {
    id: "review-arif-11",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2023",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Materi tidak selalu mudah, tapi alurnya jelas. Latihan soal tambahan sangat membantu sebelum UTS.",
    helpfulCount: 11,
    status: "verified",
    createdAt: "2026-04-05T20:10:00+07:00"
  },
  {
    id: "review-arif-12",
    lecturerId: "dr-arif-pratama",
    course: "Metodologi Penelitian",
    semesterTaken: "Genap 2023",
    academicYear: "2022/2023",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 3, responsiveness: 4, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 3 },
    text: "Kelas ini menuntut banyak revisi, tapi komentar pada variabel dan metode cukup membantu. Saran saya jangan menunda konsultasi.",
    helpfulCount: 14,
    status: "verified",
    createdAt: "2026-04-02T17:10:00+07:00"
  },
  {
    id: "review-arif-13",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 5, learningValue: 5, wouldTakeAgain: 5 },
    text: "Saya paling terbantu dengan pembahasan kesalahan umum di tugas. Rasanya dosen ingin mahasiswa paham proses, bukan sekadar hasil akhir.",
    helpfulCount: 26,
    status: "verified",
    createdAt: "2026-03-30T10:05:00+07:00"
  },
  {
    id: "review-arif-14",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Strategik",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 5, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Ekspektasi tugas kelompok jelas. Ada peer assessment sehingga kontribusi anggota lebih diperhatikan.",
    helpfulCount: 20,
    status: "verified",
    createdAt: "2026-03-27T13:30:00+07:00"
  },
  {
    id: "review-arif-15",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Kelasnya serius dan tidak banyak basa-basi. Kalau belum baca materi, mudah tertinggal, tetapi rekapan konsep di akhir pertemuan membantu.",
    helpfulCount: 12,
    status: "verified",
    createdAt: "2026-03-22T09:00:00+07:00"
  },
  {
    id: "review-arif-16",
    lecturerId: "dr-arif-pratama",
    course: "Metodologi Penelitian",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 4 },
    text: "Beban tugas riset memang intens, tetapi checkpoint mingguan membuat progres terpantau. Review proposal terasa cukup objektif.",
    helpfulCount: 23,
    status: "verified",
    createdAt: "2026-03-18T16:45:00+07:00"
  },
  {
    id: "review-arif-17",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2023",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Pembahasan investasi dan risiko dibuat dekat dengan kasus mahasiswa. Nilai akhir sesuai komponen yang diumumkan sejak awal.",
    helpfulCount: 28,
    status: "verified",
    createdAt: "2026-03-15T12:25:00+07:00"
  },
  {
    id: "review-arif-18",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Strategik",
    semesterTaken: "Genap 2023",
    academicYear: "2022/2023",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 4, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Diskusi kelas cukup aktif. Ada tugas analisis kompetitor yang memakan waktu, tapi pembagiannya masuk akal untuk satu semester.",
    helpfulCount: 10,
    status: "verified",
    createdAt: "2026-03-11T14:05:00+07:00"
  },
  {
    id: "review-arif-19",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 5, responsiveness: 4, workload: 3, gradingTransparency: 5, learningValue: 5, wouldTakeAgain: 5 },
    text: "Dosen konsisten dengan rubrik dan memberi contoh jawaban yang baik setelah tugas dinilai. Ini membuat standar penilaian terasa jelas.",
    helpfulCount: 33,
    status: "verified",
    createdAt: "2026-03-08T10:50:00+07:00"
  },
  {
    id: "review-arif-20",
    lecturerId: "dr-arif-pratama",
    course: "Metodologi Penelitian",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 3, responsiveness: 4, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 3 },
    text: "Review metodologi cukup detail. Tantangannya ada pada tempo revisi, jadi mahasiswa perlu aktif mencatat semua komentar.",
    helpfulCount: 15,
    status: "verified",
    createdAt: "2026-03-05T09:15:00+07:00"
  },
  {
    id: "review-arif-21",
    lecturerId: "dr-arif-pratama",
    course: "Manajemen Keuangan",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 5, learningValue: 5, wouldTakeAgain: 5 },
    text: "Saya merekomendasikan kelas ini untuk yang ingin benar-benar paham analisis keuangan. Kuncinya jangan melewatkan latihan mingguan.",
    helpfulCount: 29,
    status: "verified",
    createdAt: "2026-03-01T11:40:00+07:00"
  },
  {
    id: "review-ratna-1",
    lecturerId: "dr-ratna-wulandari",
    course: "Akuntansi Manajemen",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Penjelasan varians biaya cukup jelas dan latihan soal banyak. Beban tugas terasa rutin, tetapi membantu persiapan kuis.",
    helpfulCount: 12,
    status: "verified",
    createdAt: "2026-04-23T12:00:00+07:00"
  },
  {
    id: "review-ratna-2",
    lecturerId: "dr-ratna-wulandari",
    course: "Statistika Bisnis",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 3, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 3 },
    text: "Materi statistik perlu belajar mandiri tambahan. Rubrik proyek cukup jelas, terutama bagian interpretasi output.",
    helpfulCount: 9,
    status: "verified",
    createdAt: "2026-04-17T08:00:00+07:00"
  },
  {
    id: "review-bima-1",
    lecturerId: "dr-bima-santoso",
    course: "Ekonomi Mikro",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 5, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Dosen sering memakai contoh keseharian sehingga konsep elastisitas dan biaya peluang lebih mudah dipahami.",
    helpfulCount: 15,
    status: "verified",
    createdAt: "2026-04-12T15:20:00+07:00"
  },
  {
    id: "review-bima-2",
    lecturerId: "dr-bima-santoso",
    course: "Psikologi Pendidikan",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: false,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 4, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 4 },
    text: "Kelasnya interaktif dan banyak refleksi pembelajaran. Karena nilai belum keluar, saya hanya menilai proses kuliahnya sejauh ini.",
    helpfulCount: 6,
    status: "moderation",
    createdAt: "2026-05-18T13:00:00+07:00"
  },
  {
    id: "review-lestari-1",
    lecturerId: "dr-lestari-ayuningtyas",
    course: "Bahasa Inggris Akademik",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 4, responsiveness: 5, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Feedback writing sangat membantu karena spesifik pada argumen, struktur paragraf, dan penggunaan sumber. Tugas drafting bertahap terasa adil.",
    helpfulCount: 18,
    status: "verified",
    createdAt: "2026-04-10T09:30:00+07:00"
  },
  {
    id: "review-dimas-1",
    lecturerId: "dr-dimas-mahendra",
    course: "Sistem Informasi Manajemen",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Praktikum berbasis studi kasus membuat materi mudah diterapkan. Penilaian proyek dijelaskan melalui checklist yang cukup jelas.",
    helpfulCount: 11,
    status: "verified",
    createdAt: "2026-03-30T19:00:00+07:00"
  },
  {
    id: "review-nabila-1",
    lecturerId: "dr-nabila-safitri",
    course: "Psikologi Pendidikan",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 5, fairness: 5, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 5 },
    text: "Pembahasan teori motivasi selalu dikaitkan dengan situasi kelas nyata. Tugas observasi cukup aman karena etika penelitian dijelaskan di awal.",
    helpfulCount: 20,
    status: "verified",
    createdAt: "2026-04-02T13:00:00+07:00"
  },
  {
    id: "review-eko-1",
    lecturerId: "dr-eko-firmansyah",
    course: "Statistika Bisnis",
    semesterTaken: "Ganjil 2025",
    academicYear: "2025/2026",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Dosen kuat di konsep statistik, tetapi mahasiswa perlu aktif bertanya. Latihan interpretasi output sangat berguna untuk tugas akhir.",
    helpfulCount: 13,
    status: "verified",
    createdAt: "2026-04-07T10:10:00+07:00"
  },
  {
    id: "review-sinta-1",
    lecturerId: "dr-sinta-maharani",
    course: "Perilaku Organisasi",
    semesterTaken: "Genap 2024",
    academicYear: "2023/2024",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 4, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Diskusi kelompoknya hidup dan topiknya dekat dengan pengalaman organisasi mahasiswa. Beban presentasi masih wajar.",
    helpfulCount: 14,
    status: "verified",
    createdAt: "2026-04-16T11:45:00+07:00"
  },
  {
    id: "review-fajar-1",
    lecturerId: "dr-fajar-nugroho",
    course: "Sistem Informasi Manajemen",
    semesterTaken: "Ganjil 2024",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 3, responsiveness: 4, workload: 2, gradingTransparency: 3, learningValue: 4, wouldTakeAgain: 3 },
    text: "Proyeknya menantang dan cocok untuk portofolio, tetapi timeline sprint terasa rapat. Akan lebih baik jika bobot penilaian tiap milestone dibuat lebih rinci.",
    helpfulCount: 10,
    status: "verified",
    createdAt: "2026-04-11T17:00:00+07:00"
  },
  {
    id: "review-maya-1",
    lecturerId: "dr-maya-kirana",
    course: "Statistika Bisnis",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 3, workload: 3, gradingTransparency: 4, learningValue: 4, wouldTakeAgain: 4 },
    text: "Materi numerik cukup intens, tetapi contoh visual membantu. Saya menyarankan membuat catatan rumus dan interpretasi secara terpisah.",
    helpfulCount: 8,
    status: "verified",
    createdAt: "2026-04-09T08:40:00+07:00"
  },
  {
    id: "review-ratna-3",
    lecturerId: "dr-ratna-wulandari",
    course: "Akuntansi Manajemen",
    semesterTaken: "Genap 2025",
    academicYear: "2024/2025",
    gradeReleased: true,
    ratings: { clarity: 4, fairness: 4, responsiveness: 4, workload: 3, gradingTransparency: 4, learningValue: 5, wouldTakeAgain: 4 },
    text: "Feedback tugas kelompok cukup detail terutama bagian logika biaya. Kelas ini cocok untuk yang mau memahami proses, bukan sekadar menghitung.",
    helpfulCount: 17,
    status: "verified",
    createdAt: "2026-03-25T12:40:00+07:00"
  }
];

export const moderationItems: ModerationItem[] = [
  {
    id: "mod-1",
    type: "review",
    authorLabel: "Anonymous Student",
    content:
      "Review menyebut komunikasi kelas sulit diikuti tetapi belum memberi contoh pengalaman akademik yang spesifik.",
    label: "Too vague",
    riskScore: 42,
    status: "pending"
  },
  {
    id: "mod-2",
    type: "post",
    authorLabel: "Mahasiswa Aktif - FEB",
    content:
      "Post bertanya tentang dosen dan kelas tertentu, tetapi ada frasa yang perlu dinetralkan agar tidak menyerang personal.",
    label: "Possible personal attack",
    riskScore: 76,
    status: "pending"
  },
  {
    id: "mod-3",
    type: "review",
    authorLabel: "Anonymous Student",
    content:
      "Struktur kalimat sangat mirip dengan tiga review lain pada rentang waktu yang sama, perlu cek pola duplikasi.",
    label: "Duplicate pattern",
    riskScore: 64,
    status: "pending"
  },
  {
    id: "mod-4",
    type: "review",
    authorLabel: "Anonymous Student",
    content:
      "Review fokus pada rubrik, feedback, dan workload. Identitas reviewer tidak ditampilkan publik, tetapi eligible untuk kelas terkait.",
    label: "Verified",
    riskScore: 12,
    status: "approved"
  }
];

export const userProfile: UserProfile = {
  displayName: "Anan",
  status: "Mahasiswa Aktif",
  campus: "Universitas Negeri Malang",
  faculty: "Fakultas Ekonomi dan Bisnis",
  program: "Manajemen",
  badges: ["Verified Student", "Helpful Contributor", "Early Member"],
  stats: {
    posts: 12,
    comments: 8,
    lecturerReviews: 4,
    helpfulReceived: 36
  },
  savedLecturerIds: ["dr-arif-pratama", "dr-lestari-ayuningtyas", "dr-nabila-safitri"],
  savedThreadIds: ["thread-krs-keuangan-lanjutan", "thread-skripsi-pasar-modal"],
  recentActivity: [
    {
      id: "activity-1",
      type: "post",
      title: "Membagikan tips KRS untuk semester padat",
      timestamp: "2026-05-24T14:00:00+07:00"
    },
    {
      id: "activity-2",
      type: "review",
      title: "Mengirim review dosen untuk proses moderasi",
      timestamp: "2026-05-21T18:30:00+07:00"
    },
    {
      id: "activity-3",
      type: "save",
      title: "Menyimpan thread skripsi pasar modal",
      timestamp: "2026-05-20T09:10:00+07:00"
    }
  ]
};
