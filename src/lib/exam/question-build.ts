/**
 * Validasi soal berstruktur (baris Excel / editor soal massal / pratinjau impor & AI) — fungsi murni.
 * Format sumber: jenis, subtes, pertanyaan, pilihan A–F, kunci, poin, topik, kesulitan, pembahasan.
 */

import { parseDifficulty, type ImportedQuestion } from "./import"
import { MAX_OPTIONS, MAX_PEMBAHASAN_LENGTH, MAX_PROMPT_LENGTH, OPTION_IDS, optionTooLong } from "./question-input"
import { formatTkpWeights, parseSubtes, parseTkpWeights, SKD_POINTS_PER_QUESTION, tkpWeightsError } from "./skd"
import { sanitizeRichText } from "./svg"
import type { QuestionType } from "@/generated/prisma/enums"

export type RawQuestion = {
  type: string
  prompt: string
  /** Teks pilihan A–F sesuai posisinya (kosong = tidak dipakai) */
  options?: string[]
  /** PG: huruf (A–F) · PG_TKP: "A:5|B:4|C:3|D:2|E:1" · B/S: Benar/Salah · Isian: jawaban dipisah "|" · Esai: kosong */
  key?: string
  points?: number | string | null
  topic?: string | null
  difficulty?: number | string | null
  /** TWK / TIU / TKP (opsional) */
  subtes?: string | null
  pembahasan?: string | null
}

const TYPE_ALIASES: Record<string, QuestionType> = {
  pg: "MULTIPLE_CHOICE",
  "pilihan ganda": "MULTIPLE_CHOICE",
  multiple_choice: "MULTIPLE_CHOICE",
  pg_tkp: "PG_TKP",
  "pg tkp": "PG_TKP",
  "pg-tkp": "PG_TKP",
  tkp: "PG_TKP",
  "pg berbobot": "PG_TKP",
  "pilihan ganda berbobot": "PG_TKP",
  bs: "TRUE_FALSE",
  "b/s": "TRUE_FALSE",
  "benar salah": "TRUE_FALSE",
  "benar/salah": "TRUE_FALSE",
  true_false: "TRUE_FALSE",
  isian: "SHORT_ANSWER",
  "isian singkat": "SHORT_ANSWER",
  short_answer: "SHORT_ANSWER",
  esai: "ESSAY",
  essay: "ESSAY",
  uraian: "ESSAY",
}

export function normalizeType(value: string): QuestionType | null {
  return TYPE_ALIASES[value.trim().toLowerCase().replace(/\s+/g, " ")] ?? null
}

const TRUE_WORDS = new Set(["benar", "b", "true", "ya", "1"])
const FALSE_WORDS = new Set(["salah", "s", "false", "tidak", "0"])

export function buildQuestion(raw: RawQuestion): { question: ImportedQuestion; error?: undefined } | { error: string; question?: undefined } {
  const key = String(raw.key ?? "").trim()
  // Jenis kosong + kunci berformat bobot → PG_TKP (memudahkan impor Excel CPNS).
  let type = normalizeType(raw.type ?? "") ?? (!String(raw.type ?? "").trim() && parseTkpWeights(key) ? "PG_TKP" : null)
  if (!type) return { error: `jenis soal "${raw.type ?? ""}" tidak dikenal (PG, PG_TKP, BS, Isian, Esai)` }
  // "PG" dengan kunci bobot diperlakukan sebagai PG_TKP.
  if (type === "MULTIPLE_CHOICE" && parseTkpWeights(key)) type = "PG_TKP"
  const prompt = sanitizeRichText(String(raw.prompt ?? "").trim())
  if (prompt.length < 5) return { error: "teks pertanyaan minimal 5 karakter" }
  if (prompt.length > MAX_PROMPT_LENGTH) return { error: "teks pertanyaan terlalu panjang" }

  const subtesText = String(raw.subtes ?? "").trim()
  const subtes = parseSubtes(subtesText) ?? (type === "PG_TKP" ? "TKP" : null)
  if (subtesText && !parseSubtes(subtesText)) return { error: `subtes "${subtesText}" tidak dikenal (TWK, TIU, TKP)` }
  if (type === "PG_TKP" && subtes !== "TKP") return { error: "soal berbobot (PG_TKP) hanya untuk subtes TKP" }
  if (subtes === "TKP" && type !== "PG_TKP") return { error: "soal TKP wajib berjenis PG_TKP dengan bobot A:5|B:4|…" }

  // Soal bersubtes: poin kosong = 5 (aturan SKD).
  const emptyPoints = raw.points === null || raw.points === undefined || raw.points === ""
  const pointsRaw = emptyPoints ? (subtes ? SKD_POINTS_PER_QUESTION : 1) : Number(String(raw.points).replace(",", "."))
  if (!Number.isFinite(pointsRaw) || pointsRaw < 0.5 || pointsRaw > 100) return { error: "poin harus 0,5–100" }
  if (type === "PG_TKP" && pointsRaw !== SKD_POINTS_PER_QUESTION) return { error: `poin soal TKP harus ${SKD_POINTS_PER_QUESTION} (bobot maksimum)` }
  const difficulty = parseDifficulty(raw.difficulty)
  if (difficulty === null) return { error: "kesulitan harus Mudah/Sedang/Sulit" }
  const topic = String(raw.topic ?? "").trim().slice(0, 100) || null
  const pembahasanRaw = String(raw.pembahasan ?? "").trim()
  if (pembahasanRaw.length > MAX_PEMBAHASAN_LENGTH) return { error: "pembahasan terlalu panjang" }
  const pembahasan = pembahasanRaw ? sanitizeRichText(pembahasanRaw) : null
  const base = { type, prompt, points: pointsRaw, topic, difficulty, subtes, pembahasan }

  if (type === "MULTIPLE_CHOICE" || type === "PG_TKP") {
    const slots = (raw.options ?? []).slice(0, MAX_OPTIONS).map((o) => String(o ?? "").trim())
    const filled = slots.map((text, i) => ({ text, letter: String.fromCharCode(65 + i) })).filter((o) => o.text)
    if (filled.length < 2) return { error: "pilihan ganda butuh minimal 2 pilihan" }
    if (filled.some((o) => optionTooLong(o.text))) return { error: "teks pilihan terlalu panjang (500 karakter, atau 12.000 bila bergambar SVG)" }
    const options = filled.map((o, i) => ({ id: OPTION_IDS[i], text: sanitizeRichText(o.text) }))

    if (type === "PG_TKP") {
      const weights = parseTkpWeights(key)
      if (!weights) return { error: "kunci TKP wajib berformat bobot, mis. A:5|B:4|C:3|D:2|E:1" }
      // Bobot ditulis per huruf posisi asli (A–F) → petakan ke id opsi yang dipadatkan.
      const scores: Record<string, number> = {}
      for (const [letter, value] of Object.entries(weights)) {
        const idx = filled.findIndex((o) => o.letter.toLowerCase() === letter)
        if (idx === -1) return { error: `bobot ${letter.toUpperCase()} menunjuk pilihan yang kosong` }
        scores[options[idx].id] = value
      }
      const problem = tkpWeightsError(scores, options.map((o) => o.id))
      if (problem) return { error: problem }
      return { question: { ...base, options, answerKey: { scores } } }
    }

    const letter = key.toUpperCase().replace(/[.)\s]/g, "")
    const correct = filled.findIndex((o) => o.letter === letter)
    if (correct === -1) return { error: key ? `kunci "${key}" tidak menunjuk pilihan yang terisi` : "kunci jawaban (A–F) wajib diisi" }
    return { question: { ...base, options, answerKey: { optionId: options[correct].id } } }
  }
  if (type === "TRUE_FALSE") {
    const k = key.toLowerCase()
    if (!TRUE_WORDS.has(k) && !FALSE_WORDS.has(k)) return { error: "kunci Benar/Salah wajib diisi" }
    return { question: { ...base, options: null, answerKey: { value: TRUE_WORDS.has(k) } } }
  }
  if (type === "SHORT_ANSWER") {
    const accepted = key
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20)
    if (accepted.length === 0) return { error: "isian singkat butuh minimal satu jawaban (pisahkan dengan |)" }
    if (accepted.some((a) => a.length > 200)) return { error: "tiap jawaban isian maksimal 200 karakter" }
    return { question: { ...base, options: null, answerKey: { accepted } } }
  }
  return { question: { ...base, options: null, answerKey: null } }
}

const TYPE_TO_RAW: Record<QuestionType, string> = { MULTIPLE_CHOICE: "PG", TRUE_FALSE: "BS", SHORT_ANSWER: "Isian", ESSAY: "Esai", PG_TKP: "PG_TKP" }

/** Kunci dalam format mentah (untuk revalidasi & ekspor): huruf, bobot, Benar/Salah, atau isian. */
export function rawKeyOf(q: Pick<ImportedQuestion, "type" | "options" | "answerKey">): string {
  const key = q.answerKey as { optionId?: string; value?: boolean; accepted?: string[]; scores?: Record<string, unknown> } | null | undefined
  const opts = Array.isArray(q.options) ? q.options : []
  if (q.type === "MULTIPLE_CHOICE") {
    const idx = opts.findIndex((o) => (o as { id?: unknown })?.id === key?.optionId)
    return idx >= 0 ? String.fromCharCode(65 + idx) : ""
  }
  if (q.type === "PG_TKP") {
    const scores = key?.scores && typeof key.scores === "object" ? key.scores : {}
    // Huruf mengikuti posisi opsi; nilai di-Number agar manipulasi tipe ditolak validasi.
    return opts.map((o, i) => `${String.fromCharCode(65 + i)}:${Number(scores[String((o as { id?: unknown })?.id)])}`).join("|")
  }
  if (q.type === "TRUE_FALSE") return key?.value === true ? "Benar" : key?.value === false ? "Salah" : ""
  if (q.type === "SHORT_ANSWER") return Array.isArray(key?.accepted) ? key.accepted.map(String).join("|") : ""
  return ""
}

/**
 * Validasi ulang soal hasil pratinjau impor/AI yang dikirim balik oleh klien —
 * data dari browser tidak dipercaya, jadi diubah ke bentuk mentah lalu dicek lagi.
 */
export function revalidateImported(input: unknown): ReturnType<typeof buildQuestion> {
  const q = (input ?? {}) as Partial<ImportedQuestion>
  const type = typeof q.type === "string" && q.type in TYPE_TO_RAW ? (q.type as QuestionType) : null
  if (!type) return { error: "jenis soal tidak valid" }
  const options = Array.isArray(q.options) ? q.options.map((o) => String((o as { text?: unknown })?.text ?? "")) : []
  return buildQuestion({
    type: TYPE_TO_RAW[type],
    prompt: String(q.prompt ?? ""),
    options,
    key: rawKeyOf({ type, options: q.options ?? null, answerKey: q.answerKey ?? null }),
    points: q.points as number,
    topic: q.topic,
    difficulty: q.difficulty,
    subtes: typeof q.subtes === "string" ? q.subtes : null,
    pembahasan: typeof q.pembahasan === "string" ? q.pembahasan : null,
  })
}

export { formatTkpWeights }
