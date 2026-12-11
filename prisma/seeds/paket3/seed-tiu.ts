import { BLACK, WHITE, panel, strip, QUESTION, rot, polyPoints, dots, grid3, matrix, mPanel } from "../svg"
import type { SeedPG } from "../types"

/**
 * Paket 3 — 35 soal HOTS Tes Intelegensia Umum (TIU), fokus konteks layanan & birokrasi digital:
 *  Verbal  (12): Silogisme 4 · Penalaran Induktif 4 · Penalaran Analitis 4
 *  Numerik (15): Berhitung & Deret 7 · Perbandingan Kuantitatif 2–3 variabel 4 · Soal cerita 4
 *  Figural  (8): Serial 2 · Analogi 2 · Penalaran Matriks 3×3 4 (SVG inline)
 * Pola & angka berbeda dari Paket 1–2; kunci tersebar 7 per huruf A–E.
 */

// ---------------------------------------------------------------------------
// Pembangun SVG khusus paket ini
// ---------------------------------------------------------------------------

/** Panah kecil (panel 80×80) diputar `deg` derajat, ditambah `n` titik di bawah (tidak ikut berputar). */
const SMALL_ARROW = `<path d="M40 12 L52 28 H45 V46 H35 V28 H28 Z" fill="currentColor"/>`
const arrowDots = (deg: number, n: number) => rot(deg, SMALL_ARROW, 40, 29) + dots(n, 64, 9)

/** k titik tersusun dalam baris berisi paling banyak 3 (seperti mata dadu), berpusat di (cx, cy). */
const dotGrid = (k: number, cx: number, cy: number, gap = 9) => {
  const rows = Math.ceil(k / 3)
  let out = ""
  for (let i = 0; i < k; i++) {
    const r = Math.floor(i / 3)
    const inRow = Math.min(3, k - r * 3)
    const x = cx + ((i % 3) - (inRow - 1) / 2) * gap
    const y = cy + (r - (rows - 1) / 2) * gap
    out += `<circle cx="${x}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`
  }
  return out
}

/** Segi-n (panel 80×80) berisi k titik. */
const polyDots = (n: number, k: number) => `<polygon points="${polyPoints(40, 42, 28, n)}"/>${dotGrid(k, 40, 46, 8)}`

/** Panah besar (panel 80×80) hitam/putih, diputar `deg` derajat. */
const BIG_ARROW = "M40 12 L62 38 H49 V68 H31 V38 H18 Z"
const bigArrow = (deg: number, black: boolean) => rot(deg, `<path d="${BIG_ARROW}" fill="${black ? BLACK : WHITE}"/>`)

// Sel matriks 70×70
type Shape = "circle" | "square" | "triangle"
const shape70 = (s: Shape) =>
  s === "circle" ? `<circle cx="35" cy="35" r="24"/>` : s === "square" ? `<rect x="12" y="12" width="46" height="46"/>` : `<path d="M35 10 L60 58 H10 Z"/>`
const lines70 = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const x = 35 + (i - (n - 1) / 2) * 8
    return `<line x1="${x}" y1="36" x2="${x}" y2="50"/>`
  }).join("")
const shapeLines = (s: Shape, n: number) => shape70(s) + lines70(n)

const STROKE = { V: `<line x1="35" y1="10" x2="35" y2="60"/>`, H: `<line x1="10" y1="35" x2="60" y2="35"/>`, D1: `<line x1="14" y1="14" x2="56" y2="56"/>`, D2: `<line x1="56" y1="14" x2="14" y2="56"/>` }
const strokes = (...k: (keyof typeof STROKE)[]) => k.map((x) => STROKE[x]).join("")

const squareDots = (n: number) => `<rect x="10" y="10" width="50" height="50"/>` + dotGrid(n, 35, 35, 10)

const ARROW70 = `<path d="M35 10 L50 30 H41 V58 H29 V30 H20 Z" fill="currentColor"/>`
const arrow70 = (deg: number) => rot(deg, ARROW70, 35, 34)

export const TIU_QUESTIONS: SeedPG[] = [
  // ======================================================= Verbal — Silogisme
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Semua aplikasi yang tercantum dalam katalog SPBE telah lulus uji keamanan. Sebagian aplikasi milik pemerintah daerah belum lulus uji keamanan.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Semua aplikasi milik pemerintah daerah tidak tercantum dalam katalog SPBE",
      "Sebagian aplikasi milik pemerintah daerah tidak tercantum dalam katalog SPBE",
      "Sebagian aplikasi dalam katalog SPBE adalah aplikasi daerah yang belum lulus uji",
      "Semua aplikasi yang lulus uji keamanan tercantum dalam katalog SPBE",
      "Tidak dapat ditarik kesimpulan",
    ],
    key: "B",
    pembahasan:
      "Premis 1: tercantum di katalog → lulus uji. Kontraposisinya: tidak lulus uji → tidak tercantum di katalog. Premis 2: sebagian aplikasi daerah tidak lulus uji. Jadi, sebagian aplikasi daerah tidak tercantum di katalog SPBE. Opsi A terlalu luas, C bertentangan dengan premis 1, dan D membalik premis 1 (konvers) sehingga tidak sah.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Jika data kependudukan terintegrasi, verifikasi penerima bantuan dilakukan otomatis.\nJika verifikasi dilakukan otomatis, penyaluran bantuan tidak tertunda.\nBulan ini penyaluran bantuan tertunda.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Verifikasi bantuan dilakukan otomatis",
      "Data kependudukan terintegrasi, tetapi verifikasi dilakukan manual",
      "Penyaluran bantuan tertunda karena kesalahan petugas",
      "Data kependudukan tidak terintegrasi",
      "Data kependudukan terintegrasi",
    ],
    key: "D",
    pembahasan:
      "Rantai premis: terintegrasi → verifikasi otomatis → tidak tertunda (silogisme hipotetis: terintegrasi → tidak tertunda). Faktanya penyaluran tertunda, sehingga dengan modus tollens: data kependudukan tidak terintegrasi. Opsi C memuat sebab yang tidak ada dalam premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt: "Ingkaran (negasi) dari pernyataan \"Jika sinyal tersedia, layanan daring berjalan\" adalah ...",
    options: [
      "Sinyal tersedia dan layanan daring tidak berjalan",
      "Jika sinyal tidak tersedia, layanan daring tidak berjalan",
      "Sinyal tidak tersedia atau layanan daring berjalan",
      "Jika layanan daring tidak berjalan, sinyal tidak tersedia",
      "Sinyal tidak tersedia dan layanan daring berjalan",
    ],
    key: "A",
    pembahasan:
      "Negasi dari implikasi p → q adalah p ∧ ¬q: \"Sinyal tersedia dan layanan daring tidak berjalan.\" Opsi C setara dengan pernyataan awal (¬p ∨ q), opsi D adalah kontraposisinya (juga setara), dan opsi B adalah inversnya.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Setiap pegawai mengikuti pelatihan keamanan siber atau akun dinasnya dibatasi.\nJika akun dinas dibatasi, pegawai tidak dapat mengakses aplikasi e-kinerja.\nSari dapat mengakses aplikasi e-kinerja.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Akun dinas Sari dibatasi",
      "Sari tidak mengikuti pelatihan keamanan siber",
      "Sari mengikuti pelatihan keamanan siber",
      "Sari mengikuti pelatihan dan akunnya dibatasi",
      "Tidak dapat ditarik kesimpulan tentang Sari",
    ],
    key: "C",
    pembahasan:
      "Dari premis 2 dan fakta bahwa Sari dapat mengakses e-kinerja, dengan modus tollens akun Sari tidak dibatasi. Premis 1 berbentuk disjungsi (pelatihan atau dibatasi); karena \"dibatasi\" salah, \"mengikuti pelatihan\" pasti benar (silogisme disjungtif).",
  },

  // ======================================================= Verbal — Penalaran Induktif
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Selama setahun, empat kecamatan kepulauan dengan jumlah penduduk dan kondisi geografis yang mirip diamati. Kecamatan A, B, dan C menjalankan layanan perekaman dokumen kependudukan keliling menggunakan kapal, sedangkan Kecamatan D tidak. Cakupan kepemilikan akta kelahiran di A, B, dan C naik 25–30%, sedangkan di D hanya naik 3%.\n\nSimpulan yang paling kuat didukung data tersebut adalah ...",
    options: [
      "Layanan keliling pasti menaikkan cakupan akta kelahiran di seluruh Indonesia",
      "Warga Kecamatan D tidak membutuhkan akta kelahiran",
      "Kenaikan cakupan di A, B, dan C disebabkan bertambahnya jumlah penduduk",
      "Layanan keliling tidak berpengaruh karena D juga mengalami kenaikan",
      "Layanan keliling kemungkinan berkontribusi menaikkan cakupan akta kelahiran di wilayah kepulauan dengan karakteristik serupa",
    ],
    key: "E",
    pembahasan:
      "Data membandingkan kelompok yang mirip dengan dan tanpa layanan keliling, sehingga mendukung simpulan bahwa layanan tersebut kemungkinan berkontribusi, tetapi terbatas pada wilayah serupa. Opsi A menggeneralisasi berlebihan (\"pasti\", \"seluruh Indonesia\"), B dan C tidak didukung data, dan D mengabaikan selisih kenaikan yang besar.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "\"Sejak kantor menerapkan tanda tangan elektronik, waktu penyelesaian surat keluar turun dari rata-rata lima hari menjadi dua hari. Jadi, tanda tangan elektronik adalah penyebab utama percepatan tersebut.\"\n\nPernyataan yang paling melemahkan simpulan tersebut adalah ...",
    options: [
      "Pegawai merasa tanda tangan elektronik lebih praktis",
      "Jumlah surat keluar per bulan relatif sama sebelum dan sesudah penerapan",
      "Kantor lain yang menerapkan tanda tangan elektronik juga mengalami percepatan",
      "Tanda tangan elektronik telah diatur dalam peraturan perundang-undangan",
      "Pada bulan yang sama, kantor menambah dua petugas persuratan dan menghapus satu tahap paraf berjenjang",
    ],
    key: "E",
    pembahasan:
      "Simpulan menjadikan tanda tangan elektronik sebagai penyebab utama. Opsi E menunjukkan dua faktor lain yang terjadi bersamaan dan juga dapat mempercepat proses, sehingga penyebab utama menjadi tidak pasti. Opsi B dan C justru menguatkan, sedangkan A dan D tidak berkaitan dengan hubungan sebab-akibat.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "\"Tiga akun media sosial yang menyebarkan hoaks tentang bencana banjir kemarin ternyata baru dibuat kurang dari sebulan. Jadi, setiap akun baru di media sosial adalah penyebar hoaks.\"\n\nKelemahan utama penalaran tersebut adalah ...",
    options: [
      "Menarik generalisasi yang terlalu luas dari sampel yang sangat kecil",
      "Menyerang pribadi pemilik akun, bukan isi argumennya",
      "Menggunakan dua premis yang saling bertentangan",
      "Mengandalkan pendapat tokoh yang tidak memiliki kewenangan",
      "Menyimpulkan sebab dari urutan waktu kejadian",
    ],
    key: "A",
    pembahasan:
      "Penalaran tersebut menyimpulkan sifat semua akun baru hanya dari tiga contoh. Ini termasuk generalisasi tergesa-gesa (hasty generalization). Tidak ada serangan pribadi (B), premis bertentangan (C), otoritas keliru (D), maupun kesimpulan sebab-akibat dari urutan waktu (E).",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Seorang peneliti menyimpulkan bahwa pelatihan literasi digital di Desa Suka Maju menurunkan jumlah warga yang tertipu penipuan daring, karena laporan penipuan di desa itu turun 45% dalam enam bulan setelah pelatihan.\n\nPernyataan yang paling memperkuat simpulan peneliti adalah ...",
    options: [
      "Sebagian besar peserta pelatihan menyatakan materinya menarik",
      "Pelatihan diselenggarakan oleh perguruan tinggi ternama",
      "Desa tetangga dengan karakteristik serupa yang tidak mendapat pelatihan tidak mengalami penurunan laporan penipuan pada periode yang sama",
      "Jumlah pengguna telepon pintar di Desa Suka Maju meningkat",
      "Penipuan daring merupakan masalah nasional yang terus meningkat",
    ],
    key: "C",
    pembahasan:
      "Pembanding (kelompok kontrol) yang serupa tetapi tidak mendapat pelatihan dan tidak mengalami penurunan menunjukkan bahwa penurunan di Desa Suka Maju kemungkinan besar karena pelatihan, bukan faktor umum. Opsi A dan B tidak membuktikan dampak, D justru berpotensi melemahkan karena paparan risiko bertambah, sedangkan E tidak relevan dengan hubungan sebab-akibat di desa tersebut.",
  },

  // ======================================================= Verbal — Penalaran Analitis
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Lima aplikasi — K, L, M, N, dan O — diuji satu per satu pada urutan 1 sampai 5.\n• L diuji sebelum M.\n• N diuji tepat setelah K.\n• O tidak diuji pertama.\n• M diuji pada urutan keempat.\n\nPernyataan yang PASTI benar adalah ...",
    options: [
      "K diuji pertama",
      "L diuji tepat sebelum M",
      "N diuji pada urutan ketiga",
      "O diuji pada urutan terakhir",
      "L diuji pertama",
    ],
    key: "D",
    pembahasan:
      "M di urutan 4, sehingga sisa urutan 1, 2, 3, dan 5 untuk K, L, N, O. Pasangan K–N harus berurutan: (1,2) atau (2,3). Jika K1–N2, sisa 3 dan 5: L harus sebelum M sehingga L3 dan O5. Jika K2–N3, sisa 1 dan 5: O tidak boleh pertama sehingga L1 dan O5. Pada kedua kemungkinan, O selalu di urutan 5. Opsi lain hanya benar pada salah satu kemungkinan.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 2,
    prompt:
      "Salah satu dari tiga petugas — X, Y, atau Z — lupa keluar (logout) dari komputer layanan sehingga akunnya terbuka semalaman. Mereka memberi keterangan:\n• X: \"Y yang lupa logout.\"\n• Y: \"Bukan saya yang lupa.\"\n• Z: \"Bukan saya yang lupa.\"\nDiketahui hanya SATU keterangan yang benar.\n\nPetugas yang lupa logout adalah ...",
    options: ["X", "Z", "Y", "X dan Y", "Tidak dapat ditentukan"],
    key: "B",
    pembahasan:
      "Uji setiap kemungkinan. Jika X pelakunya: keterangan X salah, Y benar, Z benar (dua benar). Jika Y: X benar, Y salah, Z benar (dua benar). Jika Z: X salah, Y benar, Z salah (tepat satu benar). Jadi pelakunya Z.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Tim layanan keliling akan mengunjungi enam desa — P, Q, R, S, T, dan U — selama tiga hari, dua desa per hari.\n• P dan Q tidak dikunjungi pada hari yang sama.\n• R dan S dikunjungi pada hari yang sama.\n• T dikunjungi pada hari kedua.\n• U tidak dikunjungi pada hari ketiga.\n\nJika P dikunjungi pada hari pertama, pernyataan yang pasti benar adalah ...",
    options: [
      "U dikunjungi pada hari kedua",
      "R dikunjungi pada hari pertama",
      "Q dan T dikunjungi pada hari yang sama",
      "S dikunjungi pada hari kedua",
      "P dan R dikunjungi pada hari yang sama",
    ],
    key: "C",
    pembahasan:
      "Hari kedua sudah terisi T, sehingga pasangan R–S tidak muat di hari kedua. Karena P di hari pertama, R–S juga tidak muat di hari pertama, sehingga R–S di hari ketiga. Sisa Q dan U untuk satu tempat di hari pertama dan satu di hari kedua. Q tidak boleh bersama P, jadi Q di hari kedua (bersama T) dan U di hari pertama. Susunan: hari 1 P–U, hari 2 T–Q, hari 3 R–S.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 2,
    prompt:
      "Lima kecamatan — V, W, X, Y, dan Z — memperoleh nilai indeks kepuasan layanan yang berbeda.\n• Z lebih tinggi daripada V.\n• V lebih tinggi daripada Y.\n• W lebih tinggi daripada Y.\n• X memperoleh nilai terendah.\n\nPernyataan yang PASTI benar adalah ...",
    options: [
      "V berada di peringkat kedua",
      "W memperoleh nilai tertinggi",
      "Z memperoleh nilai tertinggi",
      "V lebih tinggi daripada W",
      "Y berada di peringkat keempat",
    ],
    key: "E",
    pembahasan:
      "X terendah (peringkat 5). Y lebih rendah daripada V, W, dan Z (karena Z > V > Y), sehingga hanya X di bawah Y; maka Y pasti peringkat 4. Urutan Z, V, dan W di peringkat 1–3 tidak dapat dipastikan (misalnya Z–V–W, Z–W–V, atau W–Z–V), sehingga opsi A–D tidak pasti benar.",
  },

  // ======================================================= Numerik — Berhitung & Deret
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Hasil dari 0,125 × 968 + 1,5% × 1.200 − ⅝ × 96 adalah ...",
    options: ["69", "79", "81", "89", "99"],
    key: "B",
    pembahasan: "0,125 × 968 = ⅛ × 968 = 121; 1,5% × 1.200 = 18; ⅝ × 96 = 60. Jadi 121 + 18 − 60 = 79.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Hasil dari 4,8 : 0,16 + 2,5 × 3,6 adalah ...",
    options: ["39", "36", "42", "33", "45"],
    key: "A",
    pembahasan: "4,8 : 0,16 = 480 : 16 = 30, dan 2,5 × 3,6 = 9. Jadi 30 + 9 = 39.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 1,
    prompt: "Nilai dari √1.764 + 3³ × 2 adalah ...",
    options: ["84", "90", "92", "96", "102"],
    key: "D",
    pembahasan: "√1.764 = 42 (karena 42² = 1.764) dan 3³ × 2 = 27 × 2 = 54. Jadi 42 + 54 = 96.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 1,
    prompt: "5, 6, 9, 14, 21, 30, ... Bilangan berikutnya adalah ...",
    options: ["39", "40", "42", "41", "43"],
    key: "D",
    pembahasan: "Selisih berurutan adalah bilangan ganjil: +1, +3, +5, +7, +9, sehingga berikutnya +11. Jadi 30 + 11 = 41.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "8, 3, 12, 6, 16, 12, 20, ... Bilangan berikutnya adalah ...",
    options: ["22", "24", "18", "26", "28"],
    key: "B",
    pembahasan: "Deret terdiri atas dua pola bergantian. Suku ganjil: 8, 12, 16, 20 (+4). Suku genap: 3, 6, 12 (×2). Suku berikutnya adalah suku genap: 12 × 2 = 24.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "2, 6, 12, 20, 30, 42, ... Bilangan berikutnya adalah ...",
    options: ["50", "52", "54", "58", "56"],
    key: "E",
    pembahasan: "Suku ke-n = n × (n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7. Suku ketujuh = 7 × 8 = 56 (selisihnya juga naik 2: +4, +6, +8, +10, +12, +14).",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "81, 27, 54, 18, 36, 12, ... Bilangan berikutnya adalah ...",
    options: ["4", "36", "24", "6", "18"],
    key: "C",
    pembahasan: "Pola bergantian ÷3 lalu ×2: 81 ÷ 3 = 27, × 2 = 54, ÷ 3 = 18, × 2 = 36, ÷ 3 = 12, × 2 = 24.",
  },

  // ======================================================= Numerik — Perbandingan Kuantitatif
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 1,
    prompt: "P = ⅜ dari 256\nQ = 40% dari 240\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: ["P = Q", "P > Q", "P < Q", "2P = Q", "Hubungan P dan Q tidak dapat ditentukan"],
    key: "A",
    pembahasan: "P = ⅜ × 256 = 96 dan Q = 0,4 × 240 = 96. Jadi P = Q.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 2,
    prompt: "P = √196\nQ = 3,5 × 4\nR = 15% dari 90\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P = Q > R", "P > Q > R", "P = Q < R", "R > P > Q", "P = Q = R"],
    key: "A",
    pembahasan: "P = 14, Q = 14, dan R = 13,5. Jadi P = Q > R.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 3,
    prompt: "x adalah bilangan bulat dengan −1 ≤ x ≤ 2.\nP = x³\nQ = x²\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: ["P > Q", "P < Q", "Hubungan P dan Q tidak dapat ditentukan", "P = Q", "P = 2Q"],
    key: "C",
    pembahasan:
      "Nilai x yang mungkin: −1, 0, 1, 2. Untuk x = −1: P = −1 < Q = 1. Untuk x = 0 dan x = 1: P = Q. Untuk x = 2: P = 8 > Q = 4. Karena hubungannya berubah-ubah bergantung pada x, hubungan P dan Q tidak dapat ditentukan.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt:
      "Rata-rata tiga bilangan x, y, dan z adalah 14. Diketahui x = 2y dan z = y + 6.\nP = x\nQ = y + z\nR = 2z − 12\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P > Q > R", "P = Q > R", "Q > P > R", "P = R < Q", "P = Q = R"],
    key: "D",
    pembahasan:
      "x + y + z = 3 × 14 = 42, sehingga 2y + y + (y + 6) = 42 → 4y = 36 → y = 9, x = 18, z = 15. P = 18, Q = 9 + 15 = 24, dan R = 30 − 12 = 18. Jadi P = R < Q.",
  },

  // ======================================================= Numerik — Soal Cerita
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Enam petugas dapat menyelesaikan verifikasi data penduduk sebuah kecamatan dalam 20 hari. Setelah bekerja 5 hari, empat petugas lain dengan kecepatan kerja yang sama bergabung.\n\nSeluruh pekerjaan selesai dalam waktu ... hari sejak awal.",
    options: ["12", "13", "15", "16", "14"],
    key: "E",
    pembahasan:
      "Total pekerjaan = 6 × 20 = 120 petugas-hari. Dalam 5 hari pertama selesai 6 × 5 = 30, sisa 90. Setelah penambahan ada 10 petugas, sehingga sisa pekerjaan selesai dalam 90 : 10 = 9 hari. Total 5 + 9 = 14 hari.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Jumlah pengguna sebuah aplikasi layanan naik 25% pada triwulan I, lalu turun 20% pada triwulan II. Pada akhir triwulan II, jumlah penggunanya 12.000 orang.\n\nJumlah pengguna pada awal triwulan I adalah ...",
    options: ["11.520", "12.000", "12.480", "10.000", "15.000"],
    key: "B",
    pembahasan: "Misalkan jumlah awal x. Setelah naik 25%: 1,25x. Setelah turun 20%: 0,8 × 1,25x = x. Jadi x = 12.000; kenaikan 25% lalu penurunan 20% kembali ke jumlah semula.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Kapal perintis berangkat dari pelabuhan A pukul 06.15 menuju pulau B yang berjarak 120 km dengan kecepatan rata-rata 24 km/jam. Kapal singgah di pulau B selama 30 menit, lalu melanjutkan perjalanan 60 km ke pulau C dengan kecepatan rata-rata 20 km/jam.\n\nKapal tiba di pulau C pukul ...",
    options: ["14.15", "14.45", "15.15", "13.45", "15.45"],
    key: "B",
    pembahasan: "A ke B: 120 : 24 = 5 jam. Singgah 0,5 jam. B ke C: 60 : 20 = 3 jam. Total 8,5 jam, sehingga 06.15 + 8 jam 30 menit = 14.45.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Anggaran pengembangan jaringan internet dibagi kepada Desa A, B, dan C dengan perbandingan 3 : 4 : 5. Desa C menerima Rp14 juta lebih banyak daripada Desa A.\n\nTotal anggaran yang dibagikan adalah ...",
    options: ["Rp70 juta", "Rp72 juta", "Rp78 juta", "Rp96 juta", "Rp84 juta"],
    key: "E",
    pembahasan: "Selisih bagian C dan A = 5 − 3 = 2 bagian = Rp14 juta, sehingga 1 bagian = Rp7 juta. Total = (3 + 4 + 5) × Rp7 juta = 12 × Rp7 juta = Rp84 juta.",
  },

  // ======================================================= Figural — Serial
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 2,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([arrowDots(0, 1), arrowDots(90, 2), arrowDots(180, 3), arrowDots(270, 4), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(arrowDots(0, 5)), panel(arrowDots(0, 4)), panel(arrowDots(90, 5)), panel(arrowDots(270, 5)), panel(arrowDots(180, 5))],
    key: "A",
    pembahasan:
      "Dua pola berjalan bersamaan: panah berputar 90° searah jarum jam pada setiap langkah (atas → kanan → bawah → kiri → atas), dan jumlah titik bertambah satu (1, 2, 3, 4 → 5). Gambar berikutnya adalah panah menghadap ke atas dengan 5 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 3,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([
      grid3([
        [0, 0],
        [1, 1],
      ]),
      grid3([[0, 2]]),
      grid3([
        [2, 2],
        [1, 1],
      ]),
      grid3([[2, 0]]),
      QUESTION,
    ])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [
      panel(grid3([[0, 0]])),
      panel(
        grid3([
          [0, 2],
          [1, 1],
        ])
      ),
      panel(
        grid3([
          [2, 0],
          [1, 1],
        ])
      ),
      panel(
        grid3([
          [0, 0],
          [1, 1],
        ])
      ),
      panel(grid3([[1, 1]])),
    ],
    key: "D",
    pembahasan:
      "Kotak sudut yang terarsir berpindah searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah → kiri atas). Kotak tengah terarsir secara selang-seling (terarsir, kosong, terarsir, kosong → terarsir). Gambar kelima: sudut kiri atas dan tengah terarsir.",
  },

  // ======================================================= Figural — Analogi
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([polyDots(3, 2), { sep: ":" }, polyDots(4, 4), { sep: "=" }, polyDots(5, 3), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(polyDots(6, 3)), panel(polyDots(5, 6)), panel(polyDots(6, 6)), panel(polyDots(7, 6)), panel(polyDots(6, 5))],
    key: "C",
    pembahasan:
      "Dari gambar pertama ke kedua: jumlah sisi bertambah satu (segitiga → segi empat) dan jumlah titik menjadi dua kali lipat (2 → 4). Terapkan pada segi lima berisi 3 titik: menjadi segi enam berisi 6 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([bigArrow(0, true), { sep: ":" }, bigArrow(90, false), { sep: "=" }, bigArrow(270, true), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(bigArrow(0, true)), panel(bigArrow(180, false)), panel(bigArrow(90, false)), panel(bigArrow(0, false)), panel(bigArrow(270, false))],
    key: "D",
    pembahasan:
      "Dari gambar pertama ke kedua, panah berputar 90° searah jarum jam dan warnanya berubah dari hitam menjadi putih. Panah hitam yang menghadap ke kiri, bila diputar 90° searah jarum jam, menghadap ke atas dan berwarna putih.",
  },

  // ======================================================= Figural — Penalaran Matriks 3×3
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      shapeLines("circle", 1),
      shapeLines("square", 2),
      shapeLines("triangle", 3),
      shapeLines("square", 1),
      shapeLines("triangle", 2),
      shapeLines("circle", 3),
      shapeLines("triangle", 1),
      shapeLines("circle", 2),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(shapeLines("square", 3)), mPanel(shapeLines("square", 2)), mPanel(shapeLines("circle", 3)), mPanel(shapeLines("triangle", 3)), mPanel(shapeLines("square", 1))],
    key: "A",
    pembahasan:
      "Setiap baris memuat lingkaran, persegi, dan segitiga masing-masing satu kali; baris ketiga belum memuat persegi. Jumlah garis di dalam bangun ditentukan oleh kolom: kolom 1 satu garis, kolom 2 dua garis, kolom 3 tiga garis. Jadi jawabannya persegi dengan tiga garis.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([strokes("V"), strokes("H"), strokes("V", "H"), strokes("D1"), strokes("V"), strokes("D1", "V"), strokes("H"), strokes("D2"), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(strokes("H", "D1")), mPanel(strokes("V", "D2")), mPanel(strokes("H", "D2")), mPanel(strokes("H", "V", "D2")), mPanel(strokes("D2"))],
    key: "C",
    pembahasan:
      "Pada setiap baris, gambar kolom ketiga merupakan gabungan (tumpukan) garis pada kolom pertama dan kolom kedua: tegak + mendatar, diagonal + tegak. Baris ketiga: garis mendatar + diagonal kanan atas–kiri bawah.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([squareDots(1), squareDots(2), squareDots(2), squareDots(2), squareDots(2), squareDots(4), squareDots(3), squareDots(2), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(squareDots(5)), mPanel(squareDots(6)), mPanel(squareDots(4)), mPanel(squareDots(7)), mPanel(squareDots(8))],
    key: "B",
    pembahasan:
      "Jumlah titik pada kolom ketiga sama dengan hasil kali jumlah titik kolom pertama dan kolom kedua: 1 × 2 = 2, 2 × 2 = 4. Aturan penjumlahan gugur karena baris pertama 1 + 2 ≠ 2. Baris ketiga: 3 × 2 = 6 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([arrow70(0), arrow70(45), arrow70(90), arrow70(90), arrow70(135), arrow70(180), arrow70(180), arrow70(225), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(arrow70(225)), mPanel(arrow70(180)), mPanel(arrow70(315)), mPanel(arrow70(0)), mPanel(arrow70(270))],
    key: "E",
    pembahasan:
      "Dalam satu baris, panah berputar 45° searah jarum jam dari kolom ke kolom. Setiap baris dimulai 90° lebih jauh daripada baris sebelumnya (atas, kanan, bawah). Baris ketiga: 180° → 225° → 270°, yaitu panah menghadap ke kiri.",
  },
]
