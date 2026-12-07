import "server-only"
import Anthropic from "@anthropic-ai/sdk"
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod"
import { z } from "zod"
import type { ImportResult } from "@/lib/exam/import"
import { buildQuestion } from "@/lib/exam/question-build"
import { SYSTEM_PROMPT, userMessage, type ExtractInput, type GenerateInput } from "./prompt"
import { getAiConfig, pickProvider, type AiProvider, type ResolvedAiConfig } from "./config"

/**
 * AI Question Generator & Extractor — dipanggil hanya dari Server Action.
 *
 * Penyedia & API key: diatur Super Admin di /admin/ai (terenkripsi di database), cadangan .env
 * (ANTHROPIC_API_KEY / GEMINI_API_KEY). Mode "auto": Claude diutamakan, Gemini cadangan.
 * Keluaran = Structured JSON (skema di bawah) → dikonversi ke ImportedQuestion lewat
 * buildQuestion (validasi impor yang sama: bobot TKP unik 1–5, sanitasi SVG) → layar
 * Pratinjau Impor. Tidak ada yang tersimpan ke database dari sini.
 */

export const AI_MAX_COUNT = 20

const AiQuestion = z.object({
  subtes: z.enum(["TWK", "TIU", "TKP"]),
  topik: z.string(),
  kesulitan: z.enum(["Mudah", "Sedang", "Sulit"]),
  pertanyaan: z.string(),
  pilihan: z.array(z.string()),
  kunci: z.string(),
  bobot_tkp: z.array(z.number().int()),
  pembahasan: z.string(),
})
const AiOutput = z.object({ soal: z.array(AiQuestion) })
type AiOutput = z.infer<typeof AiOutput>

export type { AiProvider }

/** Penyedia aktif sesuai pengaturan Super Admin / .env; null bila belum ada API key. */
export async function aiProvider(): Promise<AiProvider | null> {
  return pickProvider(await getAiConfig())
}

export class AiError extends Error {}

async function callClaude(config: ResolvedAiConfig, input: ExtractInput | GenerateInput): Promise<AiOutput> {
  const client = new Anthropic({ apiKey: config.anthropicKey ?? undefined, timeout: 15 * 60_000 })
  try {
    // Streaming: keluaran puluhan soal (+ SVG) bisa panjang; finalMessage() mengembalikan parsed_output.
    // fallbacks "default": bila diblokir pengklasifikasi keamanan, server menjalankan ulang di model cadangan.
    const stream = client.beta.messages.stream({
      model: config.anthropicModel,
      max_tokens: 64_000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "high", format: zodOutputFormat(AiOutput) },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: userMessage(input) }],
    })
    const message = await stream.finalMessage()
    if (message.stop_reason === "refusal") throw new AiError("Permintaan ditolak oleh model AI. Ubah teks sumber/catatan lalu coba lagi.")
    if (message.stop_reason === "max_tokens") throw new AiError("Keluaran AI terpotong. Kurangi jumlah soal per permintaan.")
    if (!message.parsed_output) throw new AiError("Keluaran AI tidak sesuai format. Coba lagi.")
    return message.parsed_output
  } catch (e) {
    if (e instanceof AiError) throw e
    if (e instanceof Anthropic.AuthenticationError) throw new AiError("API key Claude tidak valid. Periksa di Administrasi → Pengaturan AI.")
    if (e instanceof Anthropic.RateLimitError) throw new AiError("Batas pemakaian API Claude tercapai. Coba beberapa saat lagi.")
    if (e instanceof Anthropic.APIError) throw new AiError(`Layanan Claude bermasalah (${e.status ?? "jaringan"}). Coba lagi.`)
    throw e
  }
}

async function callGemini(config: ResolvedAiConfig, input: ExtractInput | GenerateInput): Promise<AiOutput> {
  const model = config.geminiModel
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": config.geminiKey ?? "" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: userMessage(input) }] }],
      generationConfig: { responseMimeType: "application/json", responseJsonSchema: z.toJSONSchema(AiOutput), maxOutputTokens: 65_536 },
    }),
    signal: AbortSignal.timeout(15 * 60_000),
  })
  if (res.status === 401 || res.status === 403) throw new AiError("API key Gemini tidak valid. Periksa di Administrasi → Pengaturan AI.")
  if (res.status === 429) throw new AiError("Batas pemakaian API Gemini tercapai. Coba beberapa saat lagi.")
  if (!res.ok) throw new AiError(`Layanan Gemini bermasalah (${res.status}). Coba lagi.`)
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[] }
  const candidate = data.candidates?.[0]
  if (candidate?.finishReason === "MAX_TOKENS") throw new AiError("Keluaran AI terpotong. Kurangi jumlah soal per permintaan.")
  const text = candidate?.content?.parts?.map((p) => p.text ?? "").join("") ?? ""
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    throw new AiError("Keluaran AI tidak sesuai format. Coba lagi.")
  }
  const parsed = AiOutput.safeParse(json)
  if (!parsed.success) throw new AiError("Keluaran AI tidak sesuai format. Coba lagi.")
  return parsed.data
}

/**
 * API lain yang kompatibel OpenAI (OpenAI, DeepSeek, Groq, OpenRouter, Mistral, Together, Ollama, …):
 * POST {baseUrl}/chat/completions dengan mode JSON. Skema disertakan di instruksi karena tidak
 * semua penyedia mendukung json_schema; keluaran tetap divalidasi zod + buildQuestion.
 */
async function callOpenAICompatible(config: ResolvedAiConfig, input: ExtractInput | GenerateInput): Promise<AiOutput> {
  const schema = JSON.stringify(z.toJSONSchema(AiOutput))
  const res = await fetch(`${config.openaiBaseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(config.openaiKey ? { Authorization: `Bearer ${config.openaiKey}` } : {}) },
    body: JSON.stringify({
      model: config.openaiModel,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `${SYSTEM_PROMPT}\n\nSkema JSON keluaran (wajib persis):\n${schema}` },
        { role: "user", content: userMessage(input) },
      ],
    }),
    signal: AbortSignal.timeout(15 * 60_000),
  })
  if (res.status === 401 || res.status === 403) throw new AiError("API key penyedia AI ditolak. Periksa di Administrasi → Pengaturan AI.")
  if (res.status === 404) throw new AiError(`Model "${config.openaiModel}" atau Base URL tidak ditemukan.`)
  if (res.status === 429) throw new AiError("Batas pemakaian API penyedia tercapai. Coba beberapa saat lagi.")
  if (!res.ok) throw new AiError(`Penyedia AI membalas status ${res.status}. Coba lagi.`)
  const data = (await res.json()) as { choices?: { message?: { content?: string | null }; finish_reason?: string }[] }
  const choice = data.choices?.[0]
  if (choice?.finish_reason === "length") throw new AiError("Keluaran AI terpotong. Kurangi jumlah soal per permintaan.")
  let json: unknown
  try {
    json = JSON.parse(choice?.message?.content ?? "")
  } catch {
    throw new AiError("Keluaran AI tidak sesuai format JSON. Coba lagi atau pilih model lain.")
  }
  const parsed = AiOutput.safeParse(json)
  if (!parsed.success) throw new AiError("Keluaran AI tidak sesuai skema soal. Coba lagi atau pilih model yang lebih kuat.")
  return parsed.data
}

/** Ubah keluaran AI menjadi soal pratinjau; soal yang tidak lolos validasi dicatat sebagai error. */
export function aiToImport(output: AiOutput, forceSubtes: string | null): ImportResult {
  const result: ImportResult = { questions: [], errors: [] }
  output.soal.forEach((s, i) => {
    const head = `Soal AI ${i + 1} (${s.subtes} · ${s.topik || "tanpa topik"})`
    if (forceSubtes && s.subtes !== forceSubtes) return void result.errors.push(`${head}: subtes tidak sesuai permintaan (${forceSubtes}).`)
    const isTkp = s.subtes === "TKP"
    const r = buildQuestion({
      type: isTkp ? "PG_TKP" : "PG",
      subtes: s.subtes,
      prompt: s.pertanyaan,
      options: s.pilihan,
      key: isTkp ? s.bobot_tkp.map((v, j) => `${String.fromCharCode(65 + j)}:${v}`).join("|") : s.kunci,
      topic: s.topik,
      difficulty: s.kesulitan,
      pembahasan: s.pembahasan,
    })
    if (r.question) {
      if (r.question.options?.length !== 5) result.errors.push(`${head}: harus tepat 5 pilihan.`)
      else result.questions.push(r.question)
    } else result.errors.push(`${head}: ${r.error}.`)
  })
  return result
}

export async function generateQuestions(input: ExtractInput | GenerateInput): Promise<ImportResult & { provider: AiProvider }> {
  const config = await getAiConfig()
  const provider = pickProvider(config)
  if (!provider) throw new AiError("AI belum dikonfigurasi: Super Admin perlu menempelkan API key di Administrasi → Pengaturan AI (atau mengisi .env).")
  const output =
    provider === "anthropic" ? await callClaude(config, input) : provider === "gemini" ? await callGemini(config, input) : await callOpenAICompatible(config, input)
  const forced = input.mode === "generate" ? input.subtes : input.subtes
  return { ...aiToImport({ soal: output.soal.slice(0, AI_MAX_COUNT) }, forced), provider }
}

/**
 * Hasil uji koneksi. `rejected` = penyedia menolak secara pasti (kunci tidak valid/dicabut, tanpa izin,
 * atau nama model salah) — kunci TIDAK boleh disimpan. Gangguan jaringan/kuota/server (rejected=false)
 * bukan bukti kunci salah. Validasi format kunci sengaja longgar: penyedia sendiri penentu keabsahan,
 * sehingga perubahan format kunci di masa depan tidak memutus aplikasi.
 */
export type ConnectionResult = { ok: boolean; rejected: boolean; message: string }

/** Uji koneksi tanpa membuat soal (hampir tanpa biaya): ambil info model dari penyedia. */
export async function testAiConnection(provider: AiProvider, key: string, model: string, baseUrl?: string | null): Promise<ConnectionResult> {
  const pass = (message: string): ConnectionResult => ({ ok: true, rejected: false, message })
  const reject = (message: string): ConnectionResult => ({ ok: false, rejected: true, message })
  const unreachable = (message: string): ConnectionResult => ({ ok: false, rejected: false, message })
  try {
    if (provider === "openai") {
      if (!baseUrl) return unreachable("Isi Base URL penyedia terlebih dahulu.")
      const res = await fetch(`${baseUrl.replace(/\/+$/, "")}/models`, {
        headers: key ? { Authorization: `Bearer ${key}` } : {},
        signal: AbortSignal.timeout(20_000),
      })
      if (res.status === 401 || res.status === 403) return reject("API key ditolak oleh penyedia.")
      if (!res.ok) return unreachable(`Penyedia membalas status ${res.status} (periksa Base URL).`)
      const list = ((await res.json().catch(() => null)) as { data?: { id?: string }[] } | null)?.data ?? []
      const found = !model || list.length === 0 || list.some((m) => m.id === model)
      return found ? pass(`Terhubung ke ${new URL(baseUrl).host}${model ? ` — model ${model} tersedia` : ""}.`) : reject(`Terhubung, tetapi model "${model}" tidak ada di daftar penyedia.`)
    }
    if (provider === "anthropic") {
      const client = new Anthropic({ apiKey: key, timeout: 20_000, maxRetries: 0 })
      const info = await client.models.retrieve(model)
      return pass(`Terhubung ke Claude — model ${info.display_name ?? info.id} tersedia.`)
    }
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}`, {
      headers: { "x-goog-api-key": key },
      signal: AbortSignal.timeout(20_000),
    })
    if (res.ok) return pass(`Terhubung ke Gemini — model ${model} tersedia.`)
    if (res.status === 400 || res.status === 401 || res.status === 403) return reject("API key Gemini ditolak oleh Google (tidak valid, dicabut, atau API belum diaktifkan).")
    if (res.status === 404) return reject(`Model Gemini "${model}" tidak ditemukan.`)
    return unreachable(`Gemini membalas status ${res.status}.`)
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return reject("API key Claude ditolak (tidak valid atau dicabut).")
    if (e instanceof Anthropic.NotFoundError) return reject(`Model Claude "${model}" tidak ditemukan untuk API key ini.`)
    if (e instanceof Anthropic.PermissionDeniedError) return reject("API key Claude tidak memiliki izin untuk model ini.")
    if (e instanceof Anthropic.RateLimitError) return unreachable("Batas pemakaian tercapai; API key valid tetapi coba lagi nanti.")
    if (e instanceof Anthropic.APIError) return unreachable(`Claude membalas status ${e.status ?? "jaringan"}.`)
    return unreachable("Tidak dapat terhubung (periksa koneksi internet server).")
  }
}
