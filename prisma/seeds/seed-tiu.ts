import type { SeedPG } from "./types"

/**
 * 35 soal HOTS Tes Intelegensia Umum (TIU) — kisi-kisi SKD CPNS 2026:
 *  Verbal  (12): Silogisme 4 · Penalaran Induktif 4 (pengganti analogi kata) · Penalaran Analitis 4
 *  Numerik (14): Berhitung cepat 3 · Deret 4 · Perbandingan Kuantitatif 4 (2 & 3 data) · Soal cerita 3
 *  Figural  (9): Analogi gambar 3 · Ketidaksamaan/serial 3 · Penalaran Matriks 3×3 3
 * Gambar figural dibangun dari fungsi di bawah (SVG inline, currentColor, viewBox) agar presisi.
 */

// ---------------------------------------------------------------------------
// Pembangun SVG
// ---------------------------------------------------------------------------

const BLACK = "currentColor"
const WHITE = "none"

const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${body}</svg>`

const text = (x: number, y: number, s: string, size = 22) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-family="sans-serif" font-weight="bold" text-anchor="middle" dominant-baseline="middle" fill="currentColor" stroke="none">${s}</text>`

const frame = (size = 80) => `<rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="6" stroke-opacity="0.35"/>`

/** Satu panel 80×80 sebagai opsi. */
const panel = (inner: string) => svg(80, 80, frame() + inner)

/** Deret panel 80×80 dengan teks pemisah, mis. analogi "A : B = C : ?". */
function strip(items: (string | { sep: string })[]) {
  let x = 0
  let body = ""
  for (const it of items) {
    if (typeof it === "string") {
      body += `<g transform="translate(${x} 0)">${frame()}${it}</g>`
      x += 88
    } else {
      body += text(x + 10, 40, it.sep, 24)
      x += 20
    }
  }
  return svg(x - 8, 80, body)
}

const QUESTION = text(40, 42, "?", 34)
const rot = (deg: number, inner: string, cx = 40, cy = 40) => (deg % 360 === 0 ? inner : `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`)

const arrow = (fill: string) => `<path d="M40 14 L58 36 H47 V66 H33 V36 H22 Z" fill="${fill}"/>`
const triangle = (fill: string) => `<polygon points="40,14 66,62 14,62" fill="${fill}"/>`
const smallArrow = `<path d="M40 22 L50 36 H44 V56 H36 V36 H30 Z" fill="currentColor"/>`

const hexPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(" ")
const polyPoints = (cx: number, cy: number, r: number, n: number) =>
  Array.from({ length: n }, (_, k) => {
    const a = -Math.PI / 2 + ((2 * Math.PI) / n) * k
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(" ")

const dots = (n: number, y = 46, spacing = 9) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${40 + (i - (n - 1) / 2) * spacing}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`).join("")

/** Kisi 3×3 kecil di panel 80×80 dengan sel terarsir [baris, kolom]. */
const grid3 = (shaded: [number, number][]) => {
  let body = ""
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const on = shaded.some(([sr, sc]) => sr === r && sc === c)
      body += `<rect x="${10 + 20 * c}" y="${10 + 20 * r}" width="20" height="20" fill="${on ? BLACK : WHITE}"/>`
    }
  return body
}

/** Matriks 3×3 sel 70×70; sel terakhir ditandai "?". */
function matrix(cells: string[]) {
  let body = ""
  cells.forEach((c, i) => {
    const x = (i % 3) * 76
    const y = Math.floor(i / 3) * 76
    body += `<g transform="translate(${x} ${y})"><rect x="1" y="1" width="68" height="68" rx="5" stroke-opacity="0.35"/>${i === 8 ? text(35, 37, "?", 30) : c}</g>`
  })
  return svg(222, 222, body)
}
const mPanel = (inner: string) => svg(70, 70, `<rect x="1" y="1" width="68" height="68" rx="5" stroke-opacity="0.35"/>${inner}`)

// Matriks 1 — bentuk kecil berjumlah n (cell 70×70)
type Small = "circle" | "square" | "triangle"
const smallShape = (s: Small, cx: number, cy: number) =>
  s === "circle"
    ? `<circle cx="${cx}" cy="${cy}" r="7" fill="currentColor"/>`
    : s === "square"
      ? `<rect x="${cx - 7}" y="${cy - 7}" width="14" height="14" fill="currentColor"/>`
      : `<polygon points="${cx},${cy - 8} ${cx + 8},${cy + 7} ${cx - 8},${cy + 7}" fill="currentColor"/>`
const shapesRow = (s: Small, n: number) => Array.from({ length: n }, (_, i) => smallShape(s, 35 + (i - (n - 1) / 2) * 20, 35)).join("")
const M1_SHAPES: Small[] = ["circle", "square", "triangle"]
const m1Cell = (r: number, c: number) => shapesRow(M1_SHAPES[(r + c) % 3], c + 1)

// Matriks 2 — garis XOR (cell 70×70)
type Seg = "top" | "bottom" | "left" | "right" | "d1" | "d2"
const SEG: Record<Seg, string> = {
  top: "M12 12 H58",
  bottom: "M12 58 H58",
  left: "M12 12 V58",
  right: "M58 12 V58",
  d1: "M12 12 L58 58",
  d2: "M58 12 L12 58",
}
const lines = (segs: Seg[]) => `<path d="${segs.map((s) => SEG[s]).join(" ")}" stroke-width="3" stroke-linecap="round"/>`

// Matriks 3 — panah berputar + titik (cell 70×70)
const m3Cell = (deg: number, n: number) =>
  `<g transform="rotate(${deg} 35 28)"><path d="M35 12 L44 25 H39 V42 H31 V25 H26 Z" fill="currentColor"/></g>` +
  Array.from({ length: n }, (_, i) => `<circle cx="${35 + (i - (n - 1) / 2) * 11}" cy="58" r="3.5" fill="currentColor" stroke="none"/>`).join("")

// Huruf "F" asimetris (untuk soal cermin vs rotasi)
const F_SHAPE = `<path d="M32 18 V62 M32 18 H56 M32 38 H50" stroke-width="5" stroke-linecap="round"/>`
const fShape = (deg: number, mirrored = false) =>
  `<g transform="rotate(${deg} 44 40)">${mirrored ? `<g transform="translate(88 0) scale(-1 1)">${F_SHAPE}</g>` : F_SHAPE}</g>`

const CORNERS: [number, number][] = [
  [18, 18],
  [62, 18],
  [62, 62],
  [18, 62],
]
const serialCell = (corner: number, deg: number) =>
  `<circle cx="${CORNERS[corner][0]}" cy="${CORNERS[corner][1]}" r="6" fill="currentColor" stroke="none"/>` + rot(deg, smallArrow)

// ---------------------------------------------------------------------------
// Soal
// ---------------------------------------------------------------------------

const PK_OPTIONS: [string, string, string, string, string] = ["P > Q", "P < Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan", "P = 2Q"]

export const TIU_QUESTIONS: SeedPG[] = [
  // ======================================================= VERBAL — Silogisme
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Semua pegawai yang lulus uji kompetensi memperoleh sertifikat.\nSebagian pegawai bagian keuangan tidak memperoleh sertifikat.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Semua pegawai bagian keuangan tidak lulus uji kompetensi",
      "Sebagian pegawai bagian keuangan lulus uji kompetensi",
      "Sebagian pegawai bagian keuangan tidak lulus uji kompetensi",
      "Semua pegawai yang tidak lulus uji kompetensi berada di bagian keuangan",
      "Tidak dapat ditarik simpulan",
    ],
    key: "C",
    pembahasan:
      "Premis 1: Lulus → Sertifikat. Kontraposisinya: tidak bersertifikat → tidak lulus. Premis 2 menyatakan sebagian pegawai keuangan tidak bersertifikat, maka sebagian pegawai keuangan itu tidak lulus uji kompetensi. Opsi A terlalu luas (\"semua\"), sedangkan B tidak dapat dipastikan dari premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Jika hujan turun deras, jalan protokol tergenang.\nJika jalan protokol tergenang, bus kota terlambat.\nHari ini bus kota tidak terlambat.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Jalan protokol tergenang, tetapi bus kota tidak terlambat",
      "Hujan turun deras, tetapi jalan protokol tidak tergenang",
      "Bus kota tidak terlambat karena jalan protokol kering",
      "Hari ini hujan tidak turun deras",
      "Tidak dapat ditarik simpulan",
    ],
    key: "D",
    pembahasan:
      "Premis 1 dan 2 membentuk silogisme hipotetis: hujan deras → bus terlambat. Dengan modus tollens, karena bus tidak terlambat, maka hujan tidak turun deras. Opsi C menambahkan sebab yang tidak dinyatakan premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 2,
    prompt:
      "Tidak ada aplikasi layanan pemerintah yang tidak terenkripsi.\nSebagian aplikasi di ponsel Dina adalah aplikasi layanan pemerintah.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Semua aplikasi di ponsel Dina terenkripsi",
      "Sebagian aplikasi di ponsel Dina terenkripsi",
      "Sebagian aplikasi di ponsel Dina tidak terenkripsi",
      "Semua aplikasi yang terenkripsi adalah aplikasi layanan pemerintah",
      "Tidak ada aplikasi di ponsel Dina yang terenkripsi",
    ],
    key: "B",
    pembahasan:
      "\"Tidak ada aplikasi pemerintah yang tidak terenkripsi\" setara dengan \"semua aplikasi pemerintah terenkripsi\". Karena sebagian aplikasi Dina adalah aplikasi pemerintah, sebagian aplikasi Dina pasti terenkripsi. Opsi C mungkin benar, tetapi tidak dapat dipastikan dari premis.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Semua dokumen rahasia disimpan di server internal.\nTidak ada berkas yang diunggah ke awan publik yang disimpan di server internal.\nSebagian berkas laporan diunggah ke awan publik.\n\nSimpulan yang tepat adalah ...",
    options: [
      "Sebagian berkas laporan adalah dokumen rahasia",
      "Semua berkas laporan bukan dokumen rahasia",
      "Sebagian berkas laporan disimpan di server internal",
      "Sebagian dokumen rahasia diunggah ke awan publik",
      "Sebagian berkas laporan bukan dokumen rahasia",
    ],
    key: "E",
    pembahasan:
      "Berkas laporan yang diunggah ke awan publik tidak disimpan di server internal (premis 2). Karena semua dokumen rahasia disimpan di server internal (premis 1), berkas yang tidak berada di server internal pasti bukan dokumen rahasia. Jadi sebagian berkas laporan (yang diunggah ke awan publik) bukan dokumen rahasia. Opsi B terlalu luas, dan opsi C tidak dapat dipastikan.",
  },
  // ======================================================= VERBAL — Penalaran Induktif
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Selama enam bulan, lima kantor kecamatan dengan jumlah pegawai dan pengunjung yang relatif sama diamati. Tiga kantor yang menerapkan antrean daring mencatat rata-rata waktu tunggu 15 menit, sedangkan dua kantor tanpa antrean daring mencatat rata-rata 55 menit.\n\nSimpulan yang paling tepat berdasarkan data tersebut adalah ...",
    options: [
      "Penerapan antrean daring cenderung berkaitan dengan waktu tunggu yang lebih singkat di kantor-kantor tersebut",
      "Antrean daring pasti memangkas waktu tunggu di seluruh kantor pemerintah di Indonesia",
      "Kantor tanpa antrean daring memiliki pegawai yang malas",
      "Waktu tunggu akan menjadi nol apabila semua kantor menerapkan antrean daring",
      "Antrean daring tidak berpengaruh terhadap waktu tunggu",
    ],
    key: "A",
    pembahasan:
      "Penalaran induktif menarik simpulan umum secara proporsional dari data yang tersedia. Data hanya mencakup lima kantor yang sebanding, sehingga simpulan paling kuat adalah kecenderungan pada kantor-kantor tersebut. Opsi B menggeneralisasi berlebihan, C menambahkan sebab yang tidak diamati, D tidak masuk akal, dan E bertentangan dengan data.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Sejak program pelatihan literasi digital bagi UMKM dimulai di Kota X, penjualan daring UMKM peserta naik 40% dalam setahun. Dinas menyimpulkan bahwa pelatihan tersebut efektif meningkatkan penjualan daring.\n\nPernyataan yang paling MEMPERKUAT simpulan dinas adalah ...",
    options: [
      "Penjualan daring secara nasional naik 38% pada periode yang sama",
      "Pelatihan diselenggarakan secara gratis",
      "UMKM sejenis di Kota X yang tidak mengikuti pelatihan hanya mengalami kenaikan penjualan daring 5% pada periode yang sama",
      "Sebagian peserta sudah memiliki toko daring sebelum pelatihan",
      "Peserta menyatakan puas terhadap materi pelatihan",
    ],
    key: "C",
    pembahasan:
      "Simpulan sebab-akibat diperkuat dengan pembanding (kelompok kontrol): UMKM sejenis tanpa pelatihan hanya naik 5%, sehingga selisih kenaikan dapat dikaitkan dengan pelatihan. Opsi A justru melemahkan karena kenaikan nasional hampir sama; opsi B, D, dan E tidak relevan dengan hubungan sebab-akibat.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Pemerintah kota menyimpulkan bahwa pemasangan lampu jalan tenaga surya menurunkan angka kejahatan, karena setelah lampu dipasang di Jalan Melati, laporan kejahatan di jalan itu turun 30%.\n\nPernyataan yang paling MELEMAHKAN simpulan tersebut adalah ...",
    options: [
      "Lampu tenaga surya lebih hemat energi daripada lampu konvensional",
      "Warga Jalan Melati merasa lebih nyaman berjalan pada malam hari",
      "Biaya pemasangan lampu ditanggung sepenuhnya oleh APBD",
      "Pada bulan yang sama, kepolisian menambah patroli malam rutin di seluruh ruas Jalan Melati",
      "Lampu tenaga surya juga dipasang di taman kota",
    ],
    key: "D",
    pembahasan:
      "Simpulan dilemahkan oleh adanya penjelasan alternatif yang terjadi bersamaan: penambahan patroli polisi dapat menjadi penyebab penurunan kejahatan. Opsi lain tidak menyentuh hubungan sebab-akibat antara lampu dan kejahatan (B bahkan sedikit mendukung).",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 2,
    prompt:
      "Hasil pengamatan di sebuah kelas pelatihan:\n• Ani rutin berlatih soal setiap hari dan skornya tinggi.\n• Budi rutin berlatih soal setiap hari dan skornya tinggi.\n• Citra rutin berlatih soal setiap hari dan skornya tinggi.\n• Dodi jarang berlatih soal dan skornya rendah.\n\nGeneralisasi yang paling tepat adalah ...",
    options: [
      "Semua peserta yang skornya tinggi pasti rutin berlatih soal setiap hari",
      "Peserta yang rutin berlatih soal cenderung memperoleh skor tinggi",
      "Dodi tidak akan pernah memperoleh skor tinggi",
      "Skor tinggi hanya ditentukan oleh latihan soal",
      "Peserta yang jarang berlatih pasti gagal dalam seleksi",
    ],
    key: "B",
    pembahasan:
      "Generalisasi induktif yang sahih bersifat probabilistik dan sejalan dengan arah data: peserta yang rutin berlatih cenderung memperoleh skor tinggi. Opsi A membalik hubungan, sementara C, D, dan E menyimpulkan secara mutlak dari sampel yang kecil.",
  },
  // ======================================================= VERBAL — Penalaran Analitis
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Lima pegawai — P, Q, R, S, dan T — masing-masing mempresentasikan laporan pada hari yang berbeda dari Senin sampai Jumat, dengan ketentuan:\n• Q presentasi sebelum R.\n• S presentasi tepat sehari setelah P.\n• T tidak presentasi pada hari Senin maupun Jumat.\n• R tidak presentasi pada hari Jumat.\n\nPernyataan yang PASTI benar adalah ...",
    options: [
      "T presentasi pada hari Rabu",
      "R presentasi pada hari Selasa",
      "P presentasi pada hari Rabu",
      "S presentasi pada hari Kamis",
      "Q presentasi pada hari Senin",
    ],
    key: "E",
    pembahasan:
      "Hari Jumat tidak mungkin diisi T atau R. Jika Q pada hari Jumat, R harus setelahnya — mustahil. Jika P pada hari Jumat, S tidak punya hari. Jadi S = Jumat dan P = Kamis. Senin–Rabu diisi Q, R, T dengan T ≠ Senin dan Q sebelum R, sehingga hanya ada dua susunan: (Q, T, R) atau (Q, R, T). Pada keduanya Q selalu hari Senin.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 2,
    prompt:
      "Enam peserta seleksi — A, B, C, D, E, dan F — memperoleh nilai yang berbeda.\n• A lebih tinggi daripada B.\n• B lebih tinggi daripada D.\n• D lebih tinggi daripada C.\n• E lebih tinggi daripada A.\n• F lebih rendah daripada B tetapi lebih tinggi daripada D.\n\nPeserta dengan nilai tertinggi ketiga adalah ...",
    options: ["A", "B", "D", "E", "F"],
    key: "B",
    pembahasan: "Urutan dari tertinggi: E > A > B > F > D > C. Peringkat ketiga adalah B.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Satu berkas penting hilang. Tiga pegawai yang terakhir memegangnya memberi keterangan:\n• Andi: \"Budi yang menghilangkannya.\"\n• Budi: \"Bukan saya yang menghilangkannya.\"\n• Cici: \"Bukan saya yang menghilangkannya.\"\n\nJika hanya satu pernyataan yang benar dan pelakunya satu orang di antara mereka, yang menghilangkan berkas adalah ...",
    options: ["Andi", "Budi", "Cici", "Andi dan Budi", "Tidak dapat ditentukan"],
    key: "C",
    pembahasan:
      "Uji tiap kemungkinan: jika Andi pelakunya → pernyataan Budi dan Cici benar (2 benar). Jika Budi → pernyataan Andi dan Cici benar (2 benar). Jika Cici → hanya pernyataan Budi yang benar (1 benar). Jadi pelakunya Cici.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Tim kerja beranggotakan tepat 3 orang dipilih dari K, L, M, N, dan O dengan syarat:\n• K dan L tidak boleh berada dalam tim yang sama.\n• Jika M dipilih, N harus dipilih.\n• O wajib dipilih.\n\nJika N tidak dipilih, pernyataan yang benar adalah ...",
    options: [
      "Tim terdiri atas K, L, dan O",
      "Tim terdiri atas K, M, dan O",
      "Tim terdiri atas L, M, dan O",
      "Tim terdiri atas K, O, dan satu orang lain selain L",
      "Tidak ada susunan tim yang memenuhi semua syarat",
    ],
    key: "E",
    pembahasan:
      "Tanpa N, M tidak boleh dipilih (syarat 2). O wajib dipilih, sehingga dua anggota lain harus diambil dari K dan L — padahal K dan L tidak boleh bersama. Calon yang tersisa (K, L, M, O) tidak dapat membentuk tim 3 orang yang sah, sehingga tidak ada susunan yang memenuhi.",
  },
  // ======================================================= NUMERIK — Berhitung cepat
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 1,
    prompt: "Hasil dari 0,25 × 480 + ⅜ × 320 − 15% × 200 adalah ...",
    options: ["200", "210", "220", "230", "190"],
    key: "B",
    pembahasan: "0,25 × 480 = 120; ⅜ × 320 = 120; 15% × 200 = 30. Jadi 120 + 120 − 30 = 210.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Jika a = 37 × 43 dan b = 40², maka nilai b − a adalah ...",
    options: ["7", "3", "11", "49", "9"],
    key: "E",
    pembahasan: "37 × 43 = (40 − 3)(40 + 3) = 40² − 3² = 1.600 − 9 = 1.591. Jadi b − a = 1.600 − 1.591 = 9.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Nilai dari 12,5% dari ⅔ dari 1.440 adalah ...",
    options: ["120", "96", "108", "144", "180"],
    key: "A",
    pembahasan: "⅔ × 1.440 = 960; 12,5% = ⅛, sehingga ⅛ × 960 = 120.",
  },
  // ======================================================= NUMERIK — Deret
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 1,
    prompt: "2, 5, 11, 23, 47, ...\n\nBilangan berikutnya adalah ...",
    options: ["71", "89", "94", "95", "96"],
    key: "D",
    pembahasan: "Pola: suku berikutnya = 2 × suku sebelumnya + 1. 47 × 2 + 1 = 95.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "3, 4, 8, 17, 33, ...\n\nBilangan berikutnya adalah ...",
    options: ["49", "54", "62", "66", "58"],
    key: "E",
    pembahasan: "Selisih antarsuku: 1, 4, 9, 16 (bilangan kuadrat 1², 2², 3², 4²). Selisih berikutnya 5² = 25, jadi 33 + 25 = 58.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "4, 10, 8, 15, 16, 20, 32, ...\n\nBilangan berikutnya adalah ...",
    options: ["25", "30", "40", "48", "64"],
    key: "A",
    pembahasan:
      "Deret terdiri atas dua pola berselang-seling. Suku ganjil: 4, 8, 16, 32 (dikali 2). Suku genap: 10, 15, 20, … (ditambah 5). Suku berikutnya (ke-8) termasuk pola genap: 20 + 5 = 25.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 2,
    prompt: "5, 7, 12, 19, 31, 50, ...\n\nBilangan berikutnya adalah ...",
    options: ["69", "75", "79", "81", "100"],
    key: "D",
    pembahasan: "Setiap suku adalah jumlah dua suku sebelumnya: 5 + 7 = 12, 7 + 12 = 19, …, 31 + 50 = 81.",
  },
  // ======================================================= NUMERIK — Perbandingan Kuantitatif
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 2,
    prompt: "P = 15% dari 80\nQ = 80% dari 15\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: PK_OPTIONS,
    key: "C",
    pembahasan: "P = 0,15 × 80 = 12 dan Q = 0,80 × 15 = 12. Jadi P = Q (sifat a% dari b = b% dari a).",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif",
    difficulty: 3,
    prompt: "Diketahui x² = 49 dan y = 7.\nP = x\nQ = y\n\nHubungan yang tepat antara P dan Q adalah ...",
    options: PK_OPTIONS,
    key: "D",
    pembahasan: "x² = 49 berarti x = 7 atau x = −7. Jika x = 7 maka P = Q; jika x = −7 maka P < Q. Karena tidak ada informasi tambahan, hubungan P dan Q tidak dapat ditentukan.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 2,
    prompt: "P = ⅜\nQ = 0,4\nR = 37%\n\nUrutan yang tepat dari yang terkecil adalah ...",
    options: ["P < Q < R", "R < P < Q", "P < R < Q", "Q < P < R", "R < Q < P"],
    key: "B",
    pembahasan: "Ubah ke desimal: P = 0,375; Q = 0,4; R = 0,37. Jadi R (0,37) < P (0,375) < Q (0,4).",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt:
      "Bilangan a, b, dan c memenuhi a + b = 12, b + c = 15, dan a + c = 13.\nP = 2a\nQ = b + 3\nR = c + 2\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P = Q < R", "P < Q = R", "P = Q = R", "P > Q > R", "Hubungan tidak dapat ditentukan"],
    key: "C",
    pembahasan:
      "Jumlahkan ketiga persamaan: 2(a + b + c) = 40, sehingga a + b + c = 20. Maka c = 20 − 12 = 8, a = 20 − 15 = 5, dan b = 20 − 13 = 7. P = 2 × 5 = 10, Q = 7 + 3 = 10, R = 8 + 2 = 10. Jadi P = Q = R.",
  },
  // ======================================================= NUMERIK — Soal Cerita
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Tim A dapat menyelesaikan digitalisasi arsip dalam 12 hari, sedangkan Tim B dalam 18 hari. Kedua tim bekerja bersama selama 4 hari, kemudian Tim A ditarik ke tugas lain dan sisa pekerjaan diselesaikan Tim B sendiri.\n\nLama seluruh pekerjaan diselesaikan adalah ...",
    options: ["10 hari", "12 hari", "11 hari", "13 hari", "14 hari"],
    key: "B",
    pembahasan:
      "Laju bersama = 1/12 + 1/18 = 5/36 per hari. Dalam 4 hari selesai 20/36 = 5/9 bagian. Sisa 4/9 dikerjakan Tim B dengan laju 1/18: (4/9) ÷ (1/18) = 8 hari. Total = 4 + 8 = 12 hari.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Sebuah toko memberi diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Seorang pembeli membayar Rp1.080.000.\n\nHarga awal barang tersebut adalah ...",
    options: ["Rp1.350.000", "Rp1.400.000", "Rp1.440.000", "Rp1.500.000", "Rp1.540.000"],
    key: "D",
    pembahasan: "Harga akhir = 0,8 × 0,9 × harga awal = 0,72 × harga awal. Harga awal = 1.080.000 ÷ 0,72 = Rp1.500.000. (Diskon 20% + 10% bukan diskon 30%.)",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 2,
    prompt:
      "Rata-rata nilai 30 peserta pelatihan adalah 72. Setelah 5 peserta susulan bergabung, rata-rata nilai seluruh peserta menjadi 74.\n\nRata-rata nilai kelima peserta susulan adalah ...",
    options: ["80", "82", "84", "86", "88"],
    key: "D",
    pembahasan: "Jumlah awal = 30 × 72 = 2.160. Jumlah akhir = 35 × 74 = 2.590. Jumlah nilai peserta susulan = 430, sehingga rata-ratanya 430 ÷ 5 = 86.",
  },
  // ======================================================= FIGURAL — Analogi gambar
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([arrow(WHITE), { sep: ":" }, rot(90, arrow(BLACK)), { sep: "=" }, rot(270, triangle(WHITE)), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(triangle(BLACK)), panel(triangle(WHITE)), panel(rot(180, triangle(BLACK))), panel(rot(90, triangle(BLACK))), panel(rot(270, triangle(WHITE)))],
    key: "A",
    pembahasan:
      "Hubungan gambar 1 → gambar 2: bentuk diputar 90° searah jarum jam dan warnanya berubah dari putih menjadi hitam. Segitiga putih yang menghadap kiri, bila diputar 90° searah jarum jam, menghadap ke atas dan menjadi hitam.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 2,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([
      `<circle cx="40" cy="40" r="28"/><rect x="32" y="32" width="16" height="16"/>`,
      { sep: ":" },
      `<rect x="12" y="12" width="56" height="56"/><circle cx="40" cy="40" r="9"/>`,
      { sep: "=" },
      `<polygon points="${hexPoints(40, 40, 28)}"/><polygon points="40,31 49,47 31,47"/>`,
      { sep: ":" },
      QUESTION,
    ])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [
      panel(`<polygon points="${hexPoints(40, 40, 28)}"/><polygon points="40,31 49,47 31,47"/>`),
      panel(`<polygon points="40,10 70,66 10,66"/><polygon points="40,38 49,54 31,54"/>`),
      panel(`<polygon points="40,10 70,66 10,66"/><polygon points="${hexPoints(40, 48, 10)}"/>`),
      panel(`<polygon points="${hexPoints(40, 40, 28)}"/><polygon points="${hexPoints(40, 40, 10)}"/>`),
      panel(`<rect x="12" y="12" width="56" height="56"/><polygon points="${hexPoints(40, 40, 10)}"/>`),
    ],
    key: "C",
    pembahasan:
      "Pada pasangan pertama, bangun luar dan bangun dalam bertukar posisi: lingkaran besar berisi persegi kecil menjadi persegi besar berisi lingkaran kecil. Maka segi enam besar berisi segitiga kecil menjadi segitiga besar berisi segi enam kecil.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 3,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([grid3([[0, 0], [1, 0], [2, 1]]), { sep: ":" }, grid3([[0, 2], [1, 2], [2, 1]]), { sep: "=" }, grid3([[0, 1], [1, 0], [2, 2]]), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [
      panel(grid3([[0, 1], [1, 0], [2, 2]])),
      panel(grid3([[2, 1], [1, 0], [0, 2]])),
      panel(grid3([[0, 1], [1, 2], [2, 2]])),
      panel(grid3([[0, 0], [1, 2], [2, 0]])),
      panel(grid3([[0, 1], [1, 2], [2, 0]])),
    ],
    key: "E",
    pembahasan:
      "Gambar 2 adalah pencerminan gambar 1 terhadap sumbu tegak (kolom kiri ↔ kolom kanan, kolom tengah tetap). Pada gambar 3, sel (baris 1, kolom tengah) tetap, sel (baris 2, kolom kiri) pindah ke kolom kanan, dan sel (baris 3, kolom kanan) pindah ke kolom kiri. Hasilnya adalah opsi E. (Rotasi 90° tidak cocok dengan pasangan pertama.)",
  },
  // ======================================================= FIGURAL — Ketidaksamaan / Serial
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 3,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([serialCell(0, 0), serialCell(1, 45), serialCell(2, 90), serialCell(3, 135), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(serialCell(0, 0)), panel(serialCell(1, 180)), panel(serialCell(0, 135)), panel(serialCell(3, 180)), panel(serialCell(0, 180))],
    key: "E",
    pembahasan:
      "Dua pola berjalan bersamaan: (1) titik hitam berpindah ke sudut berikutnya searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah → kiri atas); (2) panah di tengah berputar 45° searah jarum jam setiap langkah (0°, 45°, 90°, 135° → 180°). Gambar berikutnya: titik di kiri atas dan panah menghadap ke bawah.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Ketidaksamaan Gambar",
    difficulty: 2,
    prompt: "Di antara gambar berikut, satu gambar TIDAK mengikuti pola yang sama dengan gambar lainnya. Gambar tersebut adalah ...",
    options: [
      panel(`<polygon points="40,12 68,64 12,64"/>${dots(3, 50)}`),
      panel(`<rect x="14" y="14" width="52" height="52"/>${dots(4)}`),
      panel(`<polygon points="${polyPoints(40, 42, 28, 5)}"/>${dots(5)}`),
      panel(`<rect x="14" y="14" width="52" height="52"/>${dots(5)}`),
      panel(`<polygon points="${hexPoints(40, 40, 28)}"/>${dots(6, 40, 7)}`),
    ],
    key: "D",
    pembahasan:
      "Pada gambar yang mengikuti pola, banyak titik di dalam bangun sama dengan banyak sisi bangun: segitiga–3 titik, persegi–4 titik, segi lima–5 titik, segi enam–6 titik. Opsi D adalah persegi (4 sisi) berisi 5 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Ketidaksamaan Gambar",
    difficulty: 3,
    prompt: "Empat gambar berikut merupakan hasil rotasi dari bentuk yang sama, sedangkan satu gambar merupakan hasil pencerminan. Gambar hasil pencerminan tersebut adalah ...",
    options: [panel(fShape(0)), panel(fShape(90)), panel(fShape(180, true)), panel(fShape(270)), panel(fShape(180))],
    key: "C",
    pembahasan:
      "Bentuk dasar menyerupai huruf F dengan cabang mengarah ke kanan dari batang tegak. Opsi A, B, D, dan E adalah rotasi 0°, 90°, 270°, dan 180°. Opsi C adalah bentuk F yang dicerminkan lalu diputar 180° (setara pencerminan terhadap sumbu mendatar); bentuk itu tidak dapat diperoleh hanya dengan rotasi karena urutan cabangnya terbalik.",
  },
  // ======================================================= FIGURAL — Penalaran Matriks 3×3
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 2,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([m1Cell(0, 0), m1Cell(0, 1), m1Cell(0, 2), m1Cell(1, 0), m1Cell(1, 1), m1Cell(1, 2), m1Cell(2, 0), m1Cell(2, 1), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(shapesRow("circle", 3)), mPanel(shapesRow("square", 2)), mPanel(shapesRow("triangle", 3)), mPanel(shapesRow("square", 3)), mPanel(shapesRow("square", 1))],
    key: "D",
    pembahasan:
      "Aturan kolom: jumlah bangun pada kolom 1, 2, 3 berturut-turut 1, 2, dan 3. Aturan baris: setiap baris memuat lingkaran, persegi, dan segitiga masing-masing satu kali. Baris ketiga sudah memuat segitiga dan lingkaran, sehingga sel kosong berisi 3 persegi.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      lines(["top", "d1"]),
      lines(["top", "left"]),
      lines(["d1", "left"]),
      lines(["right", "d2"]),
      lines(["bottom", "d2"]),
      lines(["right", "bottom"]),
      lines(["left", "top", "d1"]),
      lines(["d1", "bottom"]),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [
      mPanel(lines(["left", "top", "bottom", "d1"])),
      mPanel(lines(["d1"])),
      mPanel(lines(["left", "top", "bottom"])),
      mPanel(lines(["left", "top"])),
      mPanel(lines(["top", "bottom", "right"])),
    ],
    key: "C",
    pembahasan:
      "Kolom ketiga adalah gabungan garis kolom pertama dan kedua, tetapi garis yang muncul di keduanya dihapus (XOR). Baris 1: {atas, diagonal} + {atas, kiri} → {diagonal, kiri}. Baris 2: {kanan, diagonal ↗} + {bawah, diagonal ↗} → {kanan, bawah}. Baris 3: {kiri, atas, diagonal} + {diagonal, bawah} → {kiri, atas, bawah}. Opsi A adalah gabungan biasa (keliru), opsi B adalah irisan.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([m3Cell(0, 1), m3Cell(90, 1), m3Cell(180, 1), m3Cell(45, 2), m3Cell(135, 2), m3Cell(225, 2), m3Cell(90, 3), m3Cell(180, 3), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(m3Cell(0, 3)), mPanel(m3Cell(270, 2)), mPanel(m3Cell(90, 3)), mPanel(m3Cell(180, 3)), mPanel(m3Cell(270, 3))],
    key: "E",
    pembahasan:
      "Aturan baris: panah berputar 90° searah jarum jam dari kolom ke kolom, dan jumlah titik tetap dalam satu baris (baris 1: 1 titik, baris 2: 2 titik, baris 3: 3 titik). Aturan kolom: arah awal tiap baris bertambah 45°. Baris ketiga: 90° → 180° → 270° (panah menghadap kiri) dengan 3 titik.",
  },
]
