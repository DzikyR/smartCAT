"use server"

import { refresh } from "next/cache"
import { z } from "zod"
import { db } from "@/lib/db"
import { audit } from "@/lib/audit"
import { requireRole } from "@/lib/auth/dal"
import { rateLimit } from "@/lib/rate-limit"
import { fail, formObject, ok, zodFail, type ActionResult } from "@/lib/action-result"
import { encryptSecret, maskSecret } from "@/lib/crypto/secret"
import { AI_CONFIG_KEY, AI_PROVIDERS, getAiConfig, loadStoredAiConfig, modelOf, PROVIDER_NAME, validBaseUrl, type AiProvider, type StoredAiConfig } from "@/lib/ai/config"
import { testAiConnection } from "@/lib/ai/generate"

const MODEL = /^[A-Za-z0-9._:\-/]{2,80}$/
const optionalModel = z
  .string()
  .trim()
  .optional()
  .refine((v) => !v || MODEL.test(v), "Nama model tidak valid")
  .transform((v) => v || null)

const schema = z.object({
  provider: z.enum(["auto", "anthropic", "gemini", "openai"], "Pilih penyedia"),
  // Kosong = kunci tersimpan tidak diubah. Kunci baru hanya dikirim sekali dari form, tidak pernah dikembalikan.
  anthropicKey: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || (/^sk-ant-[A-Za-z0-9_\-]{20,}$/.test(v) && v.length <= 300), "API key Claude diawali sk-ant-…"),
  geminiKey: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^[A-Za-z0-9_\-]{20,200}$/.test(v), "API key Gemini tidak valid"),
  openaiKey: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^[A-Za-z0-9_\-.:]{16,300}$/.test(v), "API key tidak valid"),
  anthropicModel: optionalModel,
  geminiModel: optionalModel,
  openaiModel: optionalModel,
  openaiBaseUrl: z
    .string()
    .trim()
    .max(200)
    .optional()
    .refine((v) => !v || validBaseUrl(v), "Base URL harus https:// (atau http://localhost untuk server lokal)")
    .transform((v) => (v ? v.replace(/\/+$/, "") : null)),
})

/** Simpan pengaturan AI (khusus Super Admin). API key dienkripsi AES-256-GCM sebelum disimpan. */
export async function saveAiSettings(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const actor = await requireRole("SUPER_ADMIN")
  const parsed = schema.safeParse(formObject(formData))
  if (!parsed.success) return zodFail(parsed.error)
  const v = parsed.data
  const stored = await loadStoredAiConfig()
  const next: StoredAiConfig = {
    provider: v.provider,
    anthropicKey: v.anthropicKey ? encryptSecret(v.anthropicKey) : (stored.anthropicKey ?? null),
    geminiKey: v.geminiKey ? encryptSecret(v.geminiKey) : (stored.geminiKey ?? null),
    openaiKey: v.openaiKey ? encryptSecret(v.openaiKey) : (stored.openaiKey ?? null),
    anthropicModel: v.anthropicModel,
    geminiModel: v.geminiModel,
    openaiModel: v.openaiModel,
    openaiBaseUrl: v.openaiBaseUrl,
  }
  await db.siteSetting.upsert({ where: { key: AI_CONFIG_KEY }, create: { key: AI_CONFIG_KEY, value: next }, update: { value: next } })
  // Log hanya mencatat apa yang berubah — tidak pernah isi kunci.
  await audit("AI_SETTINGS_UPDATED", {
    userId: actor.id,
    entity: "SiteSetting",
    entityId: AI_CONFIG_KEY,
    severity: "WARNING",
    metadata: {
      provider: v.provider,
      anthropicKey: v.anthropicKey ? `diganti (${maskSecret(v.anthropicKey)})` : "tetap",
      geminiKey: v.geminiKey ? `diganti (${maskSecret(v.geminiKey)})` : "tetap",
      openaiKey: v.openaiKey ? `diganti (${maskSecret(v.openaiKey)})` : "tetap",
      anthropicModel: v.anthropicModel,
      geminiModel: v.geminiModel,
      openaiModel: v.openaiModel,
      openaiBaseUrl: v.openaiBaseUrl,
    },
  })
  refresh()
  return ok("Pengaturan AI disimpan.")
}

/** Hapus API key tersimpan untuk satu penyedia (kunci dari .env, bila ada, kembali dipakai). */
export async function removeAiKey(provider: AiProvider): Promise<ActionResult> {
  const actor = await requireRole("SUPER_ADMIN")
  if (!(AI_PROVIDERS as readonly string[]).includes(provider)) return fail("Penyedia tidak dikenal.")
  const stored = await loadStoredAiConfig()
  const next: StoredAiConfig = { ...stored, [`${provider}Key`]: null }
  await db.siteSetting.upsert({ where: { key: AI_CONFIG_KEY }, create: { key: AI_CONFIG_KEY, value: next }, update: { value: next } })
  await audit("AI_KEY_REMOVED", { userId: actor.id, entity: "SiteSetting", entityId: AI_CONFIG_KEY, severity: "WARNING", metadata: { provider } })
  refresh()
  return ok(`API key ${PROVIDER_NAME[provider]} dihapus dari database.`)
}

/**
 * Uji koneksi memakai kunci yang berlaku (database/.env), atau kunci yang baru diketik
 * di form sebelum disimpan. Tidak membuat soal, sehingga hampir tanpa biaya.
 */
export async function checkAiConnection(provider: AiProvider, typedKey?: string, typedModel?: string, typedBaseUrl?: string): Promise<ActionResult> {
  const actor = await requireRole("SUPER_ADMIN")
  if (!rateLimit(`ai-test:${actor.id}`, 10, 60_000).ok) return fail("Terlalu sering menguji. Coba lagi sebentar.")
  if (!(AI_PROVIDERS as readonly string[]).includes(provider)) return fail("Penyedia tidak dikenal.")
  const config = await getAiConfig()
  const key = typedKey?.trim() || (provider === "anthropic" ? config.anthropicKey : provider === "gemini" ? config.geminiKey : config.openaiKey) || ""
  const model = (typedModel?.trim() && MODEL.test(typedModel.trim()) ? typedModel.trim() : null) ?? modelOf(config, provider)
  // Base URL yang diketik hanya dipakai bila lolos validasi (https / localhost) — tidak bisa diarahkan ke alamat sembarang.
  const baseUrl = typedBaseUrl?.trim() && validBaseUrl(typedBaseUrl.trim()) ? typedBaseUrl.trim() : config.openaiBaseUrl
  if (typedBaseUrl?.trim() && !validBaseUrl(typedBaseUrl.trim())) return fail("Base URL harus https:// (atau http://localhost).")
  if (!key && !(provider === "openai" && baseUrl?.startsWith("http://"))) return fail(`Belum ada API key ${PROVIDER_NAME[provider]} untuk diuji.`)
  const r = await testAiConnection(provider, key, model, baseUrl)
  return r.ok ? ok(r.message) : fail(r.message)
}
