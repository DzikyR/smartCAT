/**
 * Kisi-kisi SKD CPNS 2026 — satu sumber untuk form AI Generator, system prompt AI,
 * dan seeder. Modul murni (aman di klien). Lihat juga CLAUDE.md § Kisi-Kisi.
 */
import type { SubtesCode } from "@/lib/exam/skd"

export type Materi = { key: string; label: string; detail: string }

export const KISI_KISI: Record<SubtesCode, { name: string; materi: Materi[] }> = {
  TWK: {
    name: "Tes Wawasan Kebangsaan",
    materi: [
      { key: "nasionalisme", label: "Nasionalisme", detail: "cinta tanah air yang terbuka (bukan chauvinisme), Sumpah Pemuda, bahasa persatuan, UU 24/2009" },
      { key: "integritas", label: "Integritas", detail: "gratifikasi (lapor KPK ≤ 30 hari kerja), konflik kepentingan, kejujuran tanpa pengawasan, nilai ASN BerAKHLAK" },
      { key: "bela-negara", label: "Bela Negara", detail: "Pasal 27 ayat (3) & Pasal 30 ayat (1) UUD 1945, nilai dasar bela negara UU 23/2019, bela negara nonfisik/siber, Komponen Cadangan sukarela" },
      { key: "pancasila", label: "Pancasila", detail: "sejarah perumusan (Piagam Jakarta → 18 Agustus 1945), ideologi terbuka (nilai dasar–instrumental–praksis), penerapan sila dalam kasus" },
      { key: "uud-1945", label: "UUD 1945", detail: "pasal-pasal amandemen: kewenangan lembaga (MK, MA, MPR, DPR, DPD), Pasal 7B, 24C, 28J, 37; HAM & pembatasannya" },
      { key: "nkri", label: "NKRI", detail: "Wawasan Nusantara, Deklarasi Djuanda 1957 & UNCLOS 1982, otonomi daerah & urusan absolut pusat (UU 23/2014)" },
      { key: "bhinneka", label: "Bhinneka Tunggal Ika", detail: "Kitab Sutasoma (Mpu Tantular), toleransi, persatuan tanpa penyeragaman, studi kasus kerukunan" },
      { key: "bahasa-bacaan", label: "Bahasa Indonesia — Penalaran Bacaan", detail: "simpulan, gagasan utama, asumsi tersirat, penguat/pelemah argumen dari teks bacaan baru" },
      { key: "bahasa-efektif", label: "Bahasa Indonesia — Kalimat Efektif", detail: "subjek hilang karena preposisi, pleonasme, kerancuan, 'di mana/yang mana', kepaduan" },
      { key: "bahasa-eyd", label: "Bahasa Indonesia — EYD V", detail: "Ejaan Bahasa Indonesia yang Disempurnakan Edisi V: kata depan vs prefiks, bentuk terikat (antar-, non-), partikel pun, huruf kapital, tanda baca, unsur serapan" },
    ],
  },
  TIU: {
    name: "Tes Intelegensia Umum",
    materi: [
      { key: "silogisme", label: "Verbal — Silogisme", detail: "silogisme kategoris & hipotetis, modus ponens/tollens, kuantor semua/sebagian/tidak ada" },
      { key: "induktif", label: "Verbal — Penalaran Induktif", detail: "generalisasi dari data/pengamatan, penguat & pelemah simpulan, sebab-akibat; DILARANG analogi kata model lama (A : B = C : …)" },
      { key: "analitis", label: "Verbal — Penalaran Analitis", detail: "penyusunan jadwal/posisi/urutan dengan syarat, siapa berbohong, pemilihan tim bersyarat" },
      { key: "berhitung", label: "Numerik — Berhitung Cepat", detail: "pecahan, desimal, persen, akar, pangkat, trik aljabar (a−b)(a+b)" },
      { key: "deret", label: "Numerik — Deret Angka", detail: "deret bertingkat, berselang-seling, kuadrat/kubik, Fibonacci, kombinasi operasi" },
      { key: "perbandingan", label: "Numerik — Perbandingan Kuantitatif", detail: "membandingkan 2 atau 3 variabel/data (P, Q, R); termasuk kasus 'tidak dapat ditentukan'" },
      { key: "soal-cerita", label: "Numerik — Soal Cerita", detail: "kecepatan kerja, diskon bertingkat, rata-rata gabungan, untung-rugi, campuran, jarak-waktu" },
      { key: "analogi-gambar", label: "Figural — Analogi Gambar", detail: "relasi rotasi/pencerminan/warna/posisi bangun; gambar wajib SVG inline" },
      { key: "serial-gambar", label: "Figural — Ketidaksamaan/Serial Gambar", detail: "pola berurutan (rotasi, perpindahan, jumlah) dan mencari gambar yang berbeda; gambar wajib SVG" },
      { key: "matriks", label: "Figural — Penalaran Matriks 3×3", detail: "matriks 3×3 dengan aturan baris/kolom (jumlah, rotasi, XOR garis, Latin square); sel kesembilan '?'; SVG wajib" },
    ],
  },
  TKP: {
    name: "Tes Karakteristik Pribadi",
    materi: [
      { key: "pelayanan-publik", label: "Pelayanan Publik", detail: "kelompok rentan, keluhan warga, standar pelayanan, menolak pungli/gratifikasi" },
      { key: "jejaring-kerja", label: "Jejaring Kerja", detail: "koordinasi lintas instansi, kerja tim, membangun relasi dengan pemangku kepentingan" },
      { key: "sosial-budaya", label: "Sosial Budaya", detail: "adaptasi budaya, toleransi, inklusivitas, kearifan lokal" },
      { key: "profesionalisme", label: "Profesionalisme", detail: "tanggung jawab atas kesalahan, prioritas tugas, menolak perintah yang menyimpang, pengembangan diri" },
      { key: "anti-radikalisme", label: "Anti Radikalisme", detail: "deteksi dini paham radikal, persuasi, pelaporan sesuai prosedur, literasi informasi" },
      { key: "adaptasi-tik", label: "Adaptasi terhadap Perkembangan TIK", detail: "pemanfaatan AI generatif secara aman (verifikasi keluaran, data pribadi), keamanan siber (phishing, kata sandi), transformasi digital birokrasi (SPBE)" },
    ],
  },
}

export const findMateri = (subtes: SubtesCode, key: string) => KISI_KISI[subtes].materi.find((m) => m.key === key) ?? null
