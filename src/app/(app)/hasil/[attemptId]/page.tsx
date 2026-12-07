import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Award, CheckCircle2, CircleDashed, XCircle } from "lucide-react"
import { db } from "@/lib/db"
import { requireFeature } from "@/lib/features/access"
import { formatDateTime } from "@/lib/format"
import { applyLayout, type ExamLayout } from "@/lib/exam/layout"
import type { AnswerKey, QuizAnswers } from "@/lib/exam/grading"
import { isSkdResult, SKD_MAX_SCORE, SKD_PASSING_GRADE, SKD_SUBTES, SKD_SUBTES_NAME, type SkdResult, type SubtesCode } from "@/lib/exam/skd"
// Ambang & skor maks dibaca dari snapshot skdResult (aturan saat dinilai); hasil lama tanpa snapshot → bawaan.
import { sanitizeOptions, sanitizeRichText } from "@/lib/exam/svg"
import { cn } from "@/lib/utils"
import { RichContent } from "@/components/question/rich-content"
import { PageHeader } from "@/components/shell/page-parts"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = { title: "Hasil & Pembahasan" }

const isLayout = (v: unknown): v is ExamLayout => !!v && typeof v === "object" && Array.isArray((v as ExamLayout).questions)
const TINT: Record<SubtesCode, string> = { TWK: "bg-tint-sky text-tint-sky-fg", TIU: "bg-tint-violet text-tint-violet-fg", TKP: "bg-tint-green text-tint-green-fg" }
const letter = (i: number) => String.fromCharCode(65 + i)

/**
 * Hasil satu percobaan peserta: skor per subtes SKD, status Nilai Ambang Batas,
 * kelulusan akhir, dan (bila diizinkan pengelola) pembahasan lengkap — kunci TWK/TIU
 * serta poin 1–5 tiap opsi TKP. Hanya pemilik percobaan yang sudah dikumpulkan.
 */
export default async function AttemptResultPage({ params }: PageProps<"/hasil/[attemptId]">) {
  const user = await requireFeature("hasil.lihat", "PESERTA")
  const { attemptId } = await params
  const attempt = await db.attempt.findFirst({
    where: { id: attemptId, userId: user.id, status: { not: "IN_PROGRESS" } },
    select: {
      id: true,
      attemptNo: true,
      status: true,
      score: true,
      submittedAt: true,
      answers: true,
      questionScores: true,
      layout: true,
      skdResult: true,
      exam: { select: { id: true, title: true, showScore: true, showReview: true, scoringMode: true, workType: true } },
    },
  })
  if (!attempt || !attempt.exam.showScore || attempt.exam.workType === "ASSIGNMENT") notFound()
  const { exam } = attempt
  const skd = exam.scoringMode === "SKD_CPNS" && isSkdResult(attempt.skdResult) ? attempt.skdResult : null

  const questions = exam.showReview
    ? applyLayout(
        await db.examQuestion.findMany({
          where: { examId: exam.id },
          orderBy: [{ order: "asc" }, { id: "asc" }],
          select: { id: true, type: true, prompt: true, options: true, answerKey: true, points: true, subtes: true, pembahasan: true },
        }),
        isLayout(attempt.layout) ? attempt.layout : null
      )
    : []
  const answers = (attempt.answers as QuizAnswers | null) ?? {}
  const scores = (attempt.questionScores as Record<string, number> | null) ?? {}

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <Link href={`/ujian/${exam.id}`} className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 w-fit" })}>
        <ArrowLeft aria-hidden /> Kembali ke ujian
      </Link>
      <PageHeader title={exam.title} description={`Percobaan ${attempt.attemptNo} · dikumpulkan ${formatDateTime(attempt.submittedAt)}`} />

      {skd ? <SkdSummary skd={skd} /> : <PlainSummary score={attempt.score} pending={attempt.status === "SUBMITTED"} />}

      {exam.showReview ? (
        <section className="flex flex-col gap-4" aria-labelledby="pembahasan">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="pembahasan" className="text-lg font-semibold">
              Pembahasan
            </h2>
            {skd && (
              <nav className="flex gap-1.5" aria-label="Lompat ke subtes">
                {SKD_SUBTES.map((s) => (
                  <a key={s} href={`#blok-${s}`} className={cn("rounded-lg px-2.5 py-1 text-xs font-bold", TINT[s])}>
                    {s}
                  </a>
                ))}
              </nav>
            )}
          </div>
          {questions.map((q, i) => {
            const options = sanitizeOptions(q.options as { id: string; text: string }[] | null) ?? []
            const key = q.answerKey as AnswerKey
            const chosen = answers[q.id] ?? ""
            const earned = scores[q.id] ?? 0
            const blockStart = !!q.subtes && q.subtes !== questions[i - 1]?.subtes
            const correct = q.type === "PG_TKP" ? earned === q.points : earned >= q.points && q.points > 0
            return (
              <article key={q.id} id={blockStart ? `blok-${q.subtes}` : undefined} className="scroll-mt-24 overflow-hidden rounded-2xl bg-card ring-1 ring-border/60">
                <header className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-5 py-3 text-sm">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs text-primary-foreground tabular-nums">{i + 1}</span>
                    {q.subtes && <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", TINT[q.subtes])}>{q.subtes}</span>}
                  </span>
                  <span className={cn("flex items-center gap-1.5 text-xs font-semibold", !chosen ? "text-muted-foreground" : correct ? "text-tint-green-fg" : q.type === "PG_TKP" ? "text-tint-orange-fg" : "text-destructive")}>
                    {!chosen ? <CircleDashed className="size-4" aria-hidden /> : correct ? <CheckCircle2 className="size-4" aria-hidden /> : <XCircle className="size-4" aria-hidden />}
                    {!chosen ? "Tidak dijawab" : q.type === "PG_TKP" ? `Skor ${earned} dari ${q.points}` : correct ? `Benar · +${earned}` : "Salah · 0"}
                  </span>
                </header>
                <div className="flex flex-col gap-3 p-5 text-sm">
                  <RichContent text={sanitizeRichText(q.prompt)} />
                  {options.length > 0 && (
                    <ul className="flex flex-col gap-2">
                      {options.map((o, j) => {
                        const isChosen = chosen === o.id
                        const isKey = q.type === "MULTIPLE_CHOICE" && key?.optionId === o.id
                        const weight = q.type === "PG_TKP" ? key?.scores?.[o.id] : undefined
                        const best = weight === q.points
                        return (
                          <li
                            key={o.id}
                            className={cn(
                              "flex items-start gap-3 rounded-xl border p-3",
                              (isKey || best) && "border-tint-green-fg/60 bg-tint-green/60",
                              isChosen && !isKey && !best && "border-destructive/50 bg-destructive/5"
                            )}
                          >
                            <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold", isChosen && "border-primary bg-primary text-primary-foreground")}>{letter(j)}</span>
                            <RichContent text={o.text} className="min-w-0 flex-1 pt-0.5" />
                            <span className="flex shrink-0 flex-col items-end gap-1 text-xs">
                              {weight !== undefined && <span className="rounded-md bg-muted px-2 py-0.5 font-bold tabular-nums">{weight} poin</span>}
                              {isKey && <span className="font-semibold text-tint-green-fg">Kunci</span>}
                              {isChosen && <span className="font-semibold text-primary">Jawaban Anda</span>}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                  {q.pembahasan ? (
                    <div className="rounded-xl bg-secondary/60 p-3.5">
                      <p className="mb-1 text-xs font-bold tracking-wide text-secondary-foreground uppercase">Pembahasan</p>
                      <RichContent text={sanitizeRichText(q.pembahasan)} className="text-secondary-foreground" />
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Belum ada pembahasan untuk soal ini.</p>
                  )}
                </div>
              </article>
            )
          })}
        </section>
      ) : (
        <Card>
          <CardContent className="text-sm text-muted-foreground">Pembahasan belum dibuka oleh pengelola ujian.</CardContent>
        </Card>
      )}
    </div>
  )
}

function SkdSummary({ skd }: { skd: SkdResult }) {
  const pass: Record<SubtesCode, boolean> = { TWK: skd.passTWK, TIU: skd.passTIU, TKP: skd.passTKP }
  const threshold = skd.threshold ?? { ...SKD_PASSING_GRADE, total: null }
  const maxPer = skd.maxPer ?? SKD_MAX_SCORE
  const failed = [...SKD_SUBTES.filter((s) => !pass[s]), ...(skd.passTotal === false ? ["skor total"] : [])]
  return (
    <section className="flex flex-col gap-4" aria-label="Rekap SKD">
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6",
          skd.passed ? "bg-gradient-to-br from-emerald-600 to-emerald-800 text-white" : "bg-gradient-to-br from-rose-600 to-rose-800 text-white"
        )}
      >
        <div>
          <p className="text-sm opacity-85">Status kelulusan Nilai Ambang Batas SKD{skd.formasi ? ` · ${skd.formasi}` : ""}</p>
          <p className="mt-1 flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            {skd.passed ? <Award className="size-7" aria-hidden /> : <XCircle className="size-7" aria-hidden />}
            {skd.passed ? "LULUS" : "TIDAK LULUS"}
          </p>
          {!skd.passed && (
            <p className="mt-1 text-sm opacity-85">
              Belum memenuhi ambang batas: {failed.join(", ")}
            </p>
          )}
        </div>
        <div className="text-right">
          <p className="text-sm opacity-85">Total skor SKD</p>
          <p className="text-4xl font-bold tabular-nums">
            {skd.total}
            <span className="text-lg font-medium opacity-75">/{skd.max}</span>
          </p>
          {threshold.total !== null && <p className="text-xs opacity-85">Skor total minimal ≥ {threshold.total}</p>}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {SKD_SUBTES.map((s) => (
          <div key={s} className="flex flex-col gap-2 rounded-2xl bg-card p-4 ring-1 ring-border/60">
            <div className="flex items-center justify-between">
              <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", TINT[s])}>{s}</span>
              <span className={cn("text-xs font-semibold", threshold[s] === null ? "text-muted-foreground" : pass[s] ? "text-tint-green-fg" : "text-destructive")}>
                {threshold[s] === null ? "Tanpa ambang" : pass[s] ? "Memenuhi" : "Belum memenuhi"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{SKD_SUBTES_NAME[s]}</p>
            <p className="text-3xl font-bold tabular-nums">
              {skd[s]}
              <span className="text-sm font-medium text-muted-foreground">/{maxPer[s]}</span>
            </p>
            <div className="relative h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div className={cn("h-full rounded-full", pass[s] ? "bg-emerald-500" : "bg-rose-500")} style={{ width: `${maxPer[s] ? Math.min(100, (skd[s] / maxPer[s]) * 100) : 0}%` }} />
              {threshold[s] !== null && maxPer[s] > 0 && <div className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: `${Math.min(100, ((threshold[s] as number) / maxPer[s]) * 100)}%` }} />}
            </div>
            <p className="text-xs text-muted-foreground">{threshold[s] === null ? "Ambang batas tidak diberlakukan" : `Ambang batas ≥ ${threshold[s]}`}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function PlainSummary({ score, pending }: { score: number | null; pending: boolean }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Nilai</span>
        <span className="text-3xl font-bold tabular-nums">{score ?? (pending ? "Menunggu koreksi" : "—")}</span>
      </CardContent>
    </Card>
  )
}
