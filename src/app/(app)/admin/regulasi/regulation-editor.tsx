"use client"

import { useMemo, useState, useTransition } from "react"
import { AlertTriangle, Loader2, Plus, RotateCcw, Save, Scale, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { maxScoreOf, REGULATION_LIMITS, regulationErrors, SKD_SUBTES, SKD_SUBTES_NAME, skdNumberRange, totalQuestionsOf, type SkdFormasi, type SkdRegulation, type SubtesCode } from "@/lib/exam/skd"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { resetRegulation, saveRegulation } from "./actions"

/** Kode formasi dari nama: "Formasi Cumlaude" → "cumlaude". */
const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/^formasi\s+/, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)

/** Isian angka opsional: "" = tidak diberlakukan (null). */
const toNum = (v: string): number | null => (v.trim() === "" ? null : Number(v))

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border/60">
      <div>
        <h2 className="font-semibold">{title}</h2>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </section>
  )
}

export function RegulationEditor({ initial, defaults, isDefault, usedBy }: { initial: SkdRegulation; defaults: SkdRegulation; isDefault: boolean; usedBy: Record<string, number> }) {
  const [reg, setReg] = useState<SkdRegulation>(initial)
  const [pending, start] = useTransition()
  const errors = useMemo(() => regulationErrors(reg), [reg])
  const compositionOk = SKD_SUBTES.every((s) => Number.isInteger(reg.composition[s]) && reg.composition[s] >= 1)
  const max = compositionOk ? maxScoreOf(reg.composition) : null
  const total = compositionOk ? totalQuestionsOf(reg.composition) : null
  const dirty = JSON.stringify(reg) !== JSON.stringify(initial)

  const setFormasi = (i: number, patch: Partial<SkdFormasi>) => setReg((r) => ({ ...r, formasi: r.formasi.map((f, j) => (j === i ? { ...f, ...patch } : f)) }))
  const addFormasi = () =>
    setReg((r) => ({ ...r, formasi: [...r.formasi, { key: `formasi-${r.formasi.length + 1}`, name: "", passing: { ...r.formasi[0].passing }, minTotal: null }] }))
  const save = () =>
    start(async () => {
      const r = await saveRegulation(reg)
      if (r.ok) toast.success(r.message)
      else toast.error(r.error)
    })
  const reset = () => {
    if (!confirm("Kembalikan Regulasi SKD ke bawaan aplikasi? Formasi tambahan akan dihapus.")) return
    start(async () => {
      const r = await resetRegulation()
      if (r.ok) {
        setReg(defaults)
        toast.success(r.message)
      } else toast.error(r.error)
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <Section title="Dasar hukum & waktu" hint="Ditampilkan pada preset ujian, rekap, dan ekspor.">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="r-dasar">Dasar hukum</Label>
            <Input id="r-dasar" value={reg.dasarHukum} maxLength={200} onChange={(e) => setReg((r) => ({ ...r, dasarHukum: e.target.value }))} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="r-durasi">Durasi preset (menit)</Label>
            <Input id="r-durasi" type="number" min={1} max={REGULATION_LIMITS.maxDuration} value={reg.durationMinutes} onChange={(e) => setReg((r) => ({ ...r, durationMinutes: Number(e.target.value) }))} />
          </div>
        </div>
      </Section>

      <Section title="Komposisi soal" hint={`Urutan blok TWK → TIU → TKP. Setiap soal bernilai maksimal 5. Maksimal ${REGULATION_LIMITS.maxTotalQuestions} soal.`}>
        <div className="grid gap-3 sm:grid-cols-3">
          {SKD_SUBTES.map((s) => (
            <div key={s} className="flex flex-col gap-1.5 rounded-xl border p-3">
              <Label htmlFor={`r-comp-${s}`}>
                {s} <span className="font-normal text-muted-foreground">— {SKD_SUBTES_NAME[s]}</span>
              </Label>
              <Input id={`r-comp-${s}`} type="number" min={1} max={REGULATION_LIMITS.maxPerSubtes} value={reg.composition[s]} onChange={(e) => setReg((r) => ({ ...r, composition: { ...r.composition, [s]: Number(e.target.value) } }))} />
              {max && (
                <p className="text-xs text-muted-foreground">
                  No. {skdNumberRange(s, reg.composition).from}–{skdNumberRange(s, reg.composition).to} · skor maks {max[s]}
                </p>
              )}
            </div>
          ))}
        </div>
        {total !== null && max && (
          <p className="text-sm">
            Total <strong className="tabular-nums">{total}</strong> soal · skor maksimal <strong className="tabular-nums">{max.TWK + max.TIU + max.TKP}</strong>
          </p>
        )}
      </Section>

      <Section title="Formasi & Nilai Ambang Batas" hint="Kosongkan ambang untuk tidak memberlakukannya. Skor total minimal opsional. Formasi pertama dipakai ujian yang tidak memilih formasi.">
        <div className="flex flex-col gap-3">
          {reg.formasi.map((f, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-xl border p-4">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex min-w-48 flex-1 flex-col gap-1.5">
                  <Label htmlFor={`r-name-${i}`}>Nama formasi</Label>
                  <Input
                    id={`r-name-${i}`}
                    value={f.name}
                    maxLength={80}
                    placeholder="mis. Formasi Cumlaude"
                    onChange={(e) => setFormasi(i, i === 0 ? { name: e.target.value } : { name: e.target.value, key: f.key.startsWith("formasi-") || f.key === slugify(f.name) ? slugify(e.target.value) || f.key : f.key })}
                  />
                </div>
                <div className="flex w-44 flex-col gap-1.5">
                  <Label htmlFor={`r-key-${i}`}>Kode</Label>
                  <Input id={`r-key-${i}`} value={f.key} maxLength={40} readOnly={i === 0} className={cn("font-mono", i === 0 && "opacity-60")} onChange={(e) => setFormasi(i, { key: e.target.value.toLowerCase() })} />
                </div>
                <div className="flex items-center gap-2 pb-1.5">
                  {i === 0 && <Badge variant="secondary">Bawaan</Badge>}
                  {(usedBy[f.key] ?? 0) > 0 && <Badge variant="outline">{usedBy[f.key]} ujian</Badge>}
                  {i > 0 && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Hapus ${f.name || "formasi"}`}
                      title={(usedBy[f.key] ?? 0) > 0 ? "Masih dipakai ujian" : "Hapus formasi"}
                      disabled={(usedBy[f.key] ?? 0) > 0}
                      onClick={() => setReg((r) => ({ ...r, formasi: r.formasi.filter((_, j) => j !== i) }))}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                {SKD_SUBTES.map((s: SubtesCode) => (
                  <div key={s} className="flex flex-col gap-1.5">
                    <Label htmlFor={`r-pass-${i}-${s}`}>Ambang {s}</Label>
                    <Input
                      id={`r-pass-${i}-${s}`}
                      type="number"
                      min={0}
                      max={max?.[s]}
                      placeholder="tidak diberlakukan"
                      value={f.passing[s] ?? ""}
                      onChange={(e) => setFormasi(i, { passing: { ...f.passing, [s]: toNum(e.target.value) } })}
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`r-total-${i}`}>Skor total min.</Label>
                  <Input id={`r-total-${i}`} type="number" min={0} placeholder="opsional" value={f.minTotal ?? ""} onChange={(e) => setFormasi(i, { minTotal: toNum(e.target.value) })} />
                </div>
              </div>
            </div>
          ))}
          {reg.formasi.length < REGULATION_LIMITS.maxFormasi && (
            <Button variant="outline" className="w-fit rounded-xl" onClick={addFormasi}>
              <Plus aria-hidden /> Tambah formasi
            </Button>
          )}
        </div>
      </Section>

      {errors.length > 0 && (
        <div className="rounded-2xl bg-destructive/5 p-4 ring-1 ring-destructive/30">
          <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="size-4" aria-hidden /> Perbaiki sebelum menyimpan
          </p>
          <ul className="mt-2 list-disc pl-6 text-xs text-destructive">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-background/90 p-3 ring-1 ring-border/60 backdrop-blur">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <Scale className="size-4" aria-hidden />
          {isDefault && !dirty ? "Memakai regulasi bawaan aplikasi." : dirty ? "Ada perubahan yang belum disimpan." : "Regulasi tersimpan berlaku."} Setiap perubahan tercatat di Log Aktivitas.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={reset} disabled={pending || isDefault}>
            <RotateCcw aria-hidden /> Kembalikan bawaan
          </Button>
          <Button onClick={save} disabled={pending || errors.length > 0 || !dirty}>
            {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Save aria-hidden />} Simpan regulasi
          </Button>
        </div>
      </div>
    </div>
  )
}
