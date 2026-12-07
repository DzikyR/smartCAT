"use server"

import { requireRole } from "@/lib/auth/dal"
import { STAFF } from "@/lib/auth/roles"
import { audit } from "@/lib/audit"
import { isFeatureEnabled } from "@/lib/features/access"
import { FEATURE_DISABLED } from "@/lib/features/registry"
import { rateLimit } from "@/lib/rate-limit"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { parseSubtes } from "@/lib/exam/skd"
import type { ImportResult } from "@/lib/exam/import"
import { findMateri } from "@/lib/ai/kisi-kisi"
import { AI_MAX_COUNT, AiError, generateQuestions } from "@/lib/ai/generate"

const MAX_SOURCE = 60_000
const DIFFICULTIES = ["campuran", "Mudah", "Sedang", "Sulit"]

/**
 * AI Question Generator & Extractor. Hasil TIDAK disimpan — dikembalikan ke layar
 * Pratinjau Impor; penyimpanan lewat saveImported(…, "ai") dengan validasi ulang server.
 */
export async function generateAiQuestions(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<ImportResult & { provider: string }>> {
  const user = await requireRole(...STAFF)
  if (!(await isFeatureEnabled("bank-soal.ai", user.role))) return fail(FEATURE_DISABLED)
  // Pemanggilan AI mahal & lama: 10 permintaan per jam per pengguna.
  if (!rateLimit(`ai:${user.id}`, 10, 60 * 60_000).ok) return fail("Batas 10 permintaan AI per jam tercapai. Coba lagi nanti.")

  const mode = String(formData.get("mode") ?? "")
  const count = Number(formData.get("count") ?? 0)
  if (!Number.isInteger(count) || count < 1 || count > AI_MAX_COUNT) return fail("Periksa isian.", { count: `Isi 1–${AI_MAX_COUNT}` })

  let input: Parameters<typeof generateQuestions>[0]
  if (mode === "extract") {
    const text = String(formData.get("text") ?? "").trim()
    if (text.length < 20) return fail("Periksa isian.", { text: "Tempel teks/contoh soal minimal 20 karakter" })
    if (text.length > MAX_SOURCE) return fail("Periksa isian.", { text: `Maksimal ${MAX_SOURCE.toLocaleString("id-ID")} karakter` })
    input = { mode: "extract", text, subtes: parseSubtes(formData.get("subtes")), count }
  } else if (mode === "generate") {
    const subtes = parseSubtes(formData.get("subtes"))
    if (!subtes) return fail("Periksa isian.", { subtes: "Pilih subtes" })
    const materi = findMateri(subtes, String(formData.get("materi") ?? ""))
    if (!materi) return fail("Periksa isian.", { materi: "Pilih materi kisi-kisi" })
    const difficulty = String(formData.get("difficulty") ?? "campuran")
    if (!DIFFICULTIES.includes(difficulty)) return fail("Periksa isian.", { difficulty: "Pilih tingkat kesulitan" })
    const extra = String(formData.get("extra") ?? "").trim().slice(0, 2000)
    input = { mode: "generate", subtes, materi: materi.label, materiDetail: materi.detail, count, difficulty, extra }
  } else return fail("Mode tidak dikenal.")

  try {
    const result = await generateQuestions(input)
    await audit("QUESTIONS_AI_GENERATED", { userId: user.id, entity: "AI", metadata: { mode, provider: result.provider, requested: count, valid: result.questions.length, invalid: result.errors.length } })
    if (result.questions.length === 0) return fail(result.errors[0] ?? "AI tidak menghasilkan soal yang valid. Coba lagi.")
    return ok(undefined, result)
  } catch (e) {
    if (e instanceof AiError) return fail(e.message)
    console.error("[ai] gagal membuat soal", e)
    return fail("Gagal menghubungi layanan AI. Coba lagi.")
  }
}
