import { z } from "zod"
import { fail, formObject, zodFieldErrors } from "@/lib/action-result"
import { intIn } from "@/lib/validation"
import type { QuestionType } from "@/generated/prisma/enums"
import { hasSvg } from "./rich-text"
import { parseSubtes, tkpWeightsError } from "./skd"
import { sanitizeRichText } from "./svg"

/**
 * Validasi isian soal (dipakai soal ujian/kuis dan Bank Soal).
 * Pilihan ganda disimpan sebagai [{ id: "a".."f", text }] dengan kunci { optionId }.
 */

export const MAX_OPTIONS = 6
export const OPTION_IDS = "abcdef"
export const MAX_QUESTIONS_PER_TASK = 200
export const QUESTION_TYPES = ["MULTIPLE_CHOICE", "TRUE_FALSE", "SHORT_ANSWER", "ESSAY", "PG_TKP"] as const
/** Teks soal & pembahasan boleh memuat <svg> (figural) sehingga batasnya lebih longgar. */
export const MAX_PROMPT_LENGTH = 40_000
export const MAX_PEMBAHASAN_LENGTH = 40_000
/** Teks opsi biasa maks 500 karakter; opsi bergambar (<svg>) maks 12.000. */
export const optionTooLong = (text: string) => text.length > (hasSvg(text) ? 12_000 : 500)

export type QuestionOption = { id: string; text: string }
export type QuestionAnswerKey = { optionId?: string | null; value?: boolean; accepted?: string[]; scores?: Record<string, number> } | null

export const questionSchema = z.object({
  type: z.enum(QUESTION_TYPES, "Pilih jenis soal"),
  prompt: z
    .string()
    .trim()
    .min(5, "Minimal 5 karakter")
    .max(MAX_PROMPT_LENGTH)
    .transform((v) => sanitizeRichText(v)),
  points: z.coerce.number("Poin harus angka").min(0.5, "Poin 0,5–100").max(100, "Poin 0,5–100"),
  order: intIn(0, 999, "Urutan").default(0),
})

const bankExtras = z.object({
  topic: z
    .string()
    .trim()
    .max(100, "Maksimal 100 karakter")
    .optional()
    .transform((v) => v || null),
  difficulty: z.coerce.number().int().min(1, "Pilih tingkat kesulitan").max(3, "Pilih tingkat kesulitan").default(2),
})

/** Kolom CPNS — dipakai soal bank maupun soal ujian. */
const cpnsExtras = z.object({
  subtes: z
    .string()
    .optional()
    .transform((v) => parseSubtes(v)),
  pembahasan: z
    .string()
    .trim()
    .max(MAX_PEMBAHASAN_LENGTH, "Pembahasan terlalu panjang")
    .optional()
    .transform((v) => (v ? sanitizeRichText(v) : null)),
})

/** Bangun options & answerKey dari form sesuai jenis soal. */
export function parseAnswer(type: QuestionType, formData: FormData) {
  const errors: Record<string, string> = {}
  if (type === "PG_TKP") {
    // Bobot per opsi dari input "score_i" (1–5, unik).
    const options: QuestionOption[] = []
    const scores: Record<string, number> = {}
    for (let i = 0; i < MAX_OPTIONS; i++) {
      const text = String(formData.get(`option_${i}`) ?? "").trim()
      if (!text) continue
      if (optionTooLong(text)) errors[`option_${i}`] = "Teks pilihan terlalu panjang"
      const id = OPTION_IDS[options.length]
      options.push({ id, text: sanitizeRichText(text) })
      scores[id] = Number(String(formData.get(`score_${i}`) ?? "").trim())
    }
    const problem = tkpWeightsError(scores, options.map((o) => o.id))
    if (problem) errors.options = problem.charAt(0).toUpperCase() + problem.slice(1)
    return { errors, options, answerKey: { scores } }
  }
  if (type === "MULTIPLE_CHOICE") {
    const options: QuestionOption[] = []
    let correctId: string | null = null
    const correctRaw = String(formData.get("correct") ?? "")
    for (let i = 0; i < MAX_OPTIONS; i++) {
      const text = String(formData.get(`option_${i}`) ?? "").trim()
      if (!text) continue
      if (optionTooLong(text)) errors[`option_${i}`] = "Teks pilihan terlalu panjang"
      const id = OPTION_IDS[options.length]
      options.push({ id, text: sanitizeRichText(text) })
      if (correctRaw === String(i)) correctId = id
    }
    if (options.length < 2) errors.options = "Isi minimal 2 pilihan jawaban"
    else if (!correctId) errors.options = "Tandai satu jawaban yang benar (pada pilihan yang terisi)"
    return { errors, options, answerKey: { optionId: correctId } }
  }
  if (type === "TRUE_FALSE") {
    const value = formData.get("tf")
    if (value !== "true" && value !== "false") errors.tf = "Pilih jawaban yang benar"
    return { errors, options: null, answerKey: { value: value === "true" } }
  }
  if (type === "SHORT_ANSWER") {
    const accepted = String(formData.get("accepted") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20)
    if (accepted.length === 0) errors.accepted = "Isi minimal satu jawaban yang diterima"
    if (accepted.some((a) => a.length > 200)) errors.accepted = "Tiap jawaban maksimal 200 karakter"
    return { errors, options: null, answerKey: { accepted } }
  }
  return { errors, options: null, answerKey: null } // ESSAY: dinilai manual
}

/** Soal ujian/kuis dari FormData. */
export function parseQuestionForm(formData: FormData) {
  const parsed = questionSchema.safeParse(formObject(formData))
  const cpns = cpnsExtras.safeParse(formObject(formData))
  const type = parsed.success ? parsed.data.type : "ESSAY"
  const answer = parseAnswer(type, formData)
  if (!parsed.success || !cpns.success || Object.keys(answer.errors).length) {
    return {
      error: fail("Periksa kembali isian yang ditandai.", {
        ...(parsed.success ? {} : zodFieldErrors(parsed.error)),
        ...(cpns.success ? {} : zodFieldErrors(cpns.error)),
        ...answer.errors,
      }),
    }
  }
  return { data: { ...parsed.data, ...cpns.data, options: answer.options ?? undefined, answerKey: answer.answerKey ?? undefined } }
}

/** Butir Bank Soal dari FormData (tambahan: topik & tingkat kesulitan). */
export function parseBankForm(formData: FormData) {
  const question = parseQuestionForm(formData)
  const extras = bankExtras.safeParse(formObject(formData))
  if (question.error || !extras.success) {
    const fieldErrors = { ...(question.error && !question.error.ok ? question.error.fieldErrors : {}), ...(extras.success ? {} : zodFieldErrors(extras.error)) }
    return { error: fail("Periksa kembali isian yang ditandai.", fieldErrors) }
  }
  // Butir bank tidak punya urutan.
  const { prompt, type, points, options, answerKey, subtes, pembahasan } = question.data
  return { data: { prompt, type, points, options, answerKey, subtes, pembahasan, ...extras.data } }
}
