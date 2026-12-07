/**
 * Impor soal massal dari teks — fungsi murni (tanpa database).
 *
 * Format (antar-soal dipisah satu baris kosong):
 *
 *   1. Hasil dari 2 + 3 * 2 adalah ...
 *   A. 10
 *   *B. 8          ← tanda * = jawaban benar (atau baris "Kunci: B")
 *   C. 7
 *   Poin: 2        ← opsional (bawaan 1; soal bersubtes bawaan 5)
 *   Topik: Operator  ← opsional (Bank Soal)
 *
 *   Jelaskan perbedaan while dan do-while!   ← tanpa pilihan & kunci = esai
 *   Poin: 10
 *
 *   Python bersifat case-sensitive.
 *   Kunci: Benar   ← Benar/Salah tanpa pilihan = soal Benar/Salah
 *
 *   Kata kunci untuk mendefinisikan fungsi di Python adalah ...
 *   Kunci: def | define   ← teks lain tanpa pilihan = isian singkat (pisahkan dengan |)
 *
 * SmartCAT (SKD CPNS):
 *   Subtes: TWK | TIU | TKP
 *   Kunci: A:1|B:3|C:5|D:4|E:2   ← format bobot = soal TKP berbobot (PG_TKP)
 *   Pembahasan: ...               ← boleh berlanjut beberapa baris sampai akhir soal
 *   Blok <svg>…</svg> boleh ada di pertanyaan, pilihan, atau pembahasan.
 *
 * Bila soal diberi nomor ("1.", "2)"), pemisahan memakai nomor soal dan baris
 * kosong diabaikan — cocok untuk teks dari Word yang memisah tiap paragraf.
 * Baris opsional "Kesulitan: Mudah|Sedang|Sulit" mengatur tingkat kesulitan.
 */

import { MAX_OPTIONS, type QuestionAnswerKey, type QuestionOption } from "./question-input"
import { buildQuestion } from "./question-build"
import { parseTkpWeights } from "./skd"
import type { QuestionType } from "@/generated/prisma/enums"

export type ImportedQuestion = {
  type: QuestionType
  prompt: string
  options: QuestionOption[] | null
  answerKey: QuestionAnswerKey
  points: number
  topic: string | null
  difficulty: number
  subtes: "TWK" | "TIU" | "TKP" | null
  pembahasan: string | null
}

export type ImportResult = { questions: ImportedQuestion[]; errors: string[] }

const OPTION_LINE = /^(\*)?\s*([A-Fa-f])\s*[.)]\s+(.+)$/
const META_LINE = /^(kunci|jawaban|poin|bobot|topik|kesulitan|subtes|jenis|pembahasan)\s*:\s*(.*)$/i
const NUMBER_PREFIX = /^\s*\d{1,3}\s*[.)]\s+/
const TF_WORDS = new Set(["benar", "b", "true", "ya", "salah", "s", "false", "tidak"])

export const MAX_IMPORT_QUESTIONS = 200

/** Tingkat kesulitan dari teks/angka; null bila tidak dikenali. */
export function parseDifficulty(value: unknown): number | null {
  const v = String(value ?? "").trim().toLowerCase()
  if (!v) return 2
  if (["1", "mudah", "easy"].includes(v)) return 1
  if (["2", "sedang", "medium"].includes(v)) return 2
  if (["3", "sulit", "sukar", "hard"].includes(v)) return 3
  return null
}

/** Satukan blok <svg> yang terpecah beberapa baris menjadi satu baris agar tidak terbaca sebagai pilihan/keterangan. */
function joinSvgLines(text: string) {
  return text.replace(/<svg[\s>][\s\S]*?<\/svg\s*>/gi, (svg) => svg.replace(/\s*\n\s*/g, " "))
}

/** Pisah teks menjadi blok soal: per nomor soal bila ada, selain itu per baris kosong. */
export function splitQuestionBlocks(text: string) {
  const normalized = joinSvgLines(text.replace(/\r\n?/g, "\n"))
  const lines = normalized.split("\n")
  const numbered = lines.some((l) => NUMBER_PREFIX.test(l))
  if (!numbered) {
    return normalized
      .split(/\n\s*\n/)
      .map((b) => b.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== ""))
      .filter((b) => b.length > 0)
  }
  // Mode bernomor (mis. dari Word, tiap paragraf dipisah baris kosong): soal baru dimulai
  // pada baris bernomor, atau setelah baris kosong bila soal sebelumnya sudah "lengkap"
  // (punya pilihan/kunci/poin) dan baris itu bukan pilihan/keterangan — agar soal tanpa
  // nomor yang dicampur tetap terpisah, sementara pertanyaan multi-paragraf tetap utuh.
  // Pengecualian: paragraf setelah "Pembahasan:" adalah lanjutan pembahasan.
  const isDetail = (l: string) => OPTION_LINE.test(l.trim()) || META_LINE.test(l.trim())
  const blocks: { lines: string[]; closed: boolean; inPembahasan: boolean }[] = []
  let afterBlank = false
  for (const raw of lines) {
    if (raw.trim() === "") {
      afterBlank = true
      continue
    }
    const current = blocks[blocks.length - 1]
    const startsNew = NUMBER_PREFIX.test(raw) || !current || (afterBlank && current.closed && !current.inPembahasan && !isDetail(raw))
    if (startsNew) blocks.push({ lines: [], closed: false, inPembahasan: false })
    const block = blocks[blocks.length - 1]
    block.lines.push(raw.trimEnd())
    const meta = META_LINE.exec(raw.trim())
    if (meta) block.inPembahasan = meta[1].toLowerCase() === "pembahasan"
    if (isDetail(raw)) block.closed = true
    afterBlank = false
  }
  // Judul/petunjuk sebelum soal bernomor pertama (tanpa pilihan/kunci) diabaikan.
  if (blocks.length > 1 && !NUMBER_PREFIX.test(blocks[0].lines[0]) && !blocks[0].closed) blocks.shift()
  return blocks.map((b) => b.lines)
}

export function parseQuestionImport(text: string): ImportResult {
  const blocks = splitQuestionBlocks(text)

  const questions: ImportedQuestion[] = []
  const errors: string[] = []
  if (blocks.length > MAX_IMPORT_QUESTIONS) {
    return { questions: [], errors: [`Maksimal ${MAX_IMPORT_QUESTIONS} soal per impor (terdeteksi ${blocks.length}).`] }
  }

  blocks.forEach((lines, index) => {
    const no = index + 1
    const promptLines: string[] = []
    const options: { letter: string; text: string; correct: boolean }[] = []
    const meta: Record<string, string> = {}
    const pembahasanLines: string[] = []
    let inPembahasan = false

    for (const raw of lines) {
      const line = raw.trim()
      const m = META_LINE.exec(line)
      if (m) {
        const field = m[1].toLowerCase()
        inPembahasan = field === "pembahasan"
        if (inPembahasan) {
          if (m[2].trim()) pembahasanLines.push(m[2].trim())
        } else meta[field === "jawaban" ? "kunci" : field === "bobot" ? "poin" : field] = m[2].trim()
        continue
      }
      if (inPembahasan) {
        pembahasanLines.push(line)
        continue
      }
      const opt = OPTION_LINE.exec(line)
      if (opt && promptLines.length > 0) {
        options.push({ letter: opt[2].toUpperCase(), text: opt[3].trim(), correct: !!opt[1] })
        continue
      }
      if (options.length > 0) {
        // Baris lanjutan dari pilihan sebelumnya.
        options[options.length - 1].text += ` ${line}`
        continue
      }
      promptLines.push(promptLines.length === 0 ? line.replace(NUMBER_PREFIX, "") : raw)
    }

    const prompt = promptLines.join("\n").trim()
    const head = `Soal ${no}${prompt ? ` ("${prompt.slice(0, 40)}${prompt.length > 40 ? "…" : ""}")` : ""}`
    const fail = (message: string) => void errors.push(`${head}: ${message}.`)
    if (meta.kesulitan !== undefined && parseDifficulty(meta.kesulitan) === null) return fail(`Kesulitan harus Mudah/Sedang/Sulit (tertulis "${meta.kesulitan}")`)
    if (meta.poin !== undefined) {
      const n = Number(meta.poin.replace(",", "."))
      if (!Number.isFinite(n) || n < 0.5 || n > 100) return fail(`Poin harus 0,5–100 (tertulis "${meta.poin}")`)
    }

    let key = meta.kunci ?? ""
    let type = meta.jenis ?? ""
    const slots: string[] = []
    if (options.length > 0) {
      if (options.length < 2) return fail("pilihan ganda butuh minimal 2 pilihan")
      if (options.length > MAX_OPTIONS) return fail(`maksimal ${MAX_OPTIONS} pilihan`)
      if (new Set(options.map((o) => o.letter)).size !== options.length) return fail("huruf pilihan tidak boleh berulang")
      // Pilihan ditempatkan sesuai urutan tulis (huruf dipakai untuk mencocokkan kunci).
      options.forEach((o) => slots.push(o.text))
      const weights = parseTkpWeights(key)
      if (weights) {
        // Petakan huruf bobot → posisi pilihan sesuai huruf yang ditulis.
        key = Object.entries(weights)
          .map(([letter, v]) => {
            const idx = options.findIndex((o) => o.letter.toLowerCase() === letter)
            return `${idx === -1 ? letter.toUpperCase() : String.fromCharCode(65 + idx)}:${v}`
          })
          .join("|")
        if (!type) type = "PG_TKP"
      } else {
        const marked = options.filter((o) => o.correct)
        if (marked.length > 1) return fail("tandai hanya satu jawaban benar")
        let correct = options.findIndex((o) => o.correct)
        if (correct === -1 && key) correct = options.findIndex((o) => o.letter === key.trim().toUpperCase().replace(/[.)]$/, ""))
        if (correct === -1) return fail('jawaban benar belum ditandai (awali pilihan dengan * atau tulis "Kunci: B")')
        key = String.fromCharCode(65 + correct)
        if (!type) type = "PG"
      }
    } else if (!type) {
      type = !key ? "Esai" : TF_WORDS.has(key.toLowerCase()) ? "BS" : "Isian"
    }

    const r = buildQuestion({
      type,
      prompt,
      options: slots,
      key,
      points: meta.poin ?? null,
      topic: meta.topik ?? null,
      difficulty: meta.kesulitan ?? null,
      subtes: meta.subtes ?? null,
      pembahasan: pembahasanLines.join("\n").trim() || null,
    })
    if (r.question) questions.push(r.question)
    else fail(r.error)
  })

  return { questions, errors }
}
