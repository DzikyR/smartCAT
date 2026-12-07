"use client"

import { useRef, useState, useTransition } from "react"
import { BookOpen, CheckCircle2, ExternalLink, KeyRound, Loader2, PlugZap, ShieldAlert, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { OPENAI_COMPATIBLE_PRESETS, type AiConfigSummary, type AiProvider } from "@/lib/ai/providers"
import { ActionForm, FormField } from "@/components/forms/action-form"
import { NativeSelect } from "@/components/forms/native-select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { checkAiConnection, removeAiKey, saveAiSettings } from "./actions"

type ProviderDef = {
  key: AiProvider
  name: string
  keyField: string
  modelField: string
  placeholder: string
  console: string
  /** Tutorial singkat langkah demi langkah */
  steps: string[]
  note?: string
}

const PROVIDERS: ProviderDef[] = [
  {
    key: "gemini",
    name: "Gemini (Google AI Studio)",
    keyField: "geminiKey",
    modelField: "geminiModel",
    placeholder: "AQ.… atau AIza…",
    console: "https://aistudio.google.com/apikey",
    steps: [
      "Buka aistudio.google.com dan masuk dengan akun Google.",
      "Setujui ketentuan penggunaan bila diminta.",
      "Klik “Get API key” (menu kiri) → “Create API key” → pilih/buat project Google Cloud.",
      "Salin kunci (diawali “AQ.…” atau “AIza…”), tempel di kolom di bawah, lalu klik “Uji koneksi”.",
      "Tekan “Simpan pengaturan AI”. Selesai — AI Generator langsung memakai Gemini.",
    ],
    note: "Ada kuota gratis harian (berlaku batas per menit/hari). Untuk pemakaian besar aktifkan billing di Google Cloud.",
  },
  {
    key: "anthropic",
    name: "Claude (Anthropic)",
    keyField: "anthropicKey",
    modelField: "anthropicModel",
    placeholder: "sk-ant-…",
    console: "https://console.anthropic.com/settings/keys",
    steps: [
      "Buka console.anthropic.com dan daftar/masuk (boleh email yang sama dengan langganan Claude, tetapi tagihannya terpisah).",
      "Isi saldo di Settings → Billing (kartu kredit/debit internasional).",
      "Buka Settings → API Keys → “Create Key”, beri nama mis. “smartcat”.",
      "Salin kunci (diawali “sk-ant-…”, hanya tampil sekali), tempel di bawah, lalu “Uji koneksi” dan “Simpan”.",
    ],
    note: "Langganan Claude Pro/Max (claude.ai) TIDAK termasuk saldo API — API dibayar per pemakaian di console.anthropic.com.",
  },
  {
    key: "openai",
    name: "API lain (kompatibel OpenAI)",
    keyField: "openaiKey",
    modelField: "openaiModel",
    placeholder: "sk-… / gsk_… / dll.",
    console: "https://platform.openai.com/api-keys",
    steps: [
      "Pilih penyedia pada “Preset” (OpenAI, DeepSeek, Groq, OpenRouter, Mistral, Together, atau Ollama lokal) — Base URL terisi otomatis.",
      "Buka halaman API key penyedia (tautan muncul setelah memilih preset), buat kunci baru, lalu salin.",
      "Tempel kunci, isi nama Model persis seperti di dokumentasi/daftar model penyedia.",
      "Klik “Uji koneksi” (memeriksa kunci & nama model), lalu “Simpan pengaturan AI”.",
    ],
    note: "Kualitas soal (terutama SVG figural & bobot TKP) bergantung kemampuan model. Pilih model terbaru/terbesar dari penyedia Anda.",
  },
]

const SOURCE_LABEL = { database: "tersimpan di aplikasi", env: "dari berkas .env" } as const

export function AiSettingsForm({ summary }: { summary: AiConfigSummary }) {
  const formRef = useRef<HTMLDivElement>(null)
  const [pending, start] = useTransition()
  const [baseUrl, setBaseUrl] = useState(summary.openai.baseUrl)
  const preset = OPENAI_COMPATIBLE_PRESETS.find((p) => p.baseUrl === baseUrl)

  const field = (name: string) => (formRef.current?.querySelector(`[name="${name}"]`) as HTMLInputElement | null)?.value ?? ""
  /** Uji kunci yang sedang diketik (bila ada), selain itu kunci yang berlaku. */
  const test = (p: ProviderDef) =>
    start(async () => {
      const r = await checkAiConnection(p.key, field(p.keyField), field(p.modelField), p.key === "openai" ? baseUrl : undefined)
      if (r.ok) toast.success(r.message)
      else toast.error(r.error)
    })
  const remove = (p: ProviderDef) => {
    if (!confirm(`Hapus API key ${p.name} dari aplikasi?`)) return
    start(async () => {
      const r = await removeAiKey(p.key)
      if (r.ok) toast.success(r.message)
      else toast.error(r.error)
    })
  }

  return (
    <div ref={formRef} className="flex flex-col gap-5">
      <section className="flex flex-wrap items-center gap-3 rounded-2xl bg-card p-4 text-sm ring-1 ring-border/60">
        {summary.active ? (
          <>
            <CheckCircle2 className="size-5 text-emerald-600" aria-hidden />
            AI aktif memakai <strong>{PROVIDERS.find((p) => p.key === summary.active)?.name}</strong> (model {summary.activeModel}).
          </>
        ) : (
          <>
            <ShieldAlert className="size-5 text-destructive" aria-hidden />
            AI belum aktif — ikuti tutorial salah satu penyedia di bawah, tempel API key-nya, lalu simpan.
          </>
        )}
      </section>

      {summary.undecryptable.length > 0 && (
        <p className="rounded-2xl bg-tint-rose p-4 text-sm text-tint-rose-fg">
          API key tersimpan untuk {summary.undecryptable.map((p) => PROVIDERS.find((d) => d.key === p)?.name).join(" & ")} tidak dapat dibuka (AUTH_SECRET server berubah). Tempelkan ulang kuncinya.
        </p>
      )}

      <ActionForm action={saveAiSettings} submitLabel="Simpan pengaturan AI" className="gap-5">
        <section className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
          <FormField name="provider" label="Penyedia yang dipakai" hint="Otomatis: Claude → Gemini → API lain (yang pertama sudah lengkap pengaturannya).">
            <NativeSelect id="provider" name="provider" defaultValue={summary.preference} className="max-w-sm">
              <option value="auto">Otomatis</option>
              <option value="gemini">Selalu Gemini</option>
              <option value="anthropic">Selalu Claude</option>
              <option value="openai">Selalu API lain (kompatibel OpenAI)</option>
            </NativeSelect>
          </FormField>
        </section>

        {PROVIDERS.map((p) => {
          const info = summary[p.key]
          const keysUrl = p.key === "openai" ? (preset?.keysUrl ?? p.console) : p.console
          return (
            <section key={p.key} className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-semibold">
                  <KeyRound className="size-4 text-primary" aria-hidden /> {p.name}
                  {summary.active === p.key && <Badge>Aktif</Badge>}
                </h2>
                {info.masked ? (
                  <Badge variant="secondary" className="font-mono">
                    {info.masked} · {SOURCE_LABEL[info.source!]}
                  </Badge>
                ) : (
                  <Badge variant="outline">Belum ada API key</Badge>
                )}
              </div>

              <details className="rounded-xl bg-muted/50 p-3 text-sm" open={!summary.active && p.key === "gemini"}>
                <summary className="flex cursor-pointer items-center gap-2 font-medium">
                  <BookOpen className="size-4 text-primary" aria-hidden /> Tutorial: cara mendapatkan API key
                </summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
                  {p.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
                {p.note && <p className="mt-2 text-xs text-muted-foreground">Catatan: {p.note}</p>}
                <a href={keysUrl} target="_blank" rel="noreferrer noopener" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                  Buka halaman API key {p.key === "openai" && preset ? preset.name : ""} <ExternalLink className="size-3" aria-hidden />
                </a>
              </details>

              {p.key === "openai" && (
                <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="openai-preset" className="text-sm font-medium">
                      Preset penyedia
                    </label>
                    <NativeSelect id="openai-preset" value={preset?.key ?? (baseUrl ? "custom" : "")} onChange={(e) => setBaseUrl(OPENAI_COMPATIBLE_PRESETS.find((x) => x.key === e.target.value)?.baseUrl ?? baseUrl)}>
                      <option value="">— Pilih penyedia —</option>
                      {OPENAI_COMPATIBLE_PRESETS.map((x) => (
                        <option key={x.key} value={x.key}>
                          {x.name}
                        </option>
                      ))}
                      <option value="custom">Lainnya (isi Base URL sendiri)</option>
                    </NativeSelect>
                  </div>
                  <FormField name="openaiBaseUrl" label="Base URL" hint="https://… atau http://localhost (server lokal).">
                    <Input id="openaiBaseUrl" name="openaiBaseUrl" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://api.penyedia.com/v1" className="font-mono" maxLength={200} />
                  </FormField>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
                <FormField name={p.keyField} label={info.masked ? "Ganti API key" : "Tempel API key"} hint="Kosongkan bila tidak ingin mengubah kunci yang tersimpan.">
                  <Input id={p.keyField} name={p.keyField} type="password" autoComplete="off" spellCheck={false} placeholder={p.placeholder} className="font-mono" />
                </FormField>
                <FormField name={p.modelField} label="Model" hint={p.key === "openai" ? "Wajib, mis. nama model dari daftar penyedia." : `Kosong = ${info.model}`}>
                  <Input id={p.modelField} name={p.modelField} defaultValue={p.key === "openai" ? info.model : ""} placeholder={info.model || "nama-model"} maxLength={80} className="font-mono" />
                </FormField>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" className="rounded-lg" onClick={() => test(p)} disabled={pending}>
                  {pending ? <Loader2 className="animate-spin" aria-hidden /> : <PlugZap aria-hidden />} Uji koneksi
                </Button>
                {info.source === "database" && (
                  <Button type="button" variant="ghost" size="sm" className="rounded-lg text-destructive" onClick={() => remove(p)} disabled={pending}>
                    <Trash2 aria-hidden /> Hapus kunci tersimpan
                  </Button>
                )}
              </div>
            </section>
          )
        })}
      </ActionForm>

      <p className="text-xs text-muted-foreground">
        Keamanan: API key dienkripsi (AES-256-GCM, kunci turunan AUTH_SECRET) dan hanya dipakai di server; tidak pernah ditampilkan utuh maupun ditulis ke Log Aktivitas. Bila AUTH_SECRET
        diganti, tempelkan ulang API key. Pemakaian API ditagih ke akun pemilik kunci. Panduan lengkap: docs/TUTORIAL-AI-API-KEY.md.
      </p>
    </div>
  )
}
