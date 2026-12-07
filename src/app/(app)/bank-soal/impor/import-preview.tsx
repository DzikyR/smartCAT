"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { AlertTriangle, Loader2, RotateCcw, Save, Trash2 } from "lucide-react"
import { toast } from "sonner"
import type { ImportResult } from "@/lib/exam/import"
import { DIFFICULTY_LABEL, QUESTION_TYPE_SHORT } from "@/lib/labels"
import { cn } from "@/lib/utils"
import { RichContent } from "@/components/question/rich-content"
import { NativeSelect } from "@/components/forms/native-select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { saveImported } from "../actions"

const SUBTES_TINT: Record<string, string> = { TWK: "bg-tint-sky text-tint-sky-fg", TIU: "bg-tint-violet text-tint-violet-fg", TKP: "bg-tint-green text-tint-green-fg" }

/**
 * Layar Pratinjau Impor — dipakai Jalur 1 (Excel/Word/teks) dan Jalur 2 (AI).
 * Soal belum tersimpan sampai tombol Simpan ditekan; server memvalidasi ulang semuanya.
 * Teks soal sudah disanitasi server (buildQuestion) sebelum sampai ke sini.
 */
export function ImportPreview({
  preview: initial,
  subjects,
  exams,
  initialSubject,
  via = "impor",
  onReset,
  notice,
}: {
  preview: ImportResult
  subjects: { id: string; label: string }[]
  exams: { id: string; title: string; subjectId: string }[]
  initialSubject: string
  via?: "impor" | "ai"
  onReset: () => void
  notice?: React.ReactNode
}) {
  const router = useRouter()
  const [preview, setPreview] = useState(initial)
  const [subjectId, setSubjectId] = useState(initialSubject)
  const [examId, setExamId] = useState("")
  const [pending, start] = useTransition()

  const save = () =>
    start(async () => {
      const r = await saveImported(subjectId, examId || null, preview.questions, via)
      if (!r.ok) return void toast.error(r.error)
      toast.success(r.message)
      router.push(examId ? `/ujian-kelola/${examId}?tab=soal` : `/bank-soal?subject=${subjectId}`)
    })
  const drop = (index: number) => setPreview((p) => ({ ...p, questions: p.questions.filter((_, i) => i !== index) }))
  // Impor berkas: soal bermasalah harus diperbaiki di berkas agar tidak ada yang terlewat.
  // AI: soal yang tidak lolos validasi sudah dibuang; sisanya boleh disimpan.
  const blocked = preview.questions.length === 0 || (via === "impor" && preview.errors.length > 0)

  return (
    <div className="flex flex-col gap-5">
      <section className="grid gap-4 rounded-2xl bg-card p-5 ring-1 ring-border/60 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="i-subject">Simpan ke mata uji</Label>
          <NativeSelect id="i-subject" value={subjectId} onChange={(e) => (setSubjectId(e.target.value), setExamId(""))}>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="i-exam">Tambahkan juga ke ujian (opsional)</Label>
          <NativeSelect id="i-exam" value={examId} onChange={(e) => setExamId(e.target.value)}>
            <option value="">— hanya ke bank soal —</option>
            {exams
              .filter((e) => e.subjectId === subjectId)
              .map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
          </NativeSelect>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onReset} disabled={pending}>
            <RotateCcw aria-hidden /> Ulangi
          </Button>
          <Button onClick={save} disabled={pending || blocked}>
            {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Save aria-hidden />} Simpan {preview.questions.length} soal
          </Button>
        </div>
      </section>

      {notice}

      {preview.errors.length > 0 && (
        <div className="rounded-2xl bg-destructive/5 p-4 ring-1 ring-destructive/30">
          <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="size-4" aria-hidden /> {preview.errors.length} soal bermasalah —{" "}
            {via === "ai" ? "tidak ikut disimpan. Generate ulang bila jumlah soal kurang." : "perbaiki berkas lalu unggah ulang agar tidak ada soal yang terlewat."}
          </p>
          <ul className="mt-2 max-h-48 list-disc overflow-auto pl-6 text-xs text-destructive">
            {preview.errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border/60">
        <div className="border-b px-5 py-3 text-sm font-semibold">Pratinjau · {preview.questions.length} soal siap disimpan</div>
        <ol className="max-h-[70svh] divide-y overflow-auto">
          {preview.questions.map((q, i) => (
            <li key={i} className="flex gap-3 px-5 py-4 text-sm">
              <span className="w-6 shrink-0 text-right text-xs text-muted-foreground tabular-nums">{i + 1}</span>
              <div className="flex w-14 shrink-0 flex-col items-center gap-1">
                {q.subtes && <span className={cn("w-full rounded-full px-2 py-0.5 text-center text-xs font-bold", SUBTES_TINT[q.subtes])}>{q.subtes}</span>}
                <span className="w-full rounded-full bg-muted px-2 py-0.5 text-center text-[11px] font-semibold">{QUESTION_TYPE_SHORT[q.type]}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <RichContent text={q.prompt} />
                {q.options && (
                  <ul className="grid gap-1 text-xs sm:grid-cols-2">
                    {q.options.map((o, j) => {
                      const weight = q.type === "PG_TKP" ? q.answerKey?.scores?.[o.id] : undefined
                      const best = q.type === "PG_TKP" ? weight === 5 : o.id === q.answerKey?.optionId
                      return (
                        <li key={o.id} className={cn("flex gap-1.5 rounded-lg px-2 py-1", best ? "bg-tint-green font-semibold text-tint-green-fg" : "bg-muted/60")}>
                          <span>{String.fromCharCode(65 + j)}.</span>
                          <RichContent text={o.text} className="min-w-0 flex-1" />
                          {weight !== undefined && <span className="shrink-0 font-bold tabular-nums">{weight}</span>}
                        </li>
                      )
                    })}
                  </ul>
                )}
                {q.type === "TRUE_FALSE" && <p className="text-xs text-tint-green-fg">Kunci: {q.answerKey?.value ? "Benar" : "Salah"}</p>}
                {q.type === "SHORT_ANSWER" && <p className="text-xs text-tint-green-fg">Diterima: {q.answerKey?.accepted?.join(" / ")}</p>}
                {q.pembahasan && (
                  <details className="text-xs">
                    <summary className="cursor-pointer font-medium text-muted-foreground">Pembahasan</summary>
                    <RichContent text={q.pembahasan} className="mt-1 rounded-lg bg-secondary/60 p-2" />
                  </details>
                )}
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1 text-right text-xs text-muted-foreground">
                <span>{q.points} poin</span>
                <span>{DIFFICULTY_LABEL[q.difficulty]}</span>
                {q.topic && <span className="max-w-40">{q.topic}</span>}
                <Button variant="ghost" size="icon-sm" onClick={() => drop(i)} aria-label={`Buang soal ${i + 1} dari pratinjau`} title="Buang dari pratinjau">
                  <Trash2 />
                </Button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
