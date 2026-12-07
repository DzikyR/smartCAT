import "server-only"
import { cache } from "react"
import { db } from "@/lib/db"
import { decryptSecret, maskSecret } from "@/lib/crypto/secret"
import { AI_PROVIDERS, validBaseUrl, type AiConfigSummary, type AiProvider, type ProviderPreference } from "./providers"

export { AI_PROVIDERS, OPENAI_COMPATIBLE_PRESETS, PROVIDER_NAME, validBaseUrl, type AiConfigSummary, type AiProvider, type ProviderPreference } from "./providers"

/**
 * Konfigurasi AI Generator: diatur Super Admin di /admin/ai (API key terenkripsi di
 * site_settings "ai.config"), dengan cadangan variabel lingkungan .env.
 * Prioritas: nilai dari database → .env → bawaan.
 *
 * Penyedia: Claude (Anthropic), Gemini (Google), dan "API lain" yang kompatibel OpenAI
 * (OpenAI, DeepSeek, Groq, OpenRouter, Mistral, Together, Ollama, dll.) lewat Base URL.
 */

export const AI_CONFIG_KEY = "ai.config"
export const DEFAULT_ANTHROPIC_MODEL = "claude-opus-5-5"
export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash"

/** Bentuk tersimpan (kunci API berupa teks terenkripsi). */
export type StoredAiConfig = {
  provider?: ProviderPreference
  anthropicKey?: string | null
  geminiKey?: string | null
  openaiKey?: string | null
  anthropicModel?: string | null
  geminiModel?: string | null
  openaiModel?: string | null
  openaiBaseUrl?: string | null
}

export type KeySource = "database" | "env" | null

export type ResolvedAiConfig = {
  preference: ProviderPreference
  anthropicKey: string | null
  geminiKey: string | null
  openaiKey: string | null
  anthropicModel: string
  geminiModel: string
  openaiModel: string | null
  openaiBaseUrl: string | null
  anthropicSource: KeySource
  geminiSource: KeySource
  openaiSource: KeySource
  /** Kunci tersimpan tetapi gagal dibuka (AUTH_SECRET berubah) */
  undecryptable: AiProvider[]
}

export async function loadStoredAiConfig(): Promise<StoredAiConfig> {
  const row = await db.siteSetting.findUnique({ where: { key: AI_CONFIG_KEY }, select: { value: true } })
  return (row?.value ?? {}) as StoredAiConfig
}

/** Dibaca per permintaan (tanpa cache lintas-permintaan) agar kunci baru langsung berlaku. */
export const getAiConfig = cache(async (): Promise<ResolvedAiConfig> => {
  let stored: StoredAiConfig = {}
  try {
    stored = await loadStoredAiConfig()
  } catch (e) {
    console.error("[ai] gagal memuat konfigurasi AI, memakai .env", e)
  }
  const undecryptable: AiProvider[] = []
  const fromDb = (sealed: string | null | undefined, provider: AiProvider) => {
    if (!sealed) return null
    const plain = decryptSecret(sealed)
    if (!plain) undecryptable.push(provider)
    return plain
  }
  const db = { anthropic: fromDb(stored.anthropicKey, "anthropic"), gemini: fromDb(stored.geminiKey, "gemini"), openai: fromDb(stored.openaiKey, "openai") }
  const env = { anthropic: process.env.ANTHROPIC_API_KEY || null, gemini: process.env.GEMINI_API_KEY || null, openai: process.env.OPENAI_API_KEY || null }
  const envPref = process.env.AI_PROVIDER?.toLowerCase()
  const baseUrl = stored.openaiBaseUrl || process.env.OPENAI_BASE_URL || null
  const source = (p: AiProvider): KeySource => (db[p] ? "database" : env[p] ? "env" : null)
  return {
    preference: stored.provider ?? ((AI_PROVIDERS as readonly string[]).includes(envPref ?? "") ? (envPref as AiProvider) : "auto"),
    anthropicKey: db.anthropic ?? env.anthropic,
    geminiKey: db.gemini ?? env.gemini,
    openaiKey: db.openai ?? env.openai,
    anthropicModel: stored.anthropicModel || process.env.ANTHROPIC_MODEL || DEFAULT_ANTHROPIC_MODEL,
    geminiModel: stored.geminiModel || process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL,
    openaiModel: stored.openaiModel || process.env.OPENAI_MODEL || null,
    openaiBaseUrl: baseUrl && validBaseUrl(baseUrl) ? baseUrl.replace(/\/+$/, "") : null,
    anthropicSource: source("anthropic"),
    geminiSource: source("gemini"),
    openaiSource: source("openai"),
    undecryptable,
  }
})

/** API lain siap dipakai bila kunci, Base URL, dan model terisi (Ollama lokal boleh tanpa kunci). */
const openaiReady = (c: ResolvedAiConfig) => !!c.openaiBaseUrl && !!c.openaiModel && (!!c.openaiKey || c.openaiBaseUrl.startsWith("http://"))

export function providerReady(c: ResolvedAiConfig, p: AiProvider) {
  return p === "anthropic" ? !!c.anthropicKey : p === "gemini" ? !!c.geminiKey : openaiReady(c)
}

/** Penyedia yang dipakai: sesuai preferensi bila siap; "auto" = Claude → Gemini → API lain. */
export function pickProvider(c: ResolvedAiConfig): AiProvider | null {
  if (c.preference !== "auto") return providerReady(c, c.preference) ? c.preference : null
  return AI_PROVIDERS.find((p) => providerReady(c, p)) ?? null
}

/** Nama model yang dipakai untuk penyedia. */
export const modelOf = (c: ResolvedAiConfig, p: AiProvider) => (p === "anthropic" ? c.anthropicModel : p === "gemini" ? c.geminiModel : (c.openaiModel ?? ""))

/** Ringkasan aman untuk UI (tanpa kunci utuh). */
export function describeAiConfig(c: ResolvedAiConfig): AiConfigSummary {
  const active = pickProvider(c)
  return {
    preference: c.preference,
    active,
    activeModel: active ? modelOf(c, active) : null,
    anthropic: { masked: maskSecret(c.anthropicKey), source: c.anthropicSource, model: c.anthropicModel },
    gemini: { masked: maskSecret(c.geminiKey), source: c.geminiSource, model: c.geminiModel },
    openai: { masked: maskSecret(c.openaiKey), source: c.openaiSource, model: c.openaiModel ?? "", baseUrl: c.openaiBaseUrl ?? "" },
    undecryptable: c.undecryptable,
  }
}
