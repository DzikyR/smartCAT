import { BLACK, WHITE, panel, strip, QUESTION, rot, polyPoints, hexPoints, dots, matrix, mPanel } from "../svg"
import type { SeedPG } from "../types"

/**
 * Paket 2 — 35 soal HOTS Tes Intelegensia Umum (TIU), kisi-kisi SKD CPNS 2026:
 *  Verbal  (12): Silogisme 4 · Penalaran Induktif 4 (pengganti analogi kata) · Penalaran Analitis 4
 *  Numerik (14): Berhitung cepat 3 · Deret 4 · Perbandingan Kuantitatif 4 (2 & 3 data) · Soal cerita 3
 *  Figural  (9): Analogi gambar 3 · Ketidaksamaan/serial 3 · Penalaran Matriks 3×3 3
 * Skenario dan pola berbeda dari Paket 1; kunci tersebar 7 per huruf A–E.
 */

// ---------------------------------------------------------------------------
// Pembangun SVG khusus paket ini
// ---------------------------------------------------------------------------

/** Bangun segi-n (panel 80×80) berisi k titik. */
const polyDots = (n: number, k: number, fill = WHITE) => `<polygon points="${polyPoints(40, 42, 28, n)}" fill="${fill}"/>${dots(k, 46, 8)}`

/** Lingkaran dengan juring terarsir dari arah jam 12 searah jarum jam sebesar `deg` derajat. */
function sector(deg: number) {
  const a = (deg * Math.PI) / 180
  const x = (40 + 28 * Math.sin(a)).toFixed(1)
  const y = (40 - 28 * Math.cos(a)).toFixed(1)
  return `<circle cx="40" cy="40" r="28"/><path d="M40 40 L40 12 A28 28 0 ${deg > 180 ? 1 : 0} 1 ${x} ${y} Z" fill="currentColor"/>`
}

// Warna dibalik: bangun hitam dengan lubang (fill-rule evenodd) agar tetap terbaca di mode gelap.
const HEX_PTS = hexPoints(40, 40, 28)
const hexWithDot = `<polygon points="${HEX_PTS}"/><circle cx="40" cy="40" r="10" fill="currentColor"/>`
const hexWithHole = `<path d="M${HEX_PTS.split(" ").join(" L")} Z M30 40 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 Z" fill="currentColor" fill-rule="evenodd"/>`
const TRI = "M40 12 L68 64 L12 64 Z"
const triWithSquare = `<path d="${TRI}"/><rect x="32" y="40" width="16" height="16" fill="currentColor"/>`
const triWithSquareHole = `<path d="${TRI} M32 40 H48 V56 H32 Z" fill="currentColor" fill-rule="evenodd"/>`
const triWithCircleHole = `<path d="${TRI} M32 48 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z" fill="currentColor" fill-rule="evenodd"/>`
const squareWithTriHole = `<path d="M12 12 H68 V68 H12 Z M40 26 L54 54 H26 Z" fill="currentColor" fill-rule="evenodd"/>`
const triWithSquareOutline = `<path d="${TRI}"/><rect x="32" y="40" width="16" height="16"/>`

// Bangun di dalam bangun sejenis (soal ketidaksamaan)
const nested = (outer: string, inner: string) => outer + inner

// Panah kecil menunjuk sudut + titik sudut
const POINTER = `<path d="M40 22 L50 36 H44 V56 H36 V36 H30 Z" fill="currentColor"/>`
const CORNER_DOT: Record<"TL" | "TR" | "BR" | "BL", [number, number]> = { TL: [16, 16], TR: [64, 16], BR: [64, 64], BL: [16, 64] }
const aim = (corner: keyof typeof CORNER_DOT, deg: number) =>
  `<circle cx="${CORNER_DOT[corner][0]}" cy="${CORNER_DOT[corner][1]}" r="6" fill="currentColor" stroke="none"/>${rot(deg, POINTER)}`

// Sel matriks 70×70
const dots70 = (n: number) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${35 + (i - (n - 1) / 2) * 9}" cy="35" r="3" fill="currentColor" stroke="none"/>`).join("")
type Outer = "circle" | "square" | "hexagon"
const outer70 = (s: Outer) =>
  s === "circle" ? `<circle cx="35" cy="35" r="26"/>` : s === "square" ? `<rect x="10" y="10" width="50" height="50"/>` : `<polygon points="${hexPoints(35, 35, 27)}"/>`
const countCell = (s: Outer, n: number) => outer70(s) + dots70(n)

/** Kotak 2×2 dengan satu kuadran terarsir: 0 kiri atas, 1 kanan atas, 2 kanan bawah, 3 kiri bawah. */
const QUAD: [number, number][] = [
  [15, 15],
  [35, 15],
  [35, 35],
  [15, 35],
]
const quad = (...on: number[]) =>
  `<rect x="15" y="15" width="40" height="40"/><path d="M35 15 V55 M15 35 H55"/>` +
  on.map((q) => `<rect x="${QUAD[q][0]}" y="${QUAD[q][1]}" width="20" height="20" fill="currentColor"/>`).join("")

type Shape = "circle" | "square" | "triangle"
type Fill = "white" | "black" | "dot"
const latinCell = (s: Shape, f: Fill) => {
  const fill = f === "black" ? BLACK : WHITE
  const body =
    s === "circle"
      ? `<circle cx="35" cy="35" r="21" fill="${fill}"/>`
      : s === "square"
        ? `<rect x="15" y="15" width="40" height="40" fill="${fill}"/>`
        : `<polygon points="35,13 57,55 13,55" fill="${fill}"/>`
  return body + (f === "dot" ? `<circle cx="35" cy="40" r="4" fill="currentColor" stroke="none"/>` : "")
}

// ---------------------------------------------------------------------------
// Soal
// ---------------------------------------------------------------------------

const PK_OPTIONS: [string, string, string, string, string] = ["P > Q", "P < Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan", "P = 2Q"]

export const TIU_QUESTIONS: SeedPG[] = [
  // ======================================================= VERBAL — Silogisme
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Semua peserta pelatihan kepemimpinan adalah pejabat struktural.\nSebagian pejabat struktural berusia di atas 50 tahun.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Sebagian peserta pelatihan kepemimpinan berusia di atas 50 tahun",
      "Semua pejabat struktural adalah peserta pelatihan kepemimpinan",
      "Tidak ada peserta pelatihan kepemimpinan yang berusia di atas 50 tahun",
      "Sebagian pejabat struktural yang berusia di atas 50 tahun bukan peserta pelatihan kepemimpinan",
      "Tidak dapat ditarik simpulan yang pasti tentang usia peserta pelatihan kepemimpinan",
    ],
    key: "E",
    pembahasan:
      "Peserta pelatihan adalah himpunan bagian dari pejabat struktural, tetapi premis kedua hanya menyatakan sebagian pejabat struktural berusia di atas 50 tahun tanpa menjelaskan apakah sebagian itu termasuk peserta pelatihan. Bisa saja seluruh pejabat yang berusia di atas 50 tahun bukan peserta, atau sebaliknya. Karena itu, tidak ada simpulan pasti tentang usia peserta (opsi A, C, dan D belum tentu benar), dan opsi B membalik premis pertama.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Setiap pegawai yang menerima tunjangan kinerja penuh selalu hadir tepat waktu atau memiliki izin resmi.\nRudi menerima tunjangan kinerja penuh.\nRudi tidak memiliki izin resmi.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Rudi selalu hadir tepat waktu",
      "Rudi tidak selalu hadir tepat waktu",
      "Rudi seharusnya tidak menerima tunjangan kinerja penuh",
      "Rudi memiliki izin tidak resmi",
      "Tidak dapat ditarik simpulan",
    ],
    key: "A",
    pembahasan:
      "Dari premis 1 dan 2 (modus ponens): Rudi hadir tepat waktu ATAU memiliki izin resmi. Premis 3 meniadakan salah satu bagian disjungsi (Rudi tidak memiliki izin resmi), sehingga menurut silogisme disjungtif bagian lainnya pasti benar: Rudi selalu hadir tepat waktu.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt: "Pernyataan \"Jika sistem diperbarui, maka layanan dihentikan sementara\" setara (ekuivalen) dengan ...",
    options: [
      "Jika layanan dihentikan sementara, maka sistem diperbarui",
      "Jika sistem tidak diperbarui, maka layanan tidak dihentikan sementara",
      "Sistem diperbarui dan layanan tidak dihentikan sementara",
      "Sistem tidak diperbarui atau layanan dihentikan sementara",
      "Sistem diperbarui atau layanan tidak dihentikan sementara",
    ],
    key: "D",
    pembahasan:
      "Implikasi p → q setara dengan ~p ∨ q, dan juga setara dengan kontraposisinya ~q → ~p. Dengan p = sistem diperbarui dan q = layanan dihentikan sementara, bentuk ~p ∨ q adalah \"Sistem tidak diperbarui atau layanan dihentikan sementara\". Opsi A adalah konvers, opsi B invers (keduanya tidak setara), dan opsi C adalah negasi implikasi.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt: "Negasi dari pernyataan \"Semua pegawai mengikuti apel pagi dan mengisi presensi\" adalah ...",
    options: [
      "Semua pegawai tidak mengikuti apel pagi dan tidak mengisi presensi",
      "Ada pegawai yang tidak mengikuti apel pagi atau tidak mengisi presensi",
      "Ada pegawai yang tidak mengikuti apel pagi dan tidak mengisi presensi",
      "Semua pegawai tidak mengikuti apel pagi atau tidak mengisi presensi",
      "Tidak ada pegawai yang mengikuti apel pagi dan mengisi presensi",
    ],
    key: "B",
    pembahasan:
      "Negasi \"semua x memenuhi (p dan q)\" adalah \"ada x yang tidak memenuhi (p dan q)\". Menurut hukum De Morgan, ~(p ∧ q) ≡ ~p ∨ ~q. Jadi negasinya: \"Ada pegawai yang tidak mengikuti apel pagi atau tidak mengisi presensi.\" Opsi C terlalu sempit karena memakai \"dan\".",
  },
  // ======================================================= VERBAL — Penalaran Induktif
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Dinas perhubungan mewawancarai 50 pengunjung sebuah pusat perbelanjaan mewah pada Sabtu siang. Sebanyak 45 responden (90%) menyatakan lebih suka bepergian dengan mobil pribadi daripada transportasi umum.\n\nSimpulan yang paling dapat dipertanggungjawabkan adalah ...",
    options: [
      "90% warga kota lebih suka menggunakan mobil pribadi",
      "Transportasi umum di kota itu tidak diperlukan lagi",
      "Hasil survei belum dapat mewakili preferensi seluruh warga kota karena sampelnya kecil dan tidak representatif",
      "Warga kota tidak menyukai transportasi umum karena kualitasnya buruk",
      "Pemerintah sebaiknya membangun jalan tol baru",
    ],
    key: "C",
    pembahasan:
      "Generalisasi induktif hanya kuat bila sampel cukup besar dan representatif. Pengunjung pusat perbelanjaan mewah pada akhir pekan cenderung berasal dari kelompok berpenghasilan tinggi yang memiliki mobil, sehingga hasilnya bias. Opsi A dan B adalah generalisasi tergesa-gesa, opsi D menyimpulkan sebab yang tidak ditanyakan, dan opsi E adalah rekomendasi tanpa dasar.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Data kantor imigrasi empat tahun terakhir menunjukkan bahwa permohonan paspor selalu melonjak sekitar dua minggu sebelum musim libur sekolah, lalu turun kembali setelah libur dimulai. Pola itu konsisten setiap tahun.\n\nPrediksi yang paling masuk akal untuk tahun ini adalah ...",
    options: [
      "Permohonan paspor kemungkinan besar meningkat sekitar dua minggu sebelum libur sekolah tahun ini",
      "Permohonan paspor akan stabil sepanjang tahun",
      "Permohonan paspor pasti mencapai rekor tertinggi tahun ini",
      "Libur sekolah menjadi penyebab satu-satunya warga membuat paspor",
      "Kantor imigrasi tidak perlu menambah petugas pada musim libur",
    ],
    key: "A",
    pembahasan:
      "Pola yang konsisten selama empat tahun mendukung prediksi probabilistik bahwa lonjakan serupa akan terjadi lagi. Opsi C terlalu pasti, opsi D menyimpulkan sebab tunggal tanpa bukti, opsi B bertentangan dengan pola, dan opsi E justru bertolak belakang dengan implikasi data.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Tahun lalu, 20 pegawai mengikuti pelatihan analisis data dan seluruhnya lulus asesmen kompetensi digital. Kepala biro menyimpulkan bahwa pelatihan tersebut menjamin kelulusan asesmen, sehingga seluruh pegawai akan diikutkan.\n\nPernyataan yang paling MELEMAHKAN simpulan kepala biro adalah ...",
    options: [
      "Pelatihan diselenggarakan secara daring selama dua minggu",
      "Materi pelatihan disusun oleh konsultan berpengalaman",
      "Sebagian peserta pelatihan menyatakan puas terhadap materi",
      "Biaya pelatihan per peserta cukup tinggi",
      "Peserta pelatihan tahun lalu dipilih dari pegawai yang memang sudah terbiasa mengolah data",
    ],
    key: "E",
    pembahasan:
      "Bila peserta sudah terampil sejak awal, kelulusan mereka mungkin bukan karena pelatihan (bias seleksi). Akibatnya, hasil tersebut tidak dapat digeneralisasi ke seluruh pegawai yang kemampuannya beragam. Opsi lain tidak menyentuh hubungan antara pelatihan dan kelulusan.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Data lima kabupaten menunjukkan bahwa kabupaten dengan persentase posyandu aktif yang lebih tinggi cenderung memiliki angka stunting yang lebih rendah.\n\nSimpulan yang paling tepat berdasarkan data tersebut adalah ...",
    options: [
      "Posyandu aktif terbukti menjadi satu-satunya penyebab turunnya stunting",
      "Kabupaten dengan stunting rendah pasti memiliki posyandu aktif terbanyak",
      "Menambah posyandu otomatis menghapus stunting di kabupaten mana pun",
      "Terdapat kecenderungan hubungan antara keaktifan posyandu dan rendahnya stunting, tetapi data ini belum cukup untuk membuktikan hubungan sebab-akibat",
      "Data lima kabupaten tidak memberikan informasi apa pun",
    ],
    key: "D",
    pembahasan:
      "Data menunjukkan korelasi, bukan sebab-akibat. Faktor lain seperti tingkat ekonomi, sanitasi, dan pendidikan ibu dapat memengaruhi keduanya. Selain itu, lima kabupaten adalah sampel kecil. Opsi A, B, dan C menarik simpulan yang terlalu kuat, sedangkan opsi E mengabaikan informasi yang ada.",
  },
  // ======================================================= VERBAL — Penalaran Analitis
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Lima unit — Keuangan, Hukum, Perencanaan, Umum, dan TI — menempati lima ruang berjajar bernomor 1 sampai 5, satu unit per ruang.\n• Unit TI menempati ruang di salah satu ujung.\n• Unit Keuangan bersebelahan langsung dengan unit Perencanaan.\n• Unit Hukum tidak bersebelahan dengan unit Keuangan.\n• Unit Umum menempati ruang 3.\n\nJika unit Perencanaan menempati ruang 2, unit yang menempati ruang 4 adalah ...",
    options: ["Keuangan", "TI", "Hukum", "Perencanaan", "Umum"],
    key: "C",
    pembahasan:
      "Umum di ruang 3 dan Perencanaan di ruang 2. Keuangan harus bersebelahan dengan Perencanaan, sehingga menempati ruang 1 (ruang 3 sudah terisi). TI berada di ujung, dan karena ruang 1 sudah terisi, TI menempati ruang 5. Ruang yang tersisa, ruang 4, ditempati Hukum. Hukum (4) tidak bersebelahan dengan Keuangan (1), jadi semua syarat terpenuhi.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Kunci lemari arsip disimpan di salah satu dari tiga kotak. Setiap kotak diberi label:\n• Kotak 1: \"Kunci ada di kotak ini.\"\n• Kotak 2: \"Kunci tidak ada di kotak ini.\"\n• Kotak 3: \"Kunci tidak ada di kotak 1.\"\n\nJika hanya SATU label yang benar, kunci berada di ...",
    options: ["Kotak 1", "Kotak 2", "Kotak 3", "Kotak 1 atau kotak 3", "Tidak dapat ditentukan"],
    key: "B",
    pembahasan:
      "Uji setiap kemungkinan. Kunci di kotak 1: label 1 benar, label 2 benar, label 3 salah (2 benar). Kunci di kotak 2: label 1 salah, label 2 salah, label 3 benar (1 benar). Kunci di kotak 3: label 1 salah, label 2 benar, label 3 benar (2 benar). Hanya kemungkinan kunci di kotak 2 yang memenuhi syarat.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Empat materi pelatihan — W, X, Y, dan Z — diberikan pada Senin sampai Kamis, satu materi per hari.\n• X diberikan sebelum Y.\n• Z tidak diberikan pada hari Senin.\n• W diberikan tepat sehari setelah Z.\n\nPernyataan yang PASTI benar adalah ...",
    options: ["Y diberikan pada hari Kamis", "Z diberikan pada hari Selasa", "W diberikan pada hari Rabu", "Y diberikan pada hari Selasa", "X diberikan pada hari Senin"],
    key: "E",
    pembahasan:
      "Z tidak pada Senin dan harus diikuti W, sehingga Z hanya mungkin pada Selasa (W Rabu) atau Rabu (W Kamis). Jika Z Selasa: Senin dan Kamis untuk X dan Y, dengan X lebih dahulu, sehingga X Senin dan Y Kamis. Jika Z Rabu: Senin dan Selasa untuk X dan Y, sehingga X Senin dan Y Selasa. Pada kedua kemungkinan, X selalu Senin. Opsi lain hanya benar pada salah satu kemungkinan.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Enam pegawai — P, Q, R, S, T, dan U — dibagi menjadi dua tim yang masing-masing beranggotakan 3 orang.\n• P dan Q tidak berada dalam tim yang sama.\n• R dan S berada dalam tim yang sama.\n• T tidak berada dalam tim yang sama dengan R.\n\nJika U satu tim dengan P, anggota tim yang lain adalah ...",
    options: ["Q, R, dan S", "Q, S, dan T", "R, S, dan T", "Q, R, dan T", "P, R, dan S"],
    key: "A",
    pembahasan:
      "R dan S satu tim, dan T tidak bersama R, sehingga T berada di tim lain. Tim R–S tinggal butuh satu orang. P dan U harus satu tim; bila keduanya masuk tim R–S, anggotanya menjadi 4 orang (tidak mungkin). Jadi P dan U bersama T: {P, U, T}. Tim lainnya {Q, R, S}. Syarat P dan Q terpisah juga terpenuhi.",
  },
  // ======================================================= NUMERIK — Berhitung cepat
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 1,
    prompt: "Hasil dari 1,25 × 64 + 0,75 × 64 − 28 adalah ...",
    options: ["96", "98", "100", "102", "104"],
    key: "C",
    pembahasan: "Gunakan sifat distributif: (1,25 + 0,75) × 64 − 28 = 2 × 64 − 28 = 128 − 28 = 100.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Hasil dari 999 × 999 adalah ...",
    options: ["997.001", "998.001", "998.991", "999.001", "989.001"],
    key: "B",
    pembahasan: "999 × 999 = (1.000 − 1)² = 1.000.000 − 2.000 + 1 = 998.001.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Jika ⅗ dari suatu bilangan adalah 72, maka 35% dari bilangan tersebut adalah ...",
    options: ["38", "40", "41", "42", "44"],
    key: "D",
    pembahasan: "Bilangan = 72 ÷ ⅗ = 72 × 5/3 = 120. Maka 35% × 120 = 42.",
  },
  // ======================================================= NUMERIK — Deret angka
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "2, 3, 7, 16, 32, ...\n\nBilangan berikutnya adalah ...",
    options: ["48", "52", "57", "59", "64"],
    key: "C",
    pembahasan: "Selisih berurutan adalah bilangan kuadrat: +1, +4, +9, +16, sehingga berikutnya +25. Jadi 32 + 25 = 57.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "3, 20, 6, 17, 12, 14, 24, ...\n\nBilangan berikutnya adalah ...",
    options: ["8", "11", "12", "13", "48"],
    key: "B",
    pembahasan:
      "Deret ini terdiri atas dua deret yang berselang-seling. Suku ganjil: 3, 6, 12, 24 (×2). Suku genap: 20, 17, 14, ... (−3). Suku berikutnya (ke-8) termasuk suku genap: 14 − 3 = 11.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "1, 4, 13, 40, 121, ...\n\nBilangan berikutnya adalah ...",
    options: ["242", "362", "363", "364", "365"],
    key: "D",
    pembahasan: "Setiap suku = suku sebelumnya × 3 + 1: 1→4→13→40→121→121 × 3 + 1 = 364. (Selisihnya juga 3, 9, 27, 81, lalu 243.)",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "2, 3, 6, 18, 108, ...\n\nBilangan berikutnya adalah ...",
    options: ["1.296", "1.728", "1.836", "1.904", "1.944"],
    key: "E",
    pembahasan: "Mulai suku ketiga, setiap suku = hasil kali dua suku sebelumnya: 2×3 = 6, 3×6 = 18, 6×18 = 108, sehingga berikutnya 18 × 108 = 1.944.",
  },
  // ======================================================= NUMERIK — Perbandingan Kuantitatif
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 2,
    prompt: "P = luas lingkaran berjari-jari 7 cm (π = 22/7)\nQ = luas persegi bersisi 12,5 cm\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: PK_OPTIONS,
    key: "B",
    pembahasan: "P = 22/7 × 7 × 7 = 154 cm². Q = 12,5 × 12,5 = 156,25 cm². Jadi P < Q.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 3,
    prompt: "x adalah bilangan bulat dengan 3 < x < 7.\nP = x²\nQ = 5x\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: PK_OPTIONS,
    key: "D",
    pembahasan:
      "Nilai x yang mungkin adalah 4, 5, atau 6. Untuk x = 4: P = 16 < Q = 20. Untuk x = 5: P = 25 = Q. Untuk x = 6: P = 36 > Q = 30. Karena hubungannya berubah-ubah, hubungan P dan Q tidak dapat ditentukan.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 2,
    prompt: "P = (⅓ + ⅙) × 24\nQ = 15% dari 80\nR = 2⁴ − 3\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P = Q = R", "P = Q > R", "P = Q < R", "P < Q < R", "P > Q > R"],
    key: "C",
    pembahasan: "P = ½ × 24 = 12. Q = 0,15 × 80 = 12. R = 16 − 3 = 13. Jadi P = Q < R.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt:
      "Bilangan positif a, b, dan c memiliki perbandingan a : b : c = 2 : 3 : 5 dan a + b + c = 60.\nP = b\nQ = c − b\nR = rata-rata a, b, dan c\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P > Q > R", "R > P > Q", "R > Q > P", "P = R > Q", "Q > R > P"],
    key: "B",
    pembahasan: "Satu bagian = 60 ÷ 10 = 6, sehingga a = 12, b = 18, c = 30. P = 18, Q = 30 − 18 = 12, R = 60 ÷ 3 = 20. Jadi R > P > Q.",
  },
  // ======================================================= NUMERIK — Soal cerita
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Sebuah tandon air dapat diisi penuh oleh keran A dalam 6 jam dan oleh keran B dalam 4 jam. Saluran pembuangan C dapat mengosongkan tandon penuh dalam 12 jam.\n\nJika tandon kosong lalu keran A, keran B, dan saluran C dibuka bersamaan, tandon akan penuh dalam waktu ...",
    options: ["2 jam", "2 jam 24 menit", "2 jam 30 menit", "2 jam 45 menit", "3 jam"],
    key: "E",
    pembahasan:
      "Laju per jam: A = 1/6, B = 1/4, C = −1/12. Jumlahnya = 2/12 + 3/12 − 1/12 = 4/12 = 1/3 tandon per jam, sehingga waktu yang dibutuhkan 3 jam. (2 jam 24 menit adalah jawaban bila saluran C diabaikan.)",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Seorang pegawai mengendarai mobil dinas dari kota A ke kota B dengan kecepatan rata-rata 60 km/jam, lalu kembali melalui jalan yang sama dengan kecepatan rata-rata 40 km/jam.\n\nKecepatan rata-rata untuk seluruh perjalanan pergi-pulang adalah ...",
    options: ["48 km/jam", "50 km/jam", "52 km/jam", "54 km/jam", "56 km/jam"],
    key: "A",
    pembahasan:
      "Misalkan jarak A–B = 120 km. Waktu pergi = 2 jam, waktu pulang = 3 jam. Kecepatan rata-rata = total jarak ÷ total waktu = 240 ÷ 5 = 48 km/jam. Jawaban 50 km/jam keliru karena merata-ratakan kecepatan secara langsung, padahal waktu tempuh keduanya berbeda.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Seorang pedagang membeli sebuah barang seharga Rp400.000 dan menetapkan harga jual dengan keuntungan 25%. Pembeli kemudian mendapat potongan 10% dari harga jual tersebut.\n\nPersentase keuntungan pedagang terhadap harga beli adalah ...",
    options: ["10%", "11,5%", "12,5%", "15%", "25%"],
    key: "C",
    pembahasan: "Harga jual = 125% × 400.000 = Rp500.000. Setelah potongan 10% = Rp450.000. Keuntungan = Rp50.000, atau 50.000 ÷ 400.000 = 12,5%.",
  },
  // ======================================================= FIGURAL — Analogi gambar
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([polyDots(3, 4), { sep: ":" }, polyDots(4, 3), { sep: "=" }, polyDots(5, 3), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(polyDots(6, 2)), panel(polyDots(6, 4)), panel(polyDots(5, 2)), panel(polyDots(6, 3)), panel(polyDots(7, 2))],
    key: "A",
    pembahasan:
      "Dari gambar 1 ke gambar 2, jumlah sisi bangun bertambah satu (segitiga → segi empat), sedangkan jumlah titik berkurang satu (4 → 3). Maka segi lima berisi 3 titik berubah menjadi segi enam berisi 2 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([sector(90), { sep: ":" }, sector(180), { sep: "=" }, sector(45), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(sector(45)), panel(sector(135)), panel(sector(180)), panel(sector(90)), panel(sector(270))],
    key: "D",
    pembahasan:
      "Pada pasangan pertama, bagian terarsir bertambah dua kali lipat dengan titik awal tetap di arah jam 12: ¼ lingkaran menjadi ½ lingkaran. Maka ⅛ lingkaran menjadi ¼ lingkaran yang dimulai dari arah jam 12.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([hexWithDot, { sep: ":" }, hexWithHole, { sep: "=" }, triWithSquare, { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(triWithSquareOutline), panel(triWithSquare), panel(triWithCircleHole), panel(squareWithTriHole), panel(triWithSquareHole)],
    key: "E",
    pembahasan:
      "Pada pasangan pertama, bentuk dan posisinya tetap, tetapi warnanya dibalik: bangun luar yang putih menjadi hitam dan bangun dalam yang hitam menjadi putih. Maka segitiga putih berisi persegi hitam menjadi segitiga hitam berisi persegi putih. Opsi C mengganti bangun dalam, sedangkan opsi D menukar bangun luar dan dalam.",
  },
  // ======================================================= FIGURAL — Ketidaksamaan / Serial
  {
    subtes: "TIU",
    topic: "Figural — Ketidaksamaan Gambar",
    difficulty: 1,
    prompt: "Empat dari lima gambar berikut disusun dengan aturan yang sama. Gambar yang TIDAK mengikuti aturan tersebut adalah ...",
    options: [
      panel(nested(`<rect x="12" y="12" width="56" height="56"/>`, `<rect x="28" y="28" width="24" height="24"/>`)),
      panel(nested(`<circle cx="40" cy="40" r="28"/>`, `<circle cx="40" cy="40" r="12"/>`)),
      panel(nested(`<polygon points="${polyPoints(40, 42, 28, 5)}"/>`, `<rect x="30" y="32" width="20" height="20"/>`)),
      panel(nested(`<polygon points="40,12 68,64 12,64"/>`, `<polygon points="40,34 52,56 28,56"/>`)),
      panel(nested(`<polygon points="${hexPoints(40, 40, 28)}"/>`, `<polygon points="${hexPoints(40, 40, 12)}"/>`)),
    ],
    key: "C",
    pembahasan:
      "Pada gambar yang mengikuti pola, bangun di dalam sejenis dengan bangun di luar: persegi dalam persegi, lingkaran dalam lingkaran, segitiga dalam segitiga, dan segi enam dalam segi enam. Opsi C adalah segi lima yang berisi persegi.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Ketidaksamaan Gambar",
    difficulty: 2,
    prompt: "Satu dari lima gambar berikut tidak sejenis dengan gambar lainnya. Gambar tersebut adalah ...",
    options: [panel(aim("TR", 45)), panel(aim("BL", 225)), panel(aim("TL", 315)), panel(aim("BR", 315)), panel(aim("BR", 135))],
    key: "D",
    pembahasan:
      "Pada gambar yang mengikuti pola, panah selalu menunjuk ke arah titik hitam di sudut. Pada opsi D, titik berada di sudut kanan bawah, tetapi panah menunjuk ke kiri atas (menjauhi titik).",
  },
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 2,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([polyDots(3, 0), polyDots(4, 0, BLACK), polyDots(5, 0), polyDots(6, 0, BLACK), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(polyDots(7, 0, BLACK)), panel(polyDots(6, 0)), panel(polyDots(8, 0)), panel(polyDots(5, 0, BLACK)), panel(polyDots(7, 0))],
    key: "E",
    pembahasan:
      "Dua pola berjalan bersamaan: (1) jumlah sisi bertambah satu pada setiap langkah (3, 4, 5, 6 → 7); (2) warna berselang-seling putih–hitam, sehingga gambar kelima berwarna putih. Jawabannya segi tujuh putih.",
  },
  // ======================================================= FIGURAL — Penalaran Matriks 3×3
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      countCell("circle", 1),
      countCell("circle", 2),
      countCell("circle", 3),
      countCell("square", 2),
      countCell("square", 2),
      countCell("square", 4),
      countCell("hexagon", 3),
      countCell("hexagon", 1),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(countCell("hexagon", 4)), mPanel(countCell("hexagon", 3)), mPanel(countCell("square", 4)), mPanel(countCell("hexagon", 2)), mPanel(countCell("circle", 4))],
    key: "A",
    pembahasan:
      "Aturan baris: bangun luar sama dalam satu baris (lingkaran, persegi, segi enam). Aturan kolom: jumlah titik kolom ketiga = jumlah titik kolom pertama + kolom kedua (1 + 2 = 3; 2 + 2 = 4). Baris ketiga: 3 + 1 = 4, sehingga jawabannya segi enam berisi 4 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([quad(0), quad(1), quad(2), quad(1), quad(2), quad(3), quad(2), quad(3), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(quad(1)), mPanel(quad(0)), mPanel(quad(2)), mPanel(quad(3)), mPanel(quad(0, 2))],
    key: "B",
    pembahasan:
      "Pada setiap baris, kuadran terarsir berpindah satu langkah searah jarum jam dari kolom ke kolom (kiri atas → kanan atas → kanan bawah → kiri bawah → kiri atas). Setiap baris dimulai satu langkah lebih jauh daripada baris sebelumnya. Baris ketiga: kanan bawah → kiri bawah → kiri atas.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      latinCell("circle", "white"),
      latinCell("square", "black"),
      latinCell("triangle", "dot"),
      latinCell("square", "dot"),
      latinCell("triangle", "white"),
      latinCell("circle", "black"),
      latinCell("triangle", "black"),
      latinCell("circle", "dot"),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [
      mPanel(latinCell("square", "white")),
      mPanel(latinCell("square", "black")),
      mPanel(latinCell("square", "dot")),
      mPanel(latinCell("triangle", "white")),
      mPanel(latinCell("circle", "white")),
    ],
    key: "A",
    pembahasan:
      "Dua aturan berlaku bersamaan pada setiap baris dan kolom: (1) lingkaran, persegi, dan segitiga masing-masing muncul tepat sekali; (2) isi putih, hitam, dan bertitik masing-masing muncul tepat sekali. Baris ketiga sudah memuat segitiga hitam dan lingkaran bertitik, sehingga sel kosong adalah persegi putih (kolom ketiga juga belum memuat persegi dan isi putih).",
  },
]
