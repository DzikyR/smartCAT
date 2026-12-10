import { BLACK, WHITE, panel, strip, QUESTION, rot, polyPoints, grid3, matrix, mPanel } from "../svg"
import type { SeedPG } from "../types"

/**
 * Paket 4 — 35 soal HOTS Tes Intelegensia Umum (TIU), konteks Kebijakan Publik & Asta Cita
 * (ketahanan pangan & energi, hilirisasi, sinergi lintas instansi):
 *  Verbal  (12): Silogisme 4 · Penalaran Induktif 4 · Penalaran Analitis 4
 *  Numerik (15): Berhitung & Deret 7 · Perbandingan Kuantitatif 2–3 variabel 4 · Soal cerita 4
 *  Figural  (8): Serial 2 · Analogi 2 · Penalaran Matriks 3×3 4 (SVG inline)
 * Pola & angka berbeda dari Paket 1–3; kunci tersebar 7 per huruf A–E.
 */

// ---------------------------------------------------------------------------
// Pembangun SVG khusus paket ini
// ---------------------------------------------------------------------------

/** Segi-n (panel 80×80) hitam atau putih. */
const poly = (n: number, black: boolean) => `<polygon points="${polyPoints(40, 42, 28, n)}" fill="${black ? BLACK : WHITE}"/>`

/** Jam: lingkaran dengan satu jarum yang diputar `deg` derajat searah jarum jam (0 = ke atas). */
const clock = (deg: number) =>
  `<circle cx="40" cy="40" r="28"/>` + rot(deg, `<line x1="40" y1="40" x2="40" y2="17" stroke-width="4" stroke-linecap="round"/>`) + `<circle cx="40" cy="40" r="3.5" fill="currentColor" stroke="none"/>`

/** Bangun besar berisi bangun kecil (panel 80×80). */
type Shape = "circle" | "square" | "triangle"
const outer = (s: Shape) =>
  s === "circle" ? `<circle cx="40" cy="40" r="30"/>` : s === "square" ? `<rect x="12" y="12" width="56" height="56"/>` : `<path d="M40 8 L72 68 H8 Z"/>`
const inner = (s: Shape, black: boolean) => {
  const f = black ? BLACK : WHITE
  return s === "circle"
    ? `<circle cx="40" cy="46" r="10" fill="${f}"/>`
    : s === "square"
      ? `<rect x="31" y="37" width="18" height="18" fill="${f}"/>`
      : `<path d="M40 34 L51 55 H29 Z" fill="${f}"/>`
}
const nest = (o: Shape, i: Shape, black = false) => outer(o) + inner(i, black)

// Sel matriks 70×70
const shape70 = (s: Shape, black: boolean) => {
  const f = black ? BLACK : WHITE
  return s === "circle"
    ? `<circle cx="35" cy="35" r="24" fill="${f}"/>`
    : s === "square"
      ? `<rect x="12" y="12" width="46" height="46" fill="${f}"/>`
      : `<path d="M35 10 L60 58 H10 Z" fill="${f}"/>`
}

const dots70 = (n: number, y = 63) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${35 + (i - (n - 1) / 2) * 9}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`).join("")
const ARROW70 = `<path d="M35 9 L48 26 H40 V48 H30 V26 H22 Z" fill="currentColor"/>`
const arrowDots70 = (deg: number, n: number) => rot(deg, ARROW70, 35, 30) + dots70(n)

/** k titik tersusun dalam baris berisi paling banyak 3, berpusat di (cx, cy). */
const dotGrid = (k: number, cx: number, cy: number, gap = 10) => {
  const rows = Math.ceil(k / 3)
  let out = ""
  for (let i = 0; i < k; i++) {
    const r = Math.floor(i / 3)
    const inRow = Math.min(3, k - r * 3)
    out += `<circle cx="${cx + ((i % 3) - (inRow - 1) / 2) * gap}" cy="${cy + (r - (rows - 1) / 2) * gap}" r="3" fill="currentColor" stroke="none"/>`
  }
  return out
}
const circleDots = (n: number) => `<circle cx="35" cy="35" r="27"/>` + dotGrid(n, 35, 35)

const STROKE = { V: `<line x1="35" y1="10" x2="35" y2="60"/>`, H: `<line x1="10" y1="35" x2="60" y2="35"/>`, D1: `<line x1="14" y1="14" x2="56" y2="56"/>`, D2: `<line x1="56" y1="14" x2="14" y2="56"/>` }
const strokes = (...k: (keyof typeof STROKE)[]) => `<rect x="8" y="8" width="54" height="54" stroke-opacity="0.6"/>` + k.map((x) => STROKE[x]).join("")

export const TIU_QUESTIONS: SeedPG[] = [
  // ======================================================= Verbal — Silogisme
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Semua smelter yang beroperasi di Kawasan Industri Teluk memakai pasokan listrik dari pembangkit energi terbarukan. Sebagian smelter pengolah bauksit beroperasi di Kawasan Industri Teluk.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Semua smelter pengolah bauksit memakai pasokan listrik dari pembangkit energi terbarukan",
      "Sebagian smelter yang memakai listrik energi terbarukan tidak mengolah bauksit",
      "Sebagian smelter pengolah bauksit memakai pasokan listrik dari pembangkit energi terbarukan",
      "Semua smelter yang memakai listrik energi terbarukan beroperasi di Kawasan Industri Teluk",
      "Tidak ada smelter pengolah bauksit di luar Kawasan Industri Teluk",
    ],
    key: "C",
    pembahasan:
      "Premis 1: semua smelter di Kawasan Teluk memakai listrik energi terbarukan. Premis 2: sebagian smelter bauksit berada di Kawasan Teluk. Maka, sebagian smelter bauksit (yang berada di Kawasan Teluk) memakai listrik energi terbarukan. Opsi A terlalu luas, D membalik premis 1, dan B serta E tidak dapat dipastikan dari premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Jika cadangan beras pemerintah di bawah 1 juta ton, Bulog melakukan pengadaan dari petani atau pemerintah membuka impor.\nBulan ini cadangan beras pemerintah 0,8 juta ton.\nPemerintah memutuskan tidak membuka impor.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Bulog melakukan pengadaan beras dari petani",
      "Bulog tidak melakukan pengadaan beras",
      "Cadangan beras pemerintah dinyatakan cukup",
      "Pemerintah membuka impor beras secara terbatas",
      "Harga beras di tingkat petani naik",
    ],
    key: "A",
    pembahasan:
      "Cadangan 0,8 juta ton (di bawah 1 juta ton), sehingga dengan modus ponens berlaku: pengadaan dari petani ATAU impor. Karena impor tidak dibuka, dengan silogisme disjungtif disimpulkan Bulog melakukan pengadaan dari petani. Opsi E memuat informasi yang tidak ada dalam premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt: "Pernyataan yang setara (ekuivalen) dengan \"Jika pupuk bersubsidi tersalur tepat waktu, produksi padi tidak turun\" adalah ...",
    options: [
      "Jika pupuk bersubsidi tidak tersalur tepat waktu, produksi padi turun",
      "Jika produksi padi tidak turun, pupuk bersubsidi tersalur tepat waktu",
      "Pupuk bersubsidi tersalur tepat waktu dan produksi padi turun",
      "Jika produksi padi turun, pupuk bersubsidi tidak tersalur tepat waktu",
      "Pupuk bersubsidi tersalur tepat waktu atau produksi padi tidak turun",
    ],
    key: "D",
    pembahasan:
      "Pernyataan p → ¬q setara dengan kontraposisinya q → ¬p: \"Jika produksi padi turun, pupuk bersubsidi tidak tersalur tepat waktu.\" Opsi A adalah invers, B konvers, C negasi, dan E (p ∨ ¬q) tidak setara karena bentuk setara yang benar adalah ¬p ∨ ¬q.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Tidak ada desa penerima program listrik desa yang masih memakai genset sebagai sumber listrik utama.\nSemua desa di Kecamatan Lembah memakai genset sebagai sumber listrik utama.\nSebagian desa di Kecamatan Lembah memiliki koperasi energi.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Semua desa yang memiliki koperasi energi memakai genset",
      "Sebagian desa penerima program listrik desa berada di Kecamatan Lembah",
      "Tidak ada desa yang memiliki koperasi energi yang menerima program listrik desa",
      "Semua desa yang tidak memakai genset adalah penerima program listrik desa",
      "Sebagian desa yang memiliki koperasi energi bukan penerima program listrik desa",
    ],
    key: "E",
    pembahasan:
      "Premis 1 dan 2: semua desa di Kecamatan Lembah memakai genset, sehingga semuanya bukan penerima program. Premis 3: sebagian desa Lembah memiliki koperasi energi. Jadi, sebagian desa yang memiliki koperasi energi (yaitu yang berada di Lembah) bukan penerima program. Opsi C terlalu luas karena desa berkoperasi di luar Lembah tidak diketahui keadaannya; opsi B bertentangan dengan premis.",
  },

  // ======================================================= Verbal — Penalaran Induktif
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Data lima kabupaten penghasil kopi menunjukkan bahwa kabupaten yang memiliki unit sangrai dan pengemasan kopi milik koperasi mencatat kenaikan pendapatan petani 25–40% dalam tiga tahun. Kabupaten yang hanya menjual biji kopi mentah mencatat kenaikan di bawah 5%. Kelima kabupaten memiliki luas kebun dan menghadapi harga biji kopi dunia yang relatif sama.\n\nSimpulan yang paling kuat didukung data tersebut adalah ...",
    options: [
      "Harga kopi dunia akan naik bila semua kabupaten mengolah kopinya sendiri",
      "Pengolahan kopi oleh koperasi berkaitan dengan kenaikan pendapatan petani yang lebih tinggi",
      "Petani di kabupaten tanpa unit pengolahan enggan berinovasi",
      "Luas kebun merupakan faktor utama kenaikan pendapatan petani",
      "Semua komoditas pertanian akan memberi hasil yang sama bila diolah",
    ],
    key: "B",
    pembahasan:
      "Karena luas kebun dan harga dunia relatif sama, perbedaan utama antar-kabupaten adalah ada atau tidaknya pengolahan oleh koperasi. Simpulan yang paling didukung: pengolahan berkaitan dengan kenaikan pendapatan yang lebih tinggi. Opsi D bertentangan dengan data, sedangkan A, C, dan E melampaui data (generalisasi berlebihan atau dugaan tanpa dasar).",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Produksi jagung sebuah kabupaten naik 35% pada tahun setelah program bantuan benih hibrida dijalankan. Kepala dinas menyimpulkan bahwa program bantuan benih adalah penyebab utama kenaikan produksi tersebut.\n\nPernyataan yang paling melemahkan simpulan kepala dinas adalah ...",
    options: [
      "Pada tahun yang sama, curah hujan jauh lebih baik dan luas tanam jagung bertambah 30% karena pembukaan lahan baru",
      "Petani penerima benih menyatakan puas dengan kualitas benih",
      "Program serupa di kabupaten lain juga diikuti kenaikan produksi",
      "Harga jagung di pasar naik sedikit pada tahun tersebut",
      "Benih hibrida memiliki daya tumbuh lebih tinggi daripada benih lokal",
    ],
    key: "A",
    pembahasan:
      "Simpulan sebab-akibat melemah bila ada penjelasan lain yang dapat menjelaskan hasil yang sama. Bertambahnya luas tanam 30% ditambah cuaca yang lebih baik hampir menjelaskan seluruh kenaikan 35% tanpa peran benih. Opsi C dan E justru memperkuat, B tidak relevan dengan produksi, dan D pengaruhnya lemah.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Dalam tiga tahun, kapasitas pembangkit listrik tenaga surya atap di gedung pemerintah provinsi bertambah dari 2 MW menjadi 9 MW. Pada periode yang sama, total tagihan listrik gedung pemerintah turun 18%, padahal jumlah gedung bertambah. Namun, gedung yang panel suryanya tidak dirawat berkala hanya menghemat sepertiga dari penghematan gedung yang dirawat.\n\nSimpulan yang paling tepat adalah ...",
    options: [
      "Panel surya atap tidak efektif menurunkan tagihan listrik",
      "Bertambahnya jumlah gedung menyebabkan tagihan listrik turun",
      "Semua gedung pemerintah provinsi sudah memakai panel surya atap",
      "Penghematan listrik hanya ditentukan oleh luas atap gedung",
      "Besarnya penghematan dari panel surya atap dipengaruhi oleh perawatan berkala",
    ],
    key: "E",
    pembahasan:
      "Perbandingan gedung yang dirawat dan tidak dirawat menunjukkan bahwa perawatan memengaruhi besarnya penghematan. Opsi A bertentangan dengan data (tagihan turun), B membalik hubungan sebab-akibat, sedangkan C dan D tidak didukung teks.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Argumen: \"Kantin instansi pemerintah sebaiknya diwajibkan membeli sayur dari petani lokal karena kebijakan itu meningkatkan pendapatan petani tanpa menaikkan biaya makan pegawai.\"\n\nPernyataan yang paling memperkuat argumen tersebut adalah ...",
    options: [
      "Sebagian pegawai lebih menyukai sayur dari pemasok besar",
      "Sebagian petani lokal belum memiliki sertifikat keamanan pangan",
      "Uji coba di tiga instansi menunjukkan harga sayur petani lokal setara dengan pemasok sebelumnya dan omzet petani mitra naik 20%",
      "Kantin instansi hanya buka pada hari kerja",
      "Pendapatan petani dipengaruhi oleh banyak faktor",
    ],
    key: "C",
    pembahasan:
      "Argumen memuat dua klaim: pendapatan petani naik dan biaya makan tidak naik. Hasil uji coba pada opsi C mendukung keduanya sekaligus. Opsi A dan B cenderung melemahkan, sedangkan D dan E tidak relevan.",
  },

  // ======================================================= Verbal — Penalaran Analitis
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Enam instansi K, L, M, N, O, dan P memaparkan program secara bergantian dalam rapat sinergi, masing-masing satu kali.\n• P memaparkan pertama.\n• L memaparkan tepat sebelum M.\n• K memaparkan setelah M.\n• O memaparkan sebelum K.\n• N dan O tidak memaparkan secara berurutan.\n\nJika N memaparkan di urutan kedua, instansi yang memaparkan di urutan kelima adalah ...",
    options: ["K", "L", "M", "O", "N"],
    key: "D",
    pembahasan:
      "P = 1, N = 2. Urutan 3–6 diisi L, M, K, O dengan L–M berurutan. Jika L–M di 3–4, maka O dan K di 5–6; karena O sebelum K, O = 5 dan K = 6 (O tidak bersebelahan dengan N). Jika L–M di 4–5, K harus di 6 sehingga O di 3, padahal O bersebelahan dengan N (gugur). L–M di 5–6 gugur karena K harus setelah M. Urutan: P, N, L, M, O, K; urutan kelima adalah O.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 2,
    prompt:
      "Lima petugas, yaitu Aldi, Banu, Citra, Dewi, dan Eka, ditugaskan memeriksa stok pangan di lima lokasi berbeda: gudang Bulog, pasar induk, penggilingan, pelabuhan, dan pasar desa.\n• Aldi tidak bertugas di pasar induk maupun pasar desa.\n• Citra bertugas di pelabuhan atau penggilingan.\n• Dewi bertugas di pasar induk.\n• Banu tidak bertugas di gudang Bulog maupun penggilingan.\n• Eka tidak bertugas di pelabuhan.\n\nJika Eka bertugas di pasar desa, petugas yang bertugas di gudang Bulog adalah ...",
    options: ["Aldi", "Banu", "Citra", "Eka", "Dewi"],
    key: "A",
    pembahasan:
      "Dewi di pasar induk dan Eka di pasar desa. Banu tidak di gudang Bulog atau penggilingan, sehingga Banu di pelabuhan. Citra di pelabuhan atau penggilingan; pelabuhan sudah terisi, sehingga Citra di penggilingan. Lokasi yang tersisa, gudang Bulog, diisi Aldi.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Lima desa P, Q, R, S, dan T menerima dana ketahanan pangan dengan jumlah berbeda-beda.\n• Dana P lebih besar daripada Q.\n• Dana R lebih kecil daripada Q, tetapi lebih besar daripada S.\n• Dana T lebih kecil daripada P.\n\nPernyataan yang pasti benar adalah ...",
    options: [
      "Desa T menerima dana terkecil",
      "Dana Q lebih besar daripada dana T",
      "Desa R berada di urutan ketiga terbesar",
      "Desa P menerima dana terbesar",
      "Desa S menerima dana terkecil",
    ],
    key: "D",
    pembahasan:
      "Dari syarat diperoleh P > Q > R > S dan P > T. P lebih besar daripada semua desa lain, sehingga P pasti terbesar. Posisi T tidak dapat dipastikan (bisa di antara P dan Q, di antara R dan S, atau terkecil), sehingga opsi A, B, C, dan E belum tentu benar.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Rapat tim sinergi berlangsung Senin–Jumat. Setiap hari dipimpin satu instansi berbeda: Bappeda, Dinas Pertanian, Dinas ESDM, Dinas Perindustrian, dan Dinas Perdagangan.\n• Dinas ESDM memimpin sehari setelah Dinas Pertanian.\n• Bappeda tidak memimpin pada hari Senin.\n• Dinas Perdagangan memimpin pada hari Kamis.\n• Dinas Perindustrian memimpin sebelum Bappeda.\n\nInstansi yang pasti memimpin rapat hari Jumat adalah ...",
    options: ["Dinas Pertanian", "Dinas ESDM", "Bappeda", "Dinas Perindustrian", "Dinas Perdagangan"],
    key: "C",
    pembahasan:
      "Kamis = Perdagangan, sehingga pasangan Pertanian–ESDM hanya mungkin Senin–Selasa atau Selasa–Rabu. (1) Senin–Selasa: Rabu dan Jumat untuk Perindustrian dan Bappeda; Perindustrian sebelum Bappeda, maka Bappeda Jumat. (2) Selasa–Rabu: Senin dan Jumat tersisa; Bappeda tidak Senin, maka Bappeda Jumat. Pada kedua kemungkinan, Jumat dipimpin Bappeda.",
  },

  // ======================================================= Numerik — Berhitung Cepat
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 1,
    prompt: "Nilai dari 12,5% × 368 + 0,375 × 64 − 3/8 × 96 adalah ...",
    options: ["30", "32", "36", "38", "34"],
    key: "E",
    pembahasan: "12,5% × 368 = 368 : 8 = 46. 0,375 × 64 = 3/8 × 64 = 24. 3/8 × 96 = 36. Hasil: 46 + 24 − 36 = 34.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Nilai dari √2,25 + ∛0,125 × 1,6 − (0,2)² adalah ...",
    options: ["2,24", "2,26", "2,30", "3,16", "2,34"],
    key: "B",
    pembahasan: "√2,25 = 1,5; ∛0,125 = 0,5, sehingga 0,5 × 1,6 = 0,8; (0,2)² = 0,04. Hasil: 1,5 + 0,8 − 0,04 = 2,26 (perkalian dikerjakan sebelum penjumlahan).",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Jika 3x − 2y = 13 dan x + 4y = −5, nilai 2x + y adalah ...",
    options: ["5", "8", "4", "2", "−4"],
    key: "C",
    pembahasan: "Dari persamaan kedua, x = −5 − 4y. Substitusi: 3(−5 − 4y) − 2y = 13 → −15 − 14y = 13 → y = −2, sehingga x = −5 + 8 = 3. Nilai 2x + y = 6 − 2 = 4.",
  },

  // ======================================================= Numerik — Deret Angka
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "3, 4, 8, 17, 33, 58, ...\n\nBilangan berikutnya adalah ...",
    options: ["90", "94", "92", "96", "83"],
    key: "B",
    pembahasan: "Selisih antarsuku adalah bilangan kuadrat: +1, +4, +9, +16, +25, sehingga berikutnya +36. Jadi, 58 + 36 = 94.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "5, 80, 8, 40, 12, 20, 17, 10, ..., ...\n\nDua bilangan berikutnya adalah ...",
    options: ["22 dan 5", "23 dan 8", "22 dan 4", "23 dan 5", "24 dan 5"],
    key: "D",
    pembahasan: "Deret bertingkat dua. Suku ganjil: 5, 8, 12, 17 (selisih +3, +4, +5), sehingga berikutnya 17 + 6 = 23. Suku genap: 80, 40, 20, 10 (dibagi 2), sehingga berikutnya 5.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "2, 3, 7, 22, 89, ...\n\nBilangan berikutnya adalah ...",
    options: ["446", "445", "456", "534", "447"],
    key: "A",
    pembahasan: "Polanya: suku × n + 1 dengan n bertambah: 2 × 1 + 1 = 3, 3 × 2 + 1 = 7, 7 × 3 + 1 = 22, 22 × 4 + 1 = 89. Berikutnya 89 × 5 + 1 = 446.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "1, 4, 6, 11, 18, 30, ...\n\nBilangan berikutnya adalah ...",
    options: ["48", "47", "50", "52", "49"],
    key: "E",
    pembahasan: "Setiap suku sama dengan jumlah dua suku sebelumnya ditambah 1: 1 + 4 + 1 = 6, 4 + 6 + 1 = 11, 6 + 11 + 1 = 18, 11 + 18 + 1 = 30. Berikutnya 18 + 30 + 1 = 49.",
  },

  // ======================================================= Numerik — Perbandingan Kuantitatif
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 2,
    prompt: "P = 7/9 dari 81\nQ = 64% dari 98\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: ["P < Q", "P = Q", "P > Q", "P + Q = 126", "Hubungan P dan Q tidak dapat ditentukan"],
    key: "C",
    pembahasan: "P = 7/9 × 81 = 63. Q = 0,64 × 98 = 62,72. Jadi, P > Q. P + Q = 125,72, bukan 126.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 3,
    prompt: "x memenuhi x² − 5x + 6 = 0\ny = 2,5\n\nHubungan yang tepat antara x dan y adalah ...",
    options: ["x > y", "x < y", "x = y", "x ≥ y", "Hubungan x dan y tidak dapat ditentukan"],
    key: "E",
    pembahasan: "x² − 5x + 6 = (x − 2)(x − 3) = 0, sehingga x = 2 atau x = 3. Jika x = 2, maka x < y; jika x = 3, maka x > y. Karena hasilnya bergantung pada nilai x, hubungannya tidak dapat ditentukan.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 2,
    prompt: "P = rata-rata dari 18, 24, dan 33\nQ = 25% dari 96\nR = √576\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P = Q = R", "P > Q = R", "P < Q < R", "Q > R > P", "P = R > Q"],
    key: "B",
    pembahasan: "P = (18 + 24 + 33) : 3 = 75 : 3 = 25. Q = 0,25 × 96 = 24. R = √576 = 24. Jadi, P > Q = R.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt: "a dan b bilangan bulat positif dengan a + b = 10 dan a > b.\nP = a\nQ = b + 4\nR = 7\n\nPernyataan yang pasti benar adalah ...",
    options: ["P > R", "Q > R", "P > Q", "P + Q = 2R", "P = R"],
    key: "D",
    pembahasan:
      "Pasangan yang mungkin: (a, b) = (6, 4), (7, 3), (8, 2), (9, 1), sehingga P ∈ {6, 7, 8, 9} dan Q ∈ {8, 7, 6, 5}. Hubungan P–R, Q–R, dan P–Q berubah-ubah, misalnya (6, 4) memberi P < R dan P < Q. Namun, P + Q = a + b + 4 = 14 = 2R selalu berlaku.",
  },

  // ======================================================= Numerik — Soal Cerita
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Pembangkit listrik tenaga surya sebuah desa menghasilkan 1.200 kWh per bulan. Sebanyak 45% dipakai rumah tangga, 1/3 dari sisanya untuk penerangan jalan, dan sisanya untuk pompa irigasi. Jika setiap kWh setara penghematan Rp1.500, nilai listrik untuk pompa irigasi per bulan adalah ...",
    options: ["Rp660.000", "Rp440.000", "Rp330.000", "Rp990.000", "Rp720.000"],
    key: "A",
    pembahasan: "Rumah tangga: 45% × 1.200 = 540 kWh; sisa 660 kWh. Penerangan jalan: 1/3 × 660 = 220 kWh. Pompa irigasi: 660 − 220 = 440 kWh × Rp1.500 = Rp660.000.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Saluran irigasi dapat diselesaikan tim A dalam 12 hari atau tim B dalam 18 hari. Kedua tim mulai bekerja bersama, tetapi setelah 4 hari tim A dipindahkan ke proyek lain dan sisa pekerjaan diselesaikan tim B sendiri. Lama seluruh pekerjaan selesai sejak awal adalah ...",
    options: ["10 hari", "11 hari", "14 hari", "12 hari", "13 hari"],
    key: "D",
    pembahasan: "Kecepatan bersama = 1/12 + 1/18 = 5/36 per hari. Dalam 4 hari: 20/36 = 5/9 pekerjaan. Sisa 4/9 dikerjakan B: (4/9) : (1/18) = 8 hari. Total 4 + 8 = 12 hari.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Satu ton biji kakao mentah dijual Rp40 juta. Jika diolah, 1 ton biji menghasilkan 0,8 ton bubuk kakao yang dijual Rp85 juta per ton, dengan biaya pengolahan Rp18 juta per ton biji. Persentase kenaikan pendapatan bersih per ton biji setelah diolah dibandingkan dengan dijual mentah adalah ...",
    options: ["20%", "30%", "25%", "70%", "112,5%"],
    key: "C",
    pembahasan: "Jika diolah: 0,8 × Rp85 juta = Rp68 juta, dikurangi biaya Rp18 juta = Rp50 juta. Kenaikan dibandingkan Rp40 juta = Rp10 juta, yaitu 10/40 × 100% = 25%.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Rata-rata produktivitas padi 8 kelompok tani adalah 6,5 ton/ha. Setelah dua kelompok tani baru bergabung, rata-ratanya menjadi 6,8 ton/ha. Jika produktivitas salah satu kelompok baru 7,6 ton/ha, produktivitas kelompok baru yang lain adalah ...",
    options: ["8,0 ton/ha", "8,4 ton/ha", "8,6 ton/ha", "7,8 ton/ha", "9,0 ton/ha"],
    key: "B",
    pembahasan: "Jumlah awal = 8 × 6,5 = 52. Jumlah baru = 10 × 6,8 = 68. Dua kelompok baru berjumlah 68 − 52 = 16, sehingga kelompok yang lain = 16 − 7,6 = 8,4 ton/ha.",
  },

  // ======================================================= Figural — Serial
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 2,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([poly(3, true), poly(4, false), poly(5, true), poly(6, false), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(poly(7, false)), panel(poly(6, true)), panel(poly(8, true)), panel(poly(5, false)), panel(poly(7, true))],
    key: "E",
    pembahasan:
      "Dua pola berjalan bersamaan: jumlah sisi bertambah satu (3, 4, 5, 6 → 7) dan warna berselang-seling hitam–putih (hitam, putih, hitam, putih → hitam). Gambar berikutnya adalah segi tujuh berwarna hitam.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 3,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([clock(0), clock(45), clock(135), clock(270), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(clock(90)), panel(clock(0)), panel(clock(180)), panel(clock(315)), panel(clock(270))],
    key: "A",
    pembahasan:
      "Jarum berputar searah jarum jam dengan besar putaran yang terus bertambah: +45°, +90°, +135°, sehingga berikutnya +180°. Dari 270° (menghadap kiri) diputar 180° menjadi 450° = 90°, yaitu menghadap ke kanan.",
  },

  // ======================================================= Figural — Analogi
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 3,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([
      grid3([
        [0, 0],
        [1, 0],
        [2, 1],
      ]),
      { sep: ":" },
      grid3([
        [0, 2],
        [1, 2],
        [2, 1],
      ]),
      { sep: "=" },
      grid3([
        [0, 0],
        [0, 1],
        [2, 2],
      ]),
      { sep: ":" },
      QUESTION,
    ])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [
      panel(
        grid3([
          [2, 0],
          [2, 1],
          [0, 2],
        ])
      ),
      panel(
        grid3([
          [0, 2],
          [0, 1],
          [2, 0],
        ])
      ),
      panel(
        grid3([
          [0, 2],
          [1, 2],
          [2, 0],
        ])
      ),
      panel(
        grid3([
          [0, 0],
          [0, 1],
          [2, 2],
        ])
      ),
      panel(
        grid3([
          [0, 2],
          [0, 1],
        ])
      ),
    ],
    key: "B",
    pembahasan:
      "Gambar kedua adalah pencerminan gambar pertama terhadap sumbu tegak (kiri ↔ kanan): kolom kiri pindah ke kanan, kolom tengah tetap. Rotasi 90° atau 180° tidak menghasilkan gambar kedua. Cerminkan gambar ketiga: (kiri atas, tengah atas, kanan bawah) menjadi (kanan atas, tengah atas, kiri bawah).",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([nest("circle", "square"), { sep: ":" }, nest("square", "circle"), { sep: "=" }, nest("triangle", "circle"), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(nest("triangle", "circle")), panel(nest("circle", "square")), panel(nest("square", "triangle")), panel(nest("circle", "triangle", true)), panel(nest("circle", "triangle"))],
    key: "E",
    pembahasan:
      "Bangun luar dan bangun dalam bertukar tempat: lingkaran berisi persegi menjadi persegi berisi lingkaran. Warna tidak berubah. Segitiga berisi lingkaran menjadi lingkaran berisi segitiga putih.",
  },

  // ======================================================= Figural — Penalaran Matriks 3×3
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      shape70("circle", true),
      shape70("square", false),
      shape70("triangle", false),
      shape70("square", false),
      shape70("triangle", true),
      shape70("circle", false),
      shape70("triangle", false),
      shape70("circle", false),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(shape70("square", false)), mPanel(shape70("circle", true)), mPanel(shape70("triangle", true)), mPanel(shape70("square", true)), mPanel(shape70("triangle", false))],
    key: "D",
    pembahasan:
      "Lapisan bentuk: setiap baris memuat lingkaran, persegi, dan segitiga masing-masing sekali, sehingga baris ketiga kurang persegi. Lapisan warna: setiap baris dan setiap kolom memuat tepat satu bangun hitam pada posisi diagonal (kolom 1, 2, lalu 3). Jawabannya persegi hitam.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      arrowDots70(0, 1),
      arrowDots70(90, 1),
      arrowDots70(180, 1),
      arrowDots70(90, 2),
      arrowDots70(180, 2),
      arrowDots70(270, 2),
      arrowDots70(180, 3),
      arrowDots70(270, 3),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(arrowDots70(0, 3)), mPanel(arrowDots70(270, 3)), mPanel(arrowDots70(0, 2)), mPanel(arrowDots70(180, 3)), mPanel(arrowDots70(90, 3))],
    key: "A",
    pembahasan:
      "Dua lapisan pola. Arah panah: dalam satu baris berputar 90° searah jarum jam dari kolom ke kolom, dan setiap baris dimulai 90° lebih jauh (atas, kanan, bawah). Baris ketiga: bawah → kiri → atas. Jumlah titik ditentukan oleh baris: baris ketiga memuat 3 titik. Jawabannya panah ke atas dengan 3 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([circleDots(5), circleDots(2), circleDots(3), circleDots(6), circleDots(4), circleDots(2), circleDots(7), circleDots(3), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(circleDots(10)), mPanel(circleDots(3)), mPanel(circleDots(4)), mPanel(circleDots(5)), mPanel(circleDots(6))],
    key: "C",
    pembahasan:
      "Jumlah titik kolom ketiga sama dengan selisih kolom pertama dan kolom kedua: 5 − 2 = 3 dan 6 − 4 = 2. Aturan penjumlahan gugur (5 + 2 ≠ 3). Baris ketiga: 7 − 3 = 4 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([strokes("V", "H"), strokes("H", "D1"), strokes("V", "D1"), strokes("H", "D2"), strokes("D2", "D1"), strokes("H", "D1"), strokes("V", "D2"), strokes("V", "H"), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(strokes("V", "H", "D2")), mPanel(strokes("H", "D2")), mPanel(strokes("V")), mPanel(strokes("H")), mPanel(strokes("V", "D2"))],
    key: "B",
    pembahasan:
      "Kolom ketiga dibentuk dengan menumpuk kolom pertama dan kedua, lalu garis yang muncul di keduanya dihapus. Baris 1: (tegak, mendatar) + (mendatar, diagonal) → tegak + diagonal. Aturan gabungan biasa gugur karena garis mendatar hilang. Baris 3: (tegak, diagonal kanan atas–kiri bawah) + (tegak, mendatar) → mendatar + diagonal kanan atas–kiri bawah.",
  },
]
