/**
 * Daftar penyedia AI & preset API kompatibel OpenAI — modul murni (aman di komponen klien).
 * Konfigurasi & kunci (server-only) ada di ./config.ts.
 */

export const AI_PROVIDERS = ["anthropic", "gemini", "openai"] as const
export type AiProvider = (typeof AI_PROVIDERS)[number]
export type ProviderPreference = "auto" | AiProvider
export const PROVIDER_NAME: Record<AiProvider, string> = { anthropic: "Claude", gemini: "Gemini", openai: "API lain (kompatibel OpenAI)" }

/** Penyedia kompatibel OpenAI yang umum — Base URL resmi masing-masing. */
export const OPENAI_COMPATIBLE_PRESETS = [
  { key: "openai", name: "OpenAI (ChatGPT)", baseUrl: "https://api.openai.com/v1", keysUrl: "https://platform.openai.com/api-keys" },
  { key: "deepseek", name: "DeepSeek", baseUrl: "https://api.deepseek.com/v1", keysUrl: "https://platform.deepseek.com/api_keys" },
  { key: "groq", name: "Groq", baseUrl: "https://api.groq.com/openai/v1", keysUrl: "https://console.groq.com/keys" },
  { key: "openrouter", name: "OpenRouter", baseUrl: "https://openrouter.ai/api/v1", keysUrl: "https://openrouter.ai/keys" },
  { key: "mistral", name: "Mistral", baseUrl: "https://api.mistral.ai/v1", keysUrl: "https://console.mistral.ai/api-keys" },
  { key: "together", name: "Together AI", baseUrl: "https://api.together.xyz/v1", keysUrl: "https://api.together.xyz/settings/api-keys" },
  { key: "ollama", name: "Ollama (lokal)", baseUrl: "http://localhost:11434/v1", keysUrl: "https://ollama.com/download" },
] as const

/** Base URL: https, atau http hanya untuk server lokal (Ollama/LM Studio). */
export function validBaseUrl(value: string) {
  try {
    const u = new URL(value)
    if (u.username || u.password || u.search || u.hash) return false
    if (u.protocol === "https:") return true
    return u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname)
  } catch {
    return false
  }
}

/** Ringkasan konfigurasi yang aman dikirim ke browser (kunci tersamar). */
export type AiConfigSummary = {
  preference: ProviderPreference
  active: AiProvider | null
  activeModel: string | null
  anthropic: { masked: string | null; source: "database" | "env" | null; model: string }
  gemini: { masked: string | null; source: "database" | "env" | null; model: string }
  openai: { masked: string | null; source: "database" | "env" | null; model: string; baseUrl: string }
  undecryptable: AiProvider[]
}
