import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Sparkles } from "lucide-react"
import { describeFormasi, SKD_PRESET, skdNumberRange, totalQuestionsOf } from "@/lib/exam/skd"
import { getSkdRegulation } from "@/lib/exam/regulation"
import { db } from "@/lib/db"
import { ACTIVE_STUDENT, targetableClasses } from "@/lib/classes/access"
import { requireRole } from "@/lib/auth/dal"
import { STAFF } from "@/lib/auth/roles"
import { listManagedSubjects } from "@/lib/data/access"
import { EmptyState, PageHeader, str } from "@/components/shell/page-parts"
import { buttonVariants } from "@/components/ui/button"
import { createExam } from "../actions"
import { ExamForm } from "../exam-form"

export const metadata: Metadata = { title: "Buat Ujian" }

export default async function NewExamPage({ searchParams }: PageProps<"/ujian-kelola/baru">) {
  const user = await requireRole(...STAFF)
  const sp = await searchParams
  const [subjects, groups, categories, regulation] = await Promise.all([
    listManagedSubjects(user),
    db.group.findMany({ where: { AND: [{ archivedAt: null }, targetableClasses(user)] }, orderBy: { name: "asc" }, select: { id: true, name: true, _count: { select: { members: { where: ACTIVE_STUDENT } } } } }),
    db.examCategory.findMany({ where: { isActive: true }, orderBy: [{ sortOrder: "asc" }, { name: "asc" }], select: { id: true, name: true, kind: true } }),
    getSkdRegulation(),
  ])
  if (subjects.length === 0) return <EmptyState title="Belum ada mata uji yang Anda kelola" description="Ujian dibuat di dalam mata uji. Buat mata uji terlebih dahulu." action={<Link href="/mata-uji" className={buttonVariants({ className: "rounded-xl" })}>Buat mata uji</Link>} />
  const skdPreset = str(sp.preset) === "skd"
  // Preset SKD memilih mata uji SKD-CPNS (hasil seeder) bila tersedia.
  const pre = subjects.find((s) => s.id === str(sp.subject)) ?? (skdPreset ? subjects.find((s) => s.code === "SKD-CPNS") : undefined)
  // Preset mengikuti Regulasi SKD yang berlaku (diatur Admin di /admin/regulasi).
  const { composition, durationMinutes, dasarHukum } = regulation
  const total = totalQuestionsOf(composition)
  const umum = regulation.formasi[0]
  const range = (s: "TWK" | "TIU" | "TKP") => {
    const r = skdNumberRange(s, composition)
    return `${r.from}–${r.to} ${s}`
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <Link href="/ujian-kelola" className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 w-fit" })}>
        <ArrowLeft aria-hidden /> Kelola Ujian
      </Link>
      <PageHeader title="Buat Ujian" description="Setelah disimpan (sebagai draf), Anda akan diarahkan untuk mengisi soal." />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-tint-sky p-4 text-tint-sky-fg">
        <p className="flex items-start gap-2 text-sm">
          <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            <strong>Preset Tryout SKD CPNS 2026</strong> ({dasarHukum}) — {total} soal (TWK {composition.TWK} · TIU {composition.TIU} · TKP {composition.TKP}), {durationMinutes} menit, 1
            soal per layar, ambang batas {umum.name}: {describeFormasi(umum)}. Setelah disimpan, isi soal dengan tombol &quot;Isi {total} soal SKD dari bank&quot;.
          </span>
        </p>
        {skdPreset ? (
          <Link href="/ujian-kelola/baru" className={buttonVariants({ variant: "outline", size: "sm", className: "rounded-xl" })}>
            Kosongkan preset
          </Link>
        ) : (
          <Link href="/ujian-kelola/baru?preset=skd" className={buttonVariants({ size: "sm", className: "rounded-xl" })}>
            Gunakan preset
          </Link>
        )}
      </div>
      <ExamForm
        key={skdPreset ? "skd" : "blank"}
        preset={
          skdPreset
            ? {
                title: SKD_PRESET.title,
                kind: SKD_PRESET.kind,
                durationMinutes,
                questionsPerPage: SKD_PRESET.questionsPerPage,
                scoringMode: SKD_PRESET.scoringMode,
                shuffleQuestions: SKD_PRESET.shuffleQuestions,
                shuffleOptions: SKD_PRESET.shuffleOptions,
                showScore: SKD_PRESET.showScore,
                showReview: SKD_PRESET.showReview,
                timed: true,
                workType: "QUIZ",
                maxAttempts: 3,
                skdFormasi: umum.key,
                instructions: `Tryout SKD CPNS 2026 (CAT): ${total} soal — no. ${range("TWK")}, ${range("TIU")}, ${range("TKP")} — dalam ${durationMinutes} menit. TWK/TIU: benar 5, salah/kosong 0. TKP: skor 1–5 sesuai pilihan. Ambang batas sesuai formasi ujian (${umum.name}: ${describeFormasi(umum)}).`,
              }
            : undefined
        }
        action={createExam}
        submitLabel="Simpan & isi soal"
        subjects={(pre ? [pre, ...subjects.filter((s) => s !== pre)] : subjects).map((s) => ({ id: s.id, label: `${s.code} · ${s.name}` }))}
        groups={groups.map((g) => ({ id: g.id, name: g.name, members: g._count.members }))}
        preselectGroupId={str(sp.kelas)}
        categories={categories}
        formasiOptions={regulation.formasi.map((f) => ({ key: f.key, name: f.name, description: describeFormasi(f) }))}
      />
    </div>
  )
}
