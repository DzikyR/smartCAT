"use client"

import { useState } from "react"
import { ClipboardPaste, Download, FileSpreadsheet, FileText } from "lucide-react"
import type { ImportResult } from "@/lib/exam/import"
import { cn } from "@/lib/utils"
import { ActionForm, FormField } from "@/components/forms/action-form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { previewImport } from "../actions"
import { ImportPreview } from "./import-preview"

type Source = "excel" | "word" | "text"
const SOURCES: { key: Source; label: string; icon: typeof FileText; accept?: string }[] = [
  { key: "excel", label: "Excel (.xlsx)", icon: FileSpreadsheet, accept: ".xlsx" },
  { key: "word", label: "Word (.docx)", icon: FileText, accept: ".docx" },
  { key: "text", label: "Tempel teks", icon: ClipboardPaste },
]

const TEXT_EXAMPLE = `1. Ibukota Indonesia adalah ...
A. Bandung
*B. Jakarta
C. Surabaya
Poin: 2

2. Python membedakan huruf besar dan kecil.
Kunci: Benar

3. Jelaskan perbedaan while dan for!
Poin: 10`

export function ImportWizard({
  subjects,
  exams,
  initialSubject,
}: {
  subjects: { id: string; label: string }[]
  exams: { id: string; title: string; subjectId: string }[]
  initialSubject: string
}) {
  const [source, setSource] = useState<Source>("excel")
  const [preview, setPreview] = useState<ImportResult | null>(null)

  if (preview) {
    return <ImportPreview preview={preview} subjects={subjects} exams={exams} initialSubject={initialSubject} onReset={() => setPreview(null)} />
  }

  const active = SOURCES.find((s) => s.key === source)!
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border/60">
        <div className="flex flex-wrap gap-2" role="tablist">
          {SOURCES.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={source === key}
              onClick={() => setSource(key)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                source === key ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25" : "hover:bg-muted"
              )}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
        <ActionForm key={source} action={previewImport} submitLabel="Baca & pratinjau" onSuccess={(r) => setPreview((r.data as ImportResult) ?? null)}>
          <input type="hidden" name="source" value={source} />
          {source === "text" ? (
            <FormField name="text" label="Tempel soal" hint="Pisahkan soal dengan nomor (1., 2.) atau baris kosong. Tandai jawaban benar dengan * atau baris Kunci:.">
              <Textarea id="text" name="text" rows={14} className="font-mono text-xs" placeholder={TEXT_EXAMPLE} spellCheck={false} />
            </FormField>
          ) : (
            <FormField name="file" label={`Berkas ${active.label}`} hint="Maksimal 5 MB, 200 soal per unggahan.">
              <Input id="file" name="file" type="file" accept={active.accept} className="h-auto py-3" required />
            </FormField>
          )}
        </ActionForm>
      </section>

      <aside className="flex flex-col gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-deep p-5 text-primary-foreground">
          <p className="font-semibold">Unduh templat</p>
          <p className="mt-1 text-sm text-primary-foreground/80">Isi templat lalu unggah kembali. Contoh soal & petunjuk sudah disertakan.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {/* Unduhan berkas dari route handler — bukan navigasi halaman. */}
            <a href="/bank-soal/templat/excel" download className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-primary hover:bg-white/90">
              <Download className="size-4" aria-hidden /> Templat Excel
            </a>
            <a href="/bank-soal/templat/word" download className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm font-semibold hover:bg-white/25">
              <Download className="size-4" aria-hidden /> Templat Word
            </a>
          </div>
        </div>
        <div className="rounded-2xl bg-card p-5 text-sm ring-1 ring-border/60">
          <p className="mb-2 font-semibold">Format singkat</p>
          {source === "excel" ? (
            <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Satu baris = satu soal. Kolom: Jenis, Subtes, Pertanyaan, A–F, Kunci, Poin, Topik, Kesulitan, Pembahasan.</li>
              <li>Jenis: PG, PG_TKP, BS, Isian, Esai. Subtes: TWK / TIU / TKP (opsional).</li>
              <li>Kunci PG = huruf (B); PG_TKP = bobot A:5|B:4|C:3|D:2|E:1 (1–5, tidak berulang); BS = Benar/Salah; Isian = jawaban dipisah |.</li>
            </ul>
          ) : (
            <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Awali tiap soal dengan nomor yang diketik (1., 2.){source === "word" ? " — matikan penomoran otomatis Word" : ""}.</li>
              <li>Pilihan ganda: baris A. sampai F.; tandai benar dengan *B. atau baris &quot;Kunci: B&quot;.</li>
              <li>Benar/Salah: &quot;Kunci: Benar&quot;. Isian: &quot;Kunci: a | b&quot;. Esai: tanpa kunci.</li>
              <li>SKD: &quot;Subtes: TWK/TIU/TKP&quot;; TKP memakai &quot;Kunci: A:5|B:4|C:3|D:2|E:1&quot;; &quot;Pembahasan: …&quot; boleh beberapa paragraf.</li>
              <li>Opsional: &quot;Poin: 2&quot;, &quot;Topik: …&quot;, &quot;Kesulitan: Sulit&quot;. Gambar figural: blok &lt;svg&gt;…&lt;/svg&gt;.</li>
            </ul>
          )}
        </div>
      </aside>
    </div>
  )
}
