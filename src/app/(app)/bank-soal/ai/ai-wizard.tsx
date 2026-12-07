"use client"

import { useState } from "react"
import { Sparkles, Wand2 } from "lucide-react"
import type { ImportResult } from "@/lib/exam/import"
import { SKD_SUBTES, type SubtesCode } from "@/lib/exam/skd"
import { KISI_KISI } from "@/lib/ai/kisi-kisi"
import { cn } from "@/lib/utils"
import { ActionForm, FormField } from "@/components/forms/action-form"
import { NativeSelect } from "@/components/forms/native-select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ImportPreview } from "../impor/import-preview"
import { generateAiQuestions } from "./actions"

type Mode = "extract" | "generate"

export function AiWizard({
  provider,
  subjects,
  exams,
  initialSubject,
}: {
  provider: string | null
  subjects: { id: string; label: string }[]
  exams: { id: string; title: string; subjectId: string }[]
  initialSubject: string
}) {
  const [mode, setMode] = useState<Mode>("generate")
  const [subtes, setSubtes] = useState<SubtesCode>("TWK")
  const [preview, setPreview] = useState<ImportResult | null>(null)

  if (preview) {
    return (
      <ImportPreview
        preview={preview}
        via="ai"
        subjects={subjects}
        exams={exams}
        initialSubject={initialSubject}
        onReset={() => setPreview(null)}
        notice={
          <p className="rounded-2xl bg-tint-orange p-4 text-sm text-tint-orange-fg">
            Hasil AI wajib ditinjau: periksa fakta, kunci, bobot TKP, dan gambar SVG. Buang soal yang kurang tepat sebelum menyimpan.
          </p>
        }
      />
    )
  }

  if (!provider) {
    return (
      <p className="rounded-2xl bg-tint-rose p-5 text-sm text-tint-rose-fg">
        AI belum dikonfigurasi. Super Admin dapat menempelkan API key Claude atau Gemini di menu <strong>Administrasi → Pengaturan AI</strong> (atau mengisi <code>ANTHROPIC_API_KEY</code> / <code>GEMINI_API_KEY</code> di berkas <code>.env</code>).
      </p>
    )
  }

  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2" role="tablist">
          {(
            [
              ["generate", "Generate dari Topik", Sparkles],
              ["extract", "Ekstrak & Konversi Kisi-Kisi", Wand2],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => setMode(key)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                mode === key ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25" : "hover:bg-muted"
              )}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">Penyedia: {provider}</span>
      </div>

      <ActionForm key={mode} action={generateAiQuestions} submitLabel="Buat soal & pratinjau" onSuccess={(r) => setPreview((r.data as ImportResult) ?? null)}>
        <input type="hidden" name="mode" value={mode} />
        <div className="grid gap-4 sm:grid-cols-3">
          <FormField name="subtes" label="Subtes">
            <NativeSelect id="subtes" name="subtes" value={subtes} onChange={(e) => setSubtes(e.target.value as SubtesCode)}>
              {mode === "extract" && <option value="">Deteksi otomatis</option>}
              {SKD_SUBTES.map((s) => (
                <option key={s} value={s}>
                  {s} — {KISI_KISI[s].name}
                </option>
              ))}
            </NativeSelect>
          </FormField>
          {mode === "generate" && (
            <FormField name="materi" label="Materi kisi-kisi">
              <NativeSelect id="materi" name="materi" key={subtes}>
                {KISI_KISI[subtes].materi.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </NativeSelect>
            </FormField>
          )}
          <FormField name="count" label="Jumlah soal" hint="1–20 per permintaan">
            <Input id="count" name="count" type="number" inputMode="numeric" min={1} max={20} defaultValue={5} required />
          </FormField>
        </div>
        {mode === "generate" ? (
          <>
            <FormField name="difficulty" label="Tingkat kesulitan">
              <NativeSelect id="difficulty" name="difficulty" defaultValue="campuran">
                <option value="campuran">Campuran</option>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </NativeSelect>
            </FormField>
            <FormField name="extra" label="Catatan tambahan (opsional)" hint="mis. fokus studi kasus pemanfaatan AI di layanan kependudukan">
              <Textarea id="extra" name="extra" rows={2} maxLength={2000} />
            </FormField>
          </>
        ) : (
          <FormField name="text" label="Teks mentah / contoh soal" hint="Tempel kisi-kisi atau contoh soal dari berbagai sumber. AI memparafrase menjadi variasi HOTS baru, melengkapi bobot TKP, pembahasan, dan SVG figural.">
            <Textarea id="text" name="text" rows={12} maxLength={60_000} className="font-mono text-xs" />
          </FormField>
        )}
        <p className="text-xs text-muted-foreground">Proses dapat memakan waktu 1–5 menit. Hasil masuk Pratinjau Impor sebelum disimpan.</p>
      </ActionForm>
    </section>
  )
}
