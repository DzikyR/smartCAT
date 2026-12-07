import "server-only"
import ExcelJS from "exceljs"
import mammoth from "mammoth"
import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx"
import { MAX_IMPORT_QUESTIONS, parseQuestionImport, type ImportResult } from "./import"
import { buildQuestion } from "./question-build"

/**
 * Impor soal dari Microsoft Excel (.xlsx) & Word (.docx), serta templatnya.
 *
 *  - Excel: satu soal per baris dengan kolom Jenis | Subtes | Pertanyaan | A–F | Kunci | Poin | Topik
 *    | Kesulitan | Pembahasan (Subtes & Pembahasan opsional → templat lama tetap terbaca).
 *  - Word : teks bebas bernomor (format sama dengan tempel teks), dibaca sebagai teks polos.
 */

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024

const HEADER_ALIASES: Record<string, string> = {
  jenis: "type",
  tipe: "type",
  "jenis soal": "type",
  pertanyaan: "prompt",
  soal: "prompt",
  a: "A",
  b: "B",
  c: "C",
  d: "D",
  e: "E",
  f: "F",
  "pilihan a": "A",
  "pilihan b": "B",
  "pilihan c": "C",
  "pilihan d": "D",
  "pilihan e": "E",
  "pilihan f": "F",
  kunci: "key",
  "kunci jawaban": "key",
  jawaban: "key",
  poin: "points",
  bobot: "points",
  topik: "topic",
  kesulitan: "difficulty",
  "tingkat kesulitan": "difficulty",
  subtes: "subtes",
  "sub tes": "subtes",
  pembahasan: "pembahasan",
  penjelasan: "pembahasan",
  "bobot tkp": "key",
}

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ")

export async function parseExcel(buffer: ArrayBuffer): Promise<ImportResult> {
  const wb = new ExcelJS.Workbook()
  try {
    await wb.xlsx.load(buffer)
  } catch {
    return { questions: [], errors: ["Berkas bukan Excel (.xlsx) yang valid."] }
  }
  const ws = wb.worksheets.find((w) => norm(w.name) === "soal") ?? wb.worksheets[0]
  if (!ws) return { questions: [], errors: ["Berkas Excel tidak memiliki sheet."] }

  // Baris judul kolom: salah satu dari 10 baris pertama yang memuat "Pertanyaan".
  let headerRow = 0
  const columns: Record<string, number> = {}
  for (let r = 1; r <= Math.min(10, ws.rowCount) && !headerRow; r++) {
    const row = ws.getRow(r)
    const found: Record<string, number> = {}
    row.eachCell((cell, col) => {
      const key = HEADER_ALIASES[norm(cell.text)]
      if (key && !(key in found)) found[key] = col
    })
    if (found.prompt && found.type) {
      headerRow = r
      Object.assign(columns, found)
    }
  }
  if (!headerRow) return { questions: [], errors: ['Kolom "Jenis" dan "Pertanyaan" tidak ditemukan. Gunakan templat Excel SmartCAT.'] }

  const questions: ImportResult["questions"] = []
  const errors: string[] = []
  const text = (row: ExcelJS.Row, key: string) => (columns[key] ? row.getCell(columns[key]).text.trim() : "")

  for (let r = headerRow + 1; r <= ws.rowCount; r++) {
    const row = ws.getRow(r)
    const prompt = text(row, "prompt")
    const type = text(row, "type")
    if (!prompt && !type) continue // baris kosong
    if (questions.length + errors.length >= MAX_IMPORT_QUESTIONS) {
      errors.push(`Maksimal ${MAX_IMPORT_QUESTIONS} soal per impor.`)
      break
    }
    const result = buildQuestion({
      type,
      prompt,
      options: ["A", "B", "C", "D", "E", "F"].map((k) => text(row, k)),
      key: text(row, "key"),
      points: text(row, "points"),
      topic: text(row, "topic"),
      difficulty: text(row, "difficulty"),
      subtes: text(row, "subtes"),
      pembahasan: text(row, "pembahasan"),
    })
    if (result.question) questions.push(result.question)
    else errors.push(`Baris ${r}: ${result.error}.`)
  }
  return { questions, errors }
}

export async function parseWord(buffer: ArrayBuffer): Promise<ImportResult> {
  try {
    const { value } = await mammoth.extractRawText({ buffer: Buffer.from(buffer) })
    return parseQuestionImport(value)
  } catch {
    return { questions: [], errors: ["Berkas bukan Word (.docx) yang valid."] }
  }
}

// ---------------------------------------------------------------------------
// Templat
// ---------------------------------------------------------------------------

// Kolom: Jenis | Subtes | Pertanyaan | A–F | Kunci | Poin | Topik | Kesulitan | Pembahasan
const EXCEL_EXAMPLES = [
  [
    "PG",
    "TWK",
    "Kalimat berikut yang penulisannya sesuai EYD V adalah ...",
    "Kerja sama antar negara perlu di tingkatkan.",
    "Siapapun wajib hadir.",
    "Program non formal itu diminati.",
    "Kerja sama antarnegara perlu ditingkatkan.",
    "Rapat tetap di laksanakan.",
    "",
    "D",
    "",
    "Bahasa Indonesia — EYD V",
    "Sedang",
    "\"antar\" bentuk terikat (antarnegara); prefiks di- ditulis serangkai (ditingkatkan).",
  ],
  [
    "PG",
    "TIU",
    "2, 5, 11, 23, 47, ... Bilangan berikutnya adalah ...",
    "71",
    "89",
    "94",
    "95",
    "96",
    "",
    "D",
    "",
    "Numerik — Deret Angka",
    "Mudah",
    "Pola ×2 + 1: 47 × 2 + 1 = 95.",
  ],
  [
    "PG_TKP",
    "TKP",
    "Atasan meminta Anda merangkum aduan warga (memuat NIK) dengan aplikasi AI. Tindakan Anda adalah ...",
    "Mengunggah semua aduan ke AI publik",
    "Menolak memakai AI",
    "Menganonimkan data, memakai AI resmi instansi, lalu memverifikasi hasilnya",
    "Merangkum manual",
    "Memakai AI lalu memverifikasi hasilnya",
    "",
    "A:1|B:2|C:5|D:3|E:4",
    "",
    "Adaptasi TIK",
    "Sulit",
    "Skor 5: melindungi data pribadi + verifikasi keluaran AI.",
  ],
  ["BS", "", "Python membedakan huruf besar dan kecil.", "", "", "", "", "", "", "Benar", 1, "Pemrograman", "Mudah", ""],
  ["Esai", "", "Jelaskan perbedaan perulangan while dan for beserta contohnya!", "", "", "", "", "", "", "", 10, "Pemrograman", "Sulit", ""],
]

export async function buildExcelTemplate() {
  const wb = new ExcelJS.Workbook()
  wb.creator = "SmartCAT"
  const ws = wb.addWorksheet("Soal", { views: [{ state: "frozen", ySplit: 1 }] })
  ws.columns = [
    { header: "Jenis", key: "type", width: 9 },
    { header: "Subtes", key: "subtes", width: 8 },
    { header: "Pertanyaan", key: "prompt", width: 60 },
    { header: "A", width: 18 },
    { header: "B", width: 18 },
    { header: "C", width: 18 },
    { header: "D", width: 18 },
    { header: "E", width: 18 },
    { header: "F", width: 18 },
    { header: "Kunci", width: 22 },
    { header: "Poin", width: 7 },
    { header: "Topik", width: 22 },
    { header: "Kesulitan", width: 11 },
    { header: "Pembahasan", key: "pembahasan", width: 60 },
  ]
  const header = ws.getRow(1)
  header.font = { bold: true, color: { argb: "FFFFFFFF" } }
  header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1D4ED8" } }
  header.alignment = { vertical: "middle" }
  header.height = 22
  for (const ex of EXCEL_EXAMPLES) ws.addRow(ex)
  for (let r = 2; r <= 500; r++) {
    ws.getCell(r, 1).dataValidation = { type: "list", allowBlank: true, formulae: ['"PG,PG_TKP,BS,Isian,Esai"'] }
    ws.getCell(r, 2).dataValidation = { type: "list", allowBlank: true, formulae: ['"TWK,TIU,TKP"'] }
    ws.getCell(r, 13).dataValidation = { type: "list", allowBlank: true, formulae: ['"Mudah,Sedang,Sulit"'] }
    ws.getCell(r, 3).alignment = { wrapText: true, vertical: "top" }
    ws.getCell(r, 14).alignment = { wrapText: true, vertical: "top" }
  }

  const help = wb.addWorksheet("Petunjuk")
  help.getColumn(1).width = 120
  ;[
    "PETUNJUK PENGISIAN TEMPLAT SOAL SMARTCAT — SIMULASI CAT SKD CPNS 2026",
    "",
    "• Isi sheet \"Soal\": satu baris = satu soal. Hapus baris contoh sebelum mengunggah.",
    "• Jenis: PG (pilihan ganda 1 kunci), PG_TKP (pilihan berbobot 1–5), BS (benar/salah), Isian, Esai.",
    "• Subtes: TWK, TIU, atau TKP (kosongkan untuk soal umum non-CPNS).",
    "• SKD CPNS: TWK & TIU memakai PG 5 pilihan (A–E), benar = 5 poin. TKP memakai PG_TKP 5 pilihan (A–E).",
    "• PG: tulis huruf jawaban benar di kolom Kunci (mis. B).",
    "• PG_TKP: kolom Kunci berisi bobot tiap pilihan, mis. A:5|B:4|C:3|D:2|E:1 — nilai 1–5, masing-masing tepat sekali.",
    "• BS: Kunci = Benar/Salah. Isian: jawaban dipisah | (mis. def | define). Esai: Kunci dikosongkan.",
    "• Poin: kosong = 5 untuk soal bersubtes, 1 untuk soal umum. Soal TKP selalu 5 (bobot maksimum).",
    "• Pembahasan (opsional): penjelasan jawaban yang tampil di halaman pembahasan peserta.",
    "• Soal figural (TIU): tempel kode <svg viewBox=\"…\">…</svg> di Pertanyaan/Pilihan/Pembahasan; disanitasi otomatis.",
    "• Kesulitan: Mudah / Sedang / Sulit (kosong = Sedang). Topik opsional (mis. \"Numerik — Deret Angka\").",
    `• Maksimal ${MAX_IMPORT_QUESTIONS} soal per unggahan. Soal dengan kesalahan ditampilkan nomor barisnya.`,
  ].forEach((line, i) => {
    const cell = help.getCell(i + 1, 1)
    cell.value = line
    if (i === 0) cell.font = { bold: true, size: 13 }
  })
  return Buffer.from(await wb.xlsx.writeBuffer())
}

const WORD_EXAMPLE = [
  "1. Seorang ASN menerima parsel dari rekanan yang sedang mengikuti tender di instansinya. Tindakan yang sesuai ketentuan adalah ...",
  "A. Menyimpan parsel karena diterima tanpa sepengetahuannya",
  "B. Membagikan isi parsel kepada rekan kerja",
  "C. Mengembalikan parsel setelah tender selesai",
  "D. Menyerahkan parsel kepada atasan",
  "*E. Melaporkan gratifikasi kepada KPK paling lambat 30 hari kerja",
  "Subtes: TWK",
  "Topik: Integritas",
  "Kesulitan: Sedang",
  "Pembahasan: Gratifikasi yang berhubungan dengan jabatan wajib dilaporkan ke KPK paling lambat 30 hari kerja (Pasal 12C UU 20/2001).",
  "",
  "2. 3, 4, 8, 17, 33, ... Bilangan berikutnya adalah ...",
  "A. 49",
  "B. 54",
  "C. 58",
  "D. 62",
  "E. 66",
  "Kunci: C",
  "Subtes: TIU",
  "Topik: Numerik — Deret Angka",
  "Pembahasan: Selisih 1, 4, 9, 16 (kuadrat). Berikutnya +25 → 58.",
  "",
  "3. Rekan kerja meminjam akun aplikasi kepegawaian Anda karena akunnya terkunci. Sikap Anda adalah ...",
  "A. Memberikan kata sandi karena rekan terdesak",
  "B. Menolak, lalu membantunya menghubungi admin TI",
  "C. Mengirim laporan rekan memakai akun Anda",
  "D. Menolak meminjamkan akun",
  "E. Memberikan kata sandi lalu menggantinya",
  "Kunci: A:1|B:5|C:3|D:4|E:2",
  "Subtes: TKP",
  "Topik: Adaptasi TIK — Keamanan Siber",
  "Pembahasan: Skor 5 menjaga keamanan akun sekaligus membantu menyelesaikan masalah.",
  "",
  "4. Python membedakan huruf besar dan kecil.",
  "Kunci: Benar",
  "",
  "5. Jelaskan perbedaan perulangan while dan for beserta contohnya!",
  "Poin: 10",
  "Kesulitan: Sulit",
]

export async function buildWordTemplate() {
  const p = (text: string, opts: { bold?: boolean; italic?: boolean; color?: string } = {}) =>
    new Paragraph({ children: [new TextRun({ text, ...opts, font: "Calibri", size: 22 })] })
  const doc = new Document({
    creator: "SmartCAT",
    title: "Templat Soal SmartCAT",
    sections: [
      {
        children: [
          new Paragraph({ text: "Templat Soal SmartCAT — Simulasi CAT SKD CPNS 2026", heading: HeadingLevel.HEADING_1, alignment: AlignmentType.LEFT }),
          p("Petunjuk (hapus bagian petunjuk ini sebelum mengunggah):", { bold: true }),
          p("• Awali setiap soal dengan nomor yang DIKETIK manual, mis. \"1.\", \"2.\" — matikan penomoran otomatis Word.", { italic: true }),
          p("• Pilihan ganda: baris A. sampai E./F.; tandai jawaban benar dengan * di depan (*B.) atau baris \"Kunci: B\".", { italic: true }),
          p("• TKP (berbobot): \"Kunci: A:5|B:4|C:3|D:2|E:1\" — tiap nilai 1–5 dipakai tepat sekali.", { italic: true }),
          p("• \"Subtes: TWK/TIU/TKP\" untuk soal SKD (benar = 5 poin). \"Pembahasan: ...\" boleh beberapa paragraf.", { italic: true }),
          p("• Benar/Salah: tanpa pilihan, tulis \"Kunci: Benar\" atau \"Kunci: Salah\".", { italic: true }),
          p("• Isian singkat: tanpa pilihan, \"Kunci: jawaban1 | jawaban2\". Esai: tanpa pilihan dan tanpa kunci.", { italic: true }),
          p("• Opsional: \"Poin: 2\", \"Topik: ...\", \"Kesulitan: Mudah/Sedang/Sulit\".", { italic: true }),
          p(""),
          ...WORD_EXAMPLE.map((line) => p(line)),
        ],
      },
    ],
  })
  return Packer.toBuffer(doc)
}
