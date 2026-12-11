import { BLACK, WHITE, panel, strip, QUESTION, rot, dots, grid3, matrix, mPanel } from "../svg"
import type { SeedPG } from "../types"

/**
 * Paket 5 — Prediksi Ujian Akhir: 35 soal TIU tingkat kesulitan maksimal:
 *  Verbal  (12): Silogisme 4 · Penalaran Induktif 4 (bacaan panjang) · Penalaran Analitis 4
 *  Numerik (15): Berhitung & Deret 7 · Perbandingan Kuantitatif 3 variabel bersyarat batas 4 · Soal cerita 4
 *  Figural  (8): Serial 2 · Analogi 2 · Penalaran Matriks 3×3 dua lapis (rotasi + jumlah elemen) 4
 * Pola & angka berbeda dari Paket 1–4; kunci tersebar 7 per huruf A–E.
 */

// ---------------------------------------------------------------------------
// Pembangun SVG khusus paket ini
// ---------------------------------------------------------------------------

/** Urutan sel tepi kisi 3×3 searah jarum jam mulai kiri atas. */
const RING: [number, number][] = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 2],
  [2, 2],
  [2, 1],
  [2, 0],
  [1, 0],
]
const ringCell = (idx: number, center: boolean) => grid3(center ? [RING[idx % 8], [1, 1]] : [RING[idx % 8]])

/** Panah kecil (panel 80×80) diputar `deg` derajat, ditambah `n` titik di bawah (tidak ikut berputar). */
const SMALL_ARROW = `<path d="M40 10 L52 26 H45 V46 H35 V26 H28 Z" fill="currentColor"/>`
const arrowDots = (deg: number, n: number) => rot(deg, SMALL_ARROW, 40, 28) + dots(n, 66, 9)

/** Lingkaran dengan satu kuadran hitam (0 = kanan atas, berputar searah jarum jam) dan `n` titik di bawah. */
const QUADRANT = `<path d="M40 34 L40 10 A24 24 0 0 1 64 34 Z" fill="currentColor"/>`
const quadDots = (deg: number, n: number) => `<circle cx="40" cy="34" r="24"/>` + rot(deg, QUADRANT, 40, 34) + dots(n, 69, 8)

/** Panah besar diputar `deg` derajat, hitam/putih, dengan lingkaran kecil hitam/putih di sudut tertentu. */
const BIG_ARROW = "M40 17 L56 37 H46 V61 H34 V37 H24 Z"
type Corner = "tl" | "tr" | "bl" | "br"
const CORNER: Record<Corner, [number, number]> = { tl: [15, 15], tr: [65, 15], bl: [15, 65], br: [65, 65] }
const arrowBall = (deg: number, arrowBlack: boolean, corner: Corner, ballBlack: boolean) =>
  rot(deg, `<path d="${BIG_ARROW}" fill="${arrowBlack ? BLACK : WHITE}"/>`) +
  `<circle cx="${CORNER[corner][0]}" cy="${CORNER[corner][1]}" r="7" fill="${ballBlack ? BLACK : WHITE}"/>`

// Sel matriks 70×70
/** Titik-titik tersusun dalam baris berisi paling banyak `perRow`, berpusat di (cx, cy); `fills` menentukan warna tiap titik. */
const dotRows = (fills: boolean[], cx: number, cy: number, perRow = 3, gap = 9, r = 3) => {
  const k = fills.length
  const rows = Math.ceil(k / perRow)
  let out = ""
  fills.forEach((black, i) => {
    const row = Math.floor(i / perRow)
    const inRow = Math.min(perRow, k - row * perRow)
    const x = cx + ((i % perRow) - (inRow - 1) / 2) * gap
    const y = cy + (row - (rows - 1) / 2) * gap
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${black ? BLACK : WHITE}" stroke-width="1.5"/>`
  })
  return out
}

/** Siku (braket sudut) diputar `deg` derajat + n titik di tengah. */
const BRACKET = `<path d="M10 10 H60 V16 H16 V60 H10 Z" fill="currentColor"/>`
const bracketDots = (deg: number, n: number) => rot(deg, BRACKET, 35, 35) + dotRows(Array(n).fill(true), 35, 35, 3, 8, 2.8)

/** n panah kecil sejajar, semuanya menghadap `deg` derajat. */
const MINI_ARROW = `<path d="M0 -13 L8 -2 H3 V12 H-3 V-2 H-8 Z" fill="currentColor"/>`
const miniArrows = (deg: number, n: number) => {
  const horizontal = deg % 180 === 90 // panah mendatar disusun bertumpuk ke bawah agar tidak saling menimpa
  return Array.from({ length: n }, (_, i) => {
    const off = (i - (n - 1) / 2) * 19
    return `<g transform="translate(${horizontal ? 35 : 35 + off} ${horizontal ? 35 + off : 35}) rotate(${deg})">${MINI_ARROW}</g>`
  }).join("")
}

/** b titik hitam diikuti w titik putih, maksimal 4 per baris. */
const bw = (b: number, w: number) => dotRows([...Array(b).fill(true), ...Array(w).fill(false)], 35, 35, 4, 13, 4.5)

/** Lingkaran setengah hitam (0 = setengah kanan hitam) diputar `deg` derajat + n titik di bawah. */
const halfDots = (deg: number, n: number) =>
  `<circle cx="35" cy="29" r="19"/>` + rot(deg, `<path d="M35 10 A19 19 0 0 1 35 48 Z" fill="currentColor"/>`, 35, 29) + dotRows(Array(n).fill(true), 35, 61, 5, 8, 2.6)

export const TIU_QUESTIONS: SeedPG[] = [
  // ======================================================= Verbal — Silogisme
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Semua proyek yang masuk daftar prioritas nasional memperoleh pendanaan APBN.\nTidak ada proyek berpendanaan APBN yang dikerjakan tanpa kajian lingkungan.\nSebagian proyek pembangkit di Wilayah Timur dikerjakan tanpa kajian lingkungan.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Semua proyek pembangkit di Wilayah Timur tidak memperoleh pendanaan APBN",
      "Sebagian proyek prioritas nasional dikerjakan tanpa kajian lingkungan",
      "Semua proyek yang memiliki kajian lingkungan masuk daftar prioritas nasional",
      "Sebagian proyek berpendanaan APBN berada di Wilayah Timur",
      "Sebagian proyek pembangkit di Wilayah Timur tidak masuk daftar prioritas nasional",
    ],
    key: "E",
    pembahasan:
      "Rantai premis: prioritas → APBN → ada kajian lingkungan. Kontraposisinya: tanpa kajian → bukan APBN → bukan prioritas. Karena sebagian proyek pembangkit di Wilayah Timur dikerjakan tanpa kajian, sebagian proyek itu bukan prioritas nasional. Opsi A terlalu luas (hanya sebagian yang tanpa kajian), B bertentangan dengan premis, C membalik implikasi, dan D tidak dapat dipastikan.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Jika harga gabah turun di bawah HPP, Bulog menyerap gabah petani.\nJika Bulog menyerap gabah petani, stok cadangan beras pemerintah naik.\nBulan ini stok cadangan beras pemerintah tidak naik.\n\nPernyataan yang PASTI SALAH adalah ...",
    options: [
      "Harga gabah tidak turun di bawah HPP",
      "Bulog tidak menyerap gabah petani",
      "Bulog menyerap gabah petani, tetapi harga gabah tidak turun di bawah HPP",
      "Harga gabah berada di atas HPP dan stok cadangan beras tidak naik",
      "Sebagian petani menjual gabah kepada pedagang swasta",
    ],
    key: "C",
    pembahasan:
      "Dari premis 2 dan 3 (modus tollens): Bulog tidak menyerap gabah. Lalu dari premis 1: harga gabah tidak turun di bawah HPP. Opsi A dan B pasti benar. Opsi D mungkin benar (harga bisa di atas atau tepat sama dengan HPP), dan E tidak dapat ditentukan. Opsi C memuat \"Bulog menyerap gabah\", yang bertentangan dengan kesimpulan, sehingga pasti salah.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt: "Ingkaran dari pernyataan \"Semua desa di kabupaten itu sudah teraliri listrik dan memiliki sinyal internet\" adalah ...",
    options: [
      "Ada desa di kabupaten itu yang belum teraliri listrik atau tidak memiliki sinyal internet",
      "Semua desa di kabupaten itu belum teraliri listrik dan tidak memiliki sinyal internet",
      "Ada desa di kabupaten itu yang belum teraliri listrik dan tidak memiliki sinyal internet",
      "Tidak ada desa di kabupaten itu yang teraliri listrik atau memiliki sinyal internet",
      "Semua desa di kabupaten itu belum teraliri listrik atau tidak memiliki sinyal internet",
    ],
    key: "A",
    pembahasan:
      "Ingkaran \"semua x memenuhi (p dan q)\" adalah \"ada x yang tidak memenuhi (p dan q)\", yaitu \"ada x yang ¬p atau ¬q\" (hukum De Morgan). Opsi C pengecoh terdekat, tetapi memakai \"dan\" sehingga terlalu sempit: satu desa yang hanya belum berlistrik saja sudah cukup untuk mengingkari pernyataan awal.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Silogisme",
    difficulty: 3,
    prompt:
      "Hanya pegawai yang lulus uji kompetensi yang dapat diangkat menjadi pejabat fungsional ahli madya.\nSemua pegawai yang lulus uji kompetensi telah mengikuti pelatihan teknis minimal 40 jam.\nRudi diangkat menjadi pejabat fungsional ahli madya.\n\nKesimpulan yang tepat adalah ...",
    options: [
      "Semua pegawai yang mengikuti pelatihan teknis 40 jam diangkat menjadi pejabat fungsional ahli madya",
      "Rudi belum tentu lulus uji kompetensi",
      "Rudi mengikuti pelatihan teknis kurang dari 40 jam",
      "Rudi telah mengikuti pelatihan teknis minimal 40 jam",
      "Semua pegawai yang lulus uji kompetensi diangkat menjadi pejabat fungsional ahli madya",
    ],
    key: "D",
    pembahasan:
      "\"Hanya A yang dapat B\" berarti B → A: diangkat → lulus uji kompetensi. Premis 2: lulus uji → pelatihan minimal 40 jam. Rudi diangkat, maka Rudi lulus uji, sehingga Rudi telah mengikuti pelatihan minimal 40 jam. Opsi B keliru karena kata \"hanya\" memastikan Rudi lulus, sedangkan A dan E membalik arah implikasi.",
  },

  // ======================================================= Verbal — Penalaran Induktif
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Sebuah provinsi menguji coba program \"Desa Digital\" di 40 desa yang dipilih secara acak dari 400 desa. Setelah dua tahun, rata-rata jumlah usaha mikro yang berjualan secara daring di desa uji coba meningkat dari 6 menjadi 21 usaha per desa, sedangkan di 360 desa lainnya meningkat dari 5 menjadi 9 usaha per desa. Namun, pendapatan rata-rata usaha mikro di kedua kelompok desa naik dengan persentase yang hampir sama, yaitu sekitar 12%.\n\nSimpulan yang paling tepat berdasarkan data tersebut adalah ...",
    options: [
      "Program Desa Digital terbukti meningkatkan pendapatan usaha mikro secara signifikan",
      "Program Desa Digital meningkatkan jumlah usaha yang berjualan daring, tetapi belum terbukti meningkatkan pendapatan usaha mikro lebih tinggi daripada desa lain",
      "Berjualan secara daring tidak bermanfaat bagi usaha mikro",
      "Program Desa Digital gagal karena pendapatan usaha mikro tidak meningkat",
      "Desa uji coba dipilih karena sudah lebih maju daripada desa lainnya",
    ],
    key: "B",
    pembahasan:
      "Pemilihan acak membuat kedua kelompok dapat dibandingkan. Data menunjukkan perbedaan besar pada jumlah usaha yang berjualan daring, tetapi tidak pada kenaikan pendapatan. Opsi A melampaui data, D keliru karena pendapatan tetap naik 12%, C terlalu jauh (data tidak menunjukkan penjualan daring merugikan), dan E bertentangan dengan pemilihan acak.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Kepala dinas berargumen: \"Tahun lalu, desa yang memiliki penyuluh pertanian tetap mencatat produktivitas padi 20% lebih tinggi daripada desa tanpa penyuluh tetap. Oleh karena itu, jika setiap desa diberi penyuluh tetap, produktivitas padi kabupaten akan naik sekitar 20%.\"\n\nAsumsi yang paling mendasari argumen tersebut adalah ...",
    options: [
      "Semua penyuluh pertanian memiliki tingkat kompetensi yang sama",
      "Anggaran untuk mengangkat penyuluh tetap di setiap desa tersedia",
      "Produktivitas padi sama sekali tidak dipengaruhi oleh cuaca",
      "Perbedaan produktivitas tersebut terutama disebabkan oleh keberadaan penyuluh, bukan oleh perbedaan kondisi lahan, irigasi, atau faktor lain antara kedua kelompok desa",
      "Petani lebih menyukai penyuluh tetap daripada penyuluh tidak tetap",
    ],
    key: "D",
    pembahasan:
      "Argumen berpindah dari korelasi (desa berpenyuluh lebih produktif) ke sebab-akibat (memberi penyuluh akan menaikkan produktivitas). Lompatan ini hanya sah bila diasumsikan bahwa penyuluhlah penyebab perbedaan itu, bukan faktor lain. Opsi C terlalu kuat dan tidak diperlukan, sedangkan B berkaitan dengan pelaksanaan, bukan dengan logika argumen.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Pemerintah memberikan insentif pembelian sepeda motor listrik dengan tujuan menurunkan impor bahan bakar minyak (BBM). Dalam setahun, penjualan sepeda motor listrik naik tiga kali lipat. Seorang pengamat menyimpulkan bahwa kebijakan tersebut pasti menurunkan impor BBM secara signifikan.\n\nPernyataan yang paling melemahkan simpulan pengamat adalah ...",
    options: [
      "Sebagian besar pembeli menjadikan motor listrik sebagai kendaraan tambahan, sementara motor berbahan bakar minyak mereka tetap dipakai dengan intensitas yang sama",
      "Harga sepeda motor listrik masih lebih mahal daripada motor berbahan bakar minyak",
      "Sebagian listrik untuk mengisi daya motor listrik dihasilkan oleh pembangkit batu bara",
      "Kenaikan penjualan motor listrik terutama terjadi di kota-kota besar",
      "Insentif motor listrik menelan anggaran negara yang cukup besar",
    ],
    key: "A",
    pembahasan:
      "Impor BBM hanya turun bila pemakaian BBM berkurang. Jika motor listrik hanya menjadi kendaraan tambahan dan motor BBM tetap dipakai seperti biasa, konsumsi BBM tidak berkurang. Opsi C merupakan pengecoh: pembangkit batu bara memakai bahan bakar dalam negeri, sehingga isu emisinya tidak berkaitan langsung dengan impor BBM. Opsi B, D, dan E tidak menyentuh hubungan antara penjualan dan konsumsi BBM.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Induktif",
    difficulty: 3,
    prompt:
      "Sebuah kabupaten membangun pasar ikan higienis yang dilengkapi gudang berpendingin dengan tujuan meningkatkan pendapatan nelayan setempat. Anehnya, dalam tiga bulan pertama setelah pasar beroperasi, harga ikan di tingkat nelayan setempat justru turun 8%.\n\nPernyataan yang paling dapat menjelaskan keadaan tersebut adalah ...",
    options: [
      "Pasar ikan yang baru jauh lebih bersih daripada pasar lama",
      "Nelayan setempat merasa senang dengan fasilitas yang baru",
      "Harga ikan di kota-kota besar naik pada periode yang sama",
      "Pembangunan pasar ikan memakan anggaran daerah yang besar",
      "Adanya gudang berpendingin menarik nelayan dari kabupaten tetangga ikut menjual hasil tangkapannya di pasar itu sehingga pasokan ikan melonjak",
    ],
    key: "E",
    pembahasan:
      "Penurunan harga dapat dijelaskan oleh lonjakan pasokan: fasilitas pendingin menarik nelayan luar daerah sehingga pasokan di pasar itu bertambah jauh lebih cepat daripada permintaan. Opsi C justru membuat keadaan makin aneh, sedangkan A, B, dan D tidak menjelaskan turunnya harga.",
  },

  // ======================================================= Verbal — Penalaran Analitis
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Dari 120 koperasi penerima pendampingan hilirisasi, 75 koperasi mengolah hasil perikanan dan sisanya mengolah hasil perkebunan. Sebanyak 48 koperasi sudah memiliki sertifikat keamanan pangan, dan seluruhnya merupakan pengolah hasil perikanan. Semua koperasi yang sudah mengekspor produknya memiliki sertifikat keamanan pangan.\n\nPernyataan yang pasti benar adalah ...",
    options: [
      "Sebanyak 48 koperasi sudah mengekspor produknya",
      "Semua koperasi pengolah hasil perikanan sudah memiliki sertifikat keamanan pangan",
      "Tidak ada koperasi pengolah hasil perkebunan yang sudah mengekspor produknya",
      "Koperasi yang bersertifikat lebih banyak daripada yang belum bersertifikat",
      "Sebagian koperasi pengolah hasil perkebunan memiliki sertifikat keamanan pangan",
    ],
    key: "C",
    pembahasan:
      "Mengekspor → bersertifikat → pengolah perikanan. Jadi, koperasi pengolah perkebunan tidak ada yang bersertifikat, sehingga tidak ada yang mengekspor. Opsi A tidak pasti (bersertifikat belum tentu mengekspor), B salah (48 dari 75), D salah (48 berbanding 72), dan E bertentangan dengan data.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Tujuh kepala dinas F, G, H, J, K, L, dan M memaparkan program secara berurutan pada urutan 1 sampai 7.\n• G memaparkan sebelum H, dan di antara keduanya terdapat tepat dua orang.\n• J memaparkan tepat sesudah K.\n• L memaparkan pada urutan genap.\n• M memaparkan sebelum F.\n• F tidak memaparkan pada urutan terakhir.\n\nJika L memaparkan pada urutan keenam, pernyataan yang pasti benar adalah ...",
    options: ["K memaparkan pada urutan pertama", "F memaparkan pada urutan kelima", "M memaparkan pada urutan pertama", "J memaparkan pada urutan ketiga", "G memaparkan pada urutan ketiga"],
    key: "B",
    pembahasan:
      "L = 6. Pasangan G–H (selisih 3) yang mungkin: 1–4, 3–6 (gugur karena 6 milik L), atau 4–7. Jika G–H = 1–4, sisa urutan 2, 3, 5, 7 untuk K–J (berurutan: 2–3), M, dan F; maka M dan F di 5 dan 7, padahal F tidak boleh terakhir dan M harus sebelum F (gugur). Jadi G = 4, H = 7, dan F harus di 5 (F tidak di 7, dan M sebelum F). Urutan 1–3 diisi K–J dan M: K, J, M atau M, K, J. Yang pasti: F di urutan kelima.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Data sebuah instansi bocor, dan pelakunya satu di antara empat pegawai: P, Q, R, atau S. Dalam pemeriksaan, mereka menyatakan:\n• P: \"Bukan saya pelakunya.\"\n• Q: \"R pelakunya.\"\n• R: \"S pelakunya.\"\n• S: \"R berbohong.\"\n\nJika hanya satu pernyataan yang benar, pelakunya adalah ...",
    options: ["P", "Q", "R", "S", "Tidak dapat ditentukan"],
    key: "A",
    pembahasan:
      "Uji setiap kemungkinan. Jika P pelakunya: pernyataan P salah, Q salah, R salah, dan S benar (R memang berbohong), sehingga tepat satu benar. Jika Q pelakunya: P dan S benar (dua). Jika R pelakunya: P, Q, dan S benar (tiga). Jika S pelakunya: P dan R benar (dua). Jadi, pelakunya P.",
  },
  {
    subtes: "TIU",
    topic: "Verbal — Penalaran Analitis",
    difficulty: 3,
    prompt:
      "Tujuh pegawai, yaitu Ani, Budi, Cici, Dodi, Euis, Fajar, dan Gina, dibagi ke dalam Tim Pangan (3 orang), Tim Energi (2 orang), dan Tim Hilirisasi (2 orang).\n• Ani dan Budi tidak berada dalam tim yang sama.\n• Cici berada dalam tim yang sama dengan Dodi.\n• Euis berada di Tim Energi.\n• Fajar tidak berada di Tim Pangan.\n• Jika Gina berada di Tim Pangan, Ani berada di Tim Hilirisasi.\n\nPernyataan yang pasti benar adalah ...",
    options: [
      "Gina berada di Tim Hilirisasi",
      "Fajar berada di Tim Hilirisasi",
      "Ani berada di Tim Pangan",
      "Cici dan Dodi berada di Tim Pangan",
      "Budi berada di Tim Energi",
    ],
    key: "D",
    pembahasan:
      "Cici–Dodi harus satu tim. Tim Energi hanya tersisa satu tempat (Euis sudah di sana), jadi mereka di Pangan atau Hilirisasi. Jika di Hilirisasi, Fajar (bukan Pangan) harus di Energi, sehingga Ani, Budi, dan Gina semua di Pangan. Ini melanggar syarat Ani–Budi tidak satu tim (dan syarat Gina). Jadi, Cici dan Dodi pasti di Tim Pangan. Posisi Ani, Budi, Fajar, dan Gina masih memiliki beberapa kemungkinan.",
  },

  // ======================================================= Numerik — Berhitung Cepat
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 3,
    prompt: "Nilai dari (2.024² − 2.016²) : (2.020 × 8) adalah ...",
    options: ["1", "4", "8", "0,5", "2"],
    key: "E",
    pembahasan: "Gunakan a² − b² = (a + b)(a − b): (2.024 + 2.016)(2.024 − 2.016) = 4.040 × 8. Lalu 4.040 × 8 : (2.020 × 8) = 4.040 : 2.020 = 2.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 3,
    prompt: "Jika x : y = 3 : 5 dan y : z = 10 : 7, nilai dari (x + z) : (y − x) adalah ...",
    options: ["2,6", "3,5", "3,25", "4,25", "1,3"],
    key: "C",
    pembahasan: "Samakan nilai y: x : y = 3 : 5 = 6 : 10, dan y : z = 10 : 7, sehingga x : y : z = 6 : 10 : 7. Maka (x + z) : (y − x) = (6 + 7) : (10 − 6) = 13 : 4 = 3,25.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Berhitung Cepat",
    difficulty: 2,
    prompt: "Harga pupuk nonsubsidi naik 20%, lalu turun 25%, kemudian naik lagi 10%. Dibandingkan dengan harga semula, harga akhirnya ...",
    options: ["Naik 5%", "Turun 1%", "Tetap", "Turun 5%", "Naik 1%"],
    key: "B",
    pembahasan: "Persentase berantai dikalikan, bukan dijumlahkan: 1,2 × 0,75 × 1,1 = 0,99. Harga akhir 99% dari harga semula, sehingga turun 1%. Menjumlahkan persentase (+20 − 25 + 10 = +5%) adalah jebakan.",
  },

  // ======================================================= Numerik — Deret Angka
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "3, 7, 16, 35, 74, ...\n\nBilangan berikutnya adalah ...",
    options: ["153", "148", "149", "152", "157"],
    key: "A",
    pembahasan: "Polanya: suku × 2 + n dengan n bertambah: 3 × 2 + 1 = 7, 7 × 2 + 2 = 16, 16 × 2 + 3 = 35, 35 × 2 + 4 = 74. Berikutnya 74 × 2 + 5 = 153.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "4, 9, 25, 49, 121, 169, ...\n\nBilangan berikutnya adalah ...",
    options: ["225", "196", "256", "289", "361"],
    key: "D",
    pembahasan: "Deret berisi kuadrat bilangan prima berurutan: 2², 3², 5², 7², 11², 13². Bilangan prima berikutnya adalah 17, sehingga 17² = 289. Pengecoh 225 (15²) dan 196 (14²) muncul bila pola dikira kuadrat bilangan ganjil atau bilangan asli.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Angka",
    difficulty: 3,
    prompt: "8, 3, 20, 16, 6, 17, 24, 12, 14, ..., ...\n\nDua bilangan berikutnya adalah ...",
    options: ["32 dan 18", "11 dan 32", "30 dan 24", "32 dan 11", "32 dan 24"],
    key: "E",
    pembahasan:
      "Deret terdiri atas tiga deret berselang (suku ke-1, 4, 7, ...; ke-2, 5, 8, ...; ke-3, 6, 9, ...). Deret pertama 8, 16, 24 (+8) → 32. Deret kedua 3, 6, 12 (×2) → 24. Deret ketiga 20, 17, 14 (−3) → 11. Suku ke-10 dan ke-11 berasal dari deret pertama dan kedua: 32 dan 24.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Deret Huruf",
    difficulty: 2,
    prompt: "A, C, F, J, O, ...\n\nHuruf berikutnya adalah ...",
    options: ["T", "V", "U", "S", "W"],
    key: "C",
    pembahasan: "Ubah huruf menjadi urutan abjad: A = 1, C = 3, F = 6, J = 10, O = 15. Selisihnya +2, +3, +4, +5, sehingga berikutnya +6: 15 + 6 = 21 = U.",
  },

  // ======================================================= Numerik — Perbandingan Kuantitatif (3 variabel, syarat batas)
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt: "x bilangan real dengan 0 < x < 1.\nP = x\nQ = x²\nR = √x\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["Q > P > R", "R > P > Q", "P > R > Q", "P = Q = R", "Hubungan tidak dapat ditentukan"],
    key: "B",
    pembahasan: "Untuk 0 < x < 1, mengkuadratkan memperkecil dan menarik akar memperbesar nilai. Misalnya x = 0,25: Q = 0,0625, P = 0,25, R = 0,5. Hubungan ini berlaku untuk semua x pada selang tersebut, sehingga R > P > Q. Pengecoh A muncul bila sifat bilangan lebih dari 1 dipakai.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt: "p bilangan bulat dengan −3 ≤ p ≤ 2.\nP = p²\nQ = 2p + 3\nR = 4\n\nPernyataan yang pasti benar adalah ...",
    options: ["P > Q", "P ≤ R", "Q < R", "P + Q ≥ 2", "Q > 0"],
    key: "D",
    pembahasan:
      "P + Q = p² + 2p + 3 = (p + 1)² + 2 ≥ 2 untuk semua p. Opsi lain gugur pada nilai batas: P > Q gagal pada p = 0 (0 < 3); P ≤ R gagal pada p = −3 (9 > 4); Q < R gagal pada p = 1 (5 > 4); Q > 0 gagal pada p = −2 (Q = −1).",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 2,
    prompt: "P = waktu tempuh (jam) untuk jarak 132 km dengan kecepatan rata-rata 52,8 km/jam\nQ = 25% dari 10\nR = 9.000 detik dinyatakan dalam jam\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P = Q = R", "P > Q = R", "P = Q > R", "Q > P = R", "P < Q < R"],
    key: "A",
    pembahasan: "P = 132 : 52,8 = 2,5 jam. Q = 0,25 × 10 = 2,5. R = 9.000 : 3.600 = 2,5 jam. Jadi, P = Q = R.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Perbandingan Kuantitatif (3 Data)",
    difficulty: 3,
    prompt: "a > 0, b < 0, dan |a| = |b|.\nP = a + b\nQ = a − b\nR = a × b\n\nHubungan yang tepat antara P, Q, dan R adalah ...",
    options: ["P > Q > R", "Q > R > P", "R > P > Q", "P = Q > R", "Q > P > R"],
    key: "E",
    pembahasan: "Karena |a| = |b| dan tandanya berlawanan, b = −a. Maka P = a − a = 0, Q = a − (−a) = 2a > 0, dan R = a × (−a) = −a² < 0. Jadi, Q > P > R untuk setiap a > 0.",
  },

  // ======================================================= Numerik — Soal Cerita
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Sebuah gudang menyimpan 60 ton beras dengan kadar beras patah 20%. Agar kadar beras patah turun menjadi 15%, beras utuh tanpa butir patah yang harus ditambahkan sebanyak ...",
    options: ["15 ton", "12 ton", "20 ton", "25 ton", "18 ton"],
    key: "C",
    pembahasan: "Beras patah = 20% × 60 = 12 ton dan jumlahnya tetap. Agar 12 ton itu menjadi 15% dari total, total harus 12 : 0,15 = 80 ton. Beras utuh yang ditambahkan: 80 − 60 = 20 ton.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Pompa A dapat mengisi penuh tangki air irigasi dalam 6 jam, sedangkan pompa B dalam 9 jam. Tangki itu bocor sehingga air dalam tangki penuh akan habis dalam 18 jam. Jika kedua pompa dinyalakan bersamaan pada tangki kosong yang bocor, tangki akan penuh setelah ...",
    options: ["3 jam 36 menit", "4 jam 30 menit", "4 jam", "5 jam", "3 jam 45 menit"],
    key: "B",
    pembahasan: "Laju bersih = 1/6 + 1/9 − 1/18 = 3/18 + 2/18 − 1/18 = 4/18 = 2/9 tangki per jam. Waktu = 9/2 = 4,5 jam = 4 jam 30 menit. Pengecoh 3 jam 36 menit diperoleh bila kebocoran diabaikan.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Rata-rata nilai SKD 40 peserta tryout adalah 380. Rata-rata nilai peserta laki-laki 372, sedangkan rata-rata nilai peserta perempuan 392. Banyak peserta perempuan adalah ...",
    options: ["24 orang", "20 orang", "18 orang", "15 orang", "16 orang"],
    key: "E",
    pembahasan:
      "Misalkan peserta perempuan = p, laki-laki = 40 − p. Maka 372(40 − p) + 392p = 40 × 380 → 14.880 + 20p = 15.200 → 20p = 320 → p = 16. Cara cepat: jarak rata-rata gabungan ke rata-rata laki-laki (8) dan ke perempuan (12) berbanding terbalik dengan jumlah orang, sehingga laki-laki : perempuan = 12 : 8 = 3 : 2, dan perempuan = 2/5 × 40 = 16.",
  },
  {
    subtes: "TIU",
    topic: "Numerik — Soal Cerita",
    difficulty: 3,
    prompt:
      "Kota A dan kota B berjarak 360 km. Mobil dinas dari A berangkat menuju B dengan kecepatan 60 km/jam. Tiga puluh menit kemudian, mobil dinas dari B berangkat menuju A dengan kecepatan 50 km/jam melalui jalan yang sama. Kedua mobil berpapasan pada jarak ... dari kota A.",
    options: ["180 km", "196 km", "150 km", "210 km", "225 km"],
    key: "D",
    pembahasan: "Dalam 30 menit pertama, mobil A menempuh 30 km, sehingga sisa jarak 330 km. Kedua mobil saling mendekat dengan kecepatan 60 + 50 = 110 km/jam, sehingga bertemu setelah 330 : 110 = 3 jam. Jarak dari A = 30 + 60 × 3 = 210 km.",
  },

  // ======================================================= Figural — Serial
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 3,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([ringCell(0, true), ringCell(1, false), ringCell(3, true), ringCell(6, false), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(ringCell(2, true)), panel(ringCell(2, false)), panel(ringCell(7, true)), panel(ringCell(4, true)), panel(ringCell(1, true))],
    key: "A",
    pembahasan:
      "Dua pola sekaligus. (1) Kotak hitam di tepi bergerak searah jarum jam dengan langkah yang bertambah: 1, 2, 3, lalu 4 kotak. Dari kiri bawah, 4 langkah searah jarum jam: kiri tengah → kiri atas → tengah atas → kanan atas. (2) Kotak tengah terarsir berselang-seling: terarsir, kosong, terarsir, kosong → terarsir. Jawaban: kanan atas dan tengah terarsir.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Serial Gambar",
    difficulty: 3,
    prompt: `Perhatikan rangkaian gambar berikut.\n${strip([arrowDots(0, 1), arrowDots(90, 1), arrowDots(45, 2), arrowDots(135, 3), QUESTION])}\nGambar yang tepat untuk melanjutkan rangkaian adalah ...`,
    options: [panel(arrowDots(180, 5)), panel(arrowDots(90, 4)), panel(arrowDots(90, 5)), panel(arrowDots(225, 5)), panel(arrowDots(45, 5))],
    key: "C",
    pembahasan:
      "Arah panah berputar selang-seling: 90° searah jarum jam, lalu 45° berlawanan arah jarum jam (0° → 90° → 45° → 135° → 90°). Jumlah titik mengikuti deret Fibonacci: 1, 1, 2, 3 → 5. Jawaban: panah menghadap ke kanan dengan 5 titik.",
  },

  // ======================================================= Figural — Analogi
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 3,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([quadDots(0, 1), { sep: ":" }, quadDots(90, 3), { sep: "=" }, quadDots(180, 2), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [panel(quadDots(270, 3)), panel(quadDots(0, 4)), panel(quadDots(90, 4)), panel(quadDots(270, 2)), panel(quadDots(270, 4))],
    key: "E",
    pembahasan:
      "Dari gambar pertama ke kedua: kuadran hitam berputar 90° searah jarum jam (kanan atas → kanan bawah) dan jumlah titik bertambah 2 (1 → 3). Terapkan pada gambar ketiga: kuadran kiri bawah berputar 90° searah jarum jam menjadi kiri atas, dan titik 2 + 2 = 4.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Analogi Gambar",
    difficulty: 3,
    prompt: `Perhatikan hubungan gambar berikut.\n${strip([arrowBall(30, true, "tl", false), { sep: ":" }, arrowBall(330, false, "tr", true), { sep: "=" }, arrowBall(120, true, "br", false), { sep: ":" }, QUESTION])}\nGambar yang tepat untuk menggantikan tanda tanya adalah ...`,
    options: [
      panel(arrowBall(240, false, "br", true)),
      panel(arrowBall(240, false, "bl", true)),
      panel(arrowBall(240, true, "bl", false)),
      panel(arrowBall(60, false, "bl", true)),
      panel(arrowBall(300, false, "bl", true)),
    ],
    key: "B",
    pembahasan:
      "Dua perubahan sekaligus. (1) Seluruh gambar dicerminkan terhadap sumbu tegak: panah 30° menjadi 330°, dan lingkaran kiri atas pindah ke kanan atas. Rotasi tidak dapat menghasilkan perpindahan lingkaran tersebut sekaligus. (2) Warna ditukar: panah hitam menjadi putih, lingkaran putih menjadi hitam. Gambar ketiga (panah 120°, lingkaran kanan bawah) menjadi panah putih 240° dengan lingkaran hitam di kiri bawah.",
  },

  // ======================================================= Figural — Penalaran Matriks 3×3 (dua lapis)
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      bracketDots(0, 1),
      bracketDots(90, 2),
      bracketDots(180, 3),
      bracketDots(0, 2),
      bracketDots(90, 4),
      bracketDots(180, 6),
      bracketDots(0, 3),
      bracketDots(90, 6),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(bracketDots(90, 9)), mPanel(bracketDots(180, 6)), mPanel(bracketDots(270, 9)), mPanel(bracketDots(180, 9)), mPanel(bracketDots(0, 9))],
    key: "D",
    pembahasan:
      "Lapis rotasi: siku berputar 90° searah jarum jam dari kolom ke kolom (kiri atas → kanan atas → kanan bawah), sama pada setiap baris. Lapis jumlah: banyak titik = nomor baris × nomor kolom (1, 2, 3 / 2, 4, 6 / 3, 6, 9). Sel kosong: siku di kanan bawah dengan 9 titik.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      miniArrows(0, 1),
      miniArrows(180, 2),
      miniArrows(0, 3),
      miniArrows(90, 1),
      miniArrows(270, 2),
      miniArrows(90, 3),
      miniArrows(180, 1),
      miniArrows(0, 2),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(miniArrows(180, 3)), mPanel(miniArrows(180, 2)), mPanel(miniArrows(0, 3)), mPanel(miniArrows(270, 3)), mPanel(miniArrows(90, 3))],
    key: "A",
    pembahasan:
      "Lapis jumlah: banyak panah sama dengan nomor kolom (1, 2, 3). Lapis rotasi: arah awal tiap baris berputar 90° searah jarum jam (atas, kanan, bawah), dan di dalam baris arah berbalik 180° setiap pindah kolom. Baris ketiga: bawah → atas → bawah. Jawaban: tiga panah menghadap ke bawah.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([bw(1, 3), bw(2, 2), bw(3, 1), bw(2, 4), bw(3, 3), bw(4, 2), bw(3, 5), bw(4, 4), ""])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(bw(4, 4)), mPanel(bw(5, 4)), mPanel(bw(5, 3)), mPanel(bw(3, 5)), mPanel(bw(6, 2))],
    key: "C",
    pembahasan:
      "Dalam satu baris, titik hitam bertambah satu dan titik putih berkurang satu dari kolom ke kolom, sehingga jumlah titik per baris tetap (4, 6, lalu 8). Baris ketiga: 3 hitam + 5 putih → 4 hitam + 4 putih → 5 hitam + 3 putih.",
  },
  {
    subtes: "TIU",
    topic: "Figural — Penalaran Matriks 3×3",
    difficulty: 3,
    prompt: `Perhatikan matriks gambar berikut.\n${matrix([
      halfDots(0, 1),
      halfDots(45, 2),
      halfDots(90, 3),
      halfDots(135, 2),
      halfDots(180, 3),
      halfDots(225, 4),
      halfDots(270, 3),
      halfDots(315, 4),
      "",
    ])}\nGambar yang tepat untuk sel bertanda tanya adalah ...`,
    options: [mPanel(halfDots(315, 5)), mPanel(halfDots(0, 5)), mPanel(halfDots(0, 4)), mPanel(halfDots(45, 5)), mPanel(halfDots(180, 5))],
    key: "B",
    pembahasan:
      "Lapis rotasi: dibaca berurutan seperti membaca teks (kiri ke kanan, atas ke bawah), bagian hitam berputar 45° searah jarum jam setiap sel, sehingga sel kesembilan berputar 8 × 45° = 360° (kembali ke posisi awal, setengah kanan hitam). Lapis jumlah: banyak titik = nomor baris + nomor kolom − 1, sehingga sel baris 3 kolom 3 memuat 5 titik.",
  },
]
