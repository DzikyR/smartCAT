import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"
import { buildQuestion } from "../src/lib/exam/question-build"
import { SKD_COMPOSITION, SKD_DURATION_MINUTES, SKD_PRESET, SKD_SUBTES, SKD_TOTAL_QUESTIONS } from "../src/lib/exam/skd"
import type { ImportedQuestion } from "../src/lib/exam/import"
import * as P1_TWK from "./seeds/seed-twk"
import * as P1_TIU from "./seeds/seed-tiu"
import * as P1_TKP from "./seeds/seed-tkp"
import * as P2_TWK from "./seeds/paket2/seed-twk"
import * as P2_TIU from "./seeds/paket2/seed-tiu"
import * as P2_TKP from "./seeds/paket2/seed-tkp"
import type { SeedQuestion } from "./seeds/types"

/**
 * Seeder paket SKD CPNS 2026 — `npm run seed:cpns2026` (Paket 1) · `npm run seed:cpns2026:p2` (Paket 2).
 * Nomor paket dibaca dari argumen pertama: `tsx prisma/seed-cpns2026.ts 2`.
 *
 *  1. Validasi 110 soal (TWK 30 · TIU 35 · TKP 45) memakai validator impor yang sama
 *     dengan aplikasi (buildQuestion: bobot TKP unik 1–5, sanitasi SVG, poin 5).
 *  2. Mata uji "SKD-CPNS" + soal bank bersubtes & berpembahasan.
 *  3. Ujian "Tryout SKD CPNS 2026 - Paket N": 110 soal berurutan (1–30 TWK, 31–65 TIU,
 *     66–110 TKP), 100 menit, 1 soal per layar, penilaian SKD_CPNS, terbit & terbuka untuk semua peserta.
 *
 * Idempoten: dijalankan ulang = soal & ujian paket ini dibuat ulang, KECUALI ujian sudah
 * dikerjakan peserta (agar nilai tidak rusak) — dalam hal itu seeder berhenti.
 */
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })

const SUBJECT_CODE = "SKD-CPNS"

/** Paket soal yang tersedia. Tambah paket baru = tambah folder prisma/seeds/paketN + satu baris di sini. */
const PACKAGES: Record<string, { TWK: SeedQuestion[]; TIU: SeedQuestion[]; TKP: SeedQuestion[] }> = {
  "1": { TWK: P1_TWK.TWK_QUESTIONS, TIU: P1_TIU.TIU_QUESTIONS, TKP: P1_TKP.TKP_QUESTIONS },
  "2": { TWK: P2_TWK.TWK_QUESTIONS, TIU: P2_TIU.TIU_QUESTIONS, TKP: P2_TKP.TKP_QUESTIONS },
}
const PAKET = process.argv[2] ?? "1"
const EXAM_TITLE = `Tryout SKD CPNS 2026 - Paket ${PAKET}`

function toImported(s: SeedQuestion, index: number): ImportedQuestion {
  const key = s.subtes === "TKP" ? s.scores.map((v, j) => `${String.fromCharCode(65 + j)}:${v}`).join("|") : s.key
  const r = buildQuestion({
    type: s.subtes === "TKP" ? "PG_TKP" : "PG",
    subtes: s.subtes,
    prompt: s.prompt,
    options: s.options,
    key,
    topic: s.topic,
    difficulty: s.difficulty,
    pembahasan: s.pembahasan,
  })
  if (!r.question) throw new Error(`Soal ${s.subtes} #${index + 1} (${s.topic}) tidak valid: ${r.error}`)
  return r.question
}

async function main() {
  // ---- 1. Validasi paket ----
  const sets = PACKAGES[PAKET]
  if (!sets) throw new Error(`Paket "${PAKET}" tidak dikenal. Pilihan: ${Object.keys(PACKAGES).join(", ")}.`)
  for (const s of SKD_SUBTES) {
    if (sets[s].length !== SKD_COMPOSITION[s]) throw new Error(`Jumlah soal ${s} = ${sets[s].length}, seharusnya ${SKD_COMPOSITION[s]}.`)
  }
  const questions = SKD_SUBTES.flatMap((s) => (sets[s] as SeedQuestion[]).map(toImported))
  if (questions.length !== SKD_TOTAL_QUESTIONS) throw new Error(`Total soal ${questions.length}, seharusnya ${SKD_TOTAL_QUESTIONS}.`)
  const prompts = new Set(questions.map((q) => q.prompt))
  if (prompts.size !== questions.length) throw new Error("Ada soal duplikat di paket.")
  // Soal bank dicocokkan lewat teks pertanyaan, jadi paket lain tidak boleh memakai teks yang sama.
  const rawPrompts = new Set(SKD_SUBTES.flatMap((s) => sets[s]).map((q) => q.prompt))
  for (const [no, other] of Object.entries(PACKAGES)) {
    if (no === PAKET) continue
    const clash = SKD_SUBTES.flatMap((s) => other[s]).find((q) => rawPrompts.has(q.prompt))
    if (clash) throw new Error(`Soal "${clash.prompt.slice(0, 60)}…" juga ada di Paket ${no}.`)
  }
  console.log(`✓ ${questions.length} soal valid (TWK ${SKD_COMPOSITION.TWK} · TIU ${SKD_COMPOSITION.TIU} · TKP ${SKD_COMPOSITION.TKP}).`)

  // ---- 2. Mata uji & pembuat ----
  const admin = await db.user.findFirst({ where: { role: { in: ["SUPER_ADMIN", "ADMIN"] }, isActive: true }, orderBy: { createdAt: "asc" }, select: { id: true } })
  const subject = await db.subject.upsert({
    where: { code: SUBJECT_CODE },
    update: {},
    create: {
      code: SUBJECT_CODE,
      name: "SKD CPNS 2026",
      type: "UMUM",
      description: "Seleksi Kompetensi Dasar CPNS 2026 — TWK, TIU, TKP (kisi-kisi KepmenPANRB No. 674 Tahun 2026, Formasi Umum).",
    },
  })

  const existing = await db.exam.findFirst({ where: { subjectId: subject.id, title: EXAM_TITLE }, select: { id: true, _count: { select: { attempts: true } } } })
  if (existing && existing._count.attempts > 0) {
    console.log(`! "${EXAM_TITLE}" sudah dikerjakan ${existing._count.attempts} peserta — tidak ditimpa. Hapus percobaan atau ganti judul bila ingin membuat ulang.`)
    return
  }

  const category = await db.examCategory.findFirst({ where: { kind: "TRYOUT", isActive: true }, orderBy: { sortOrder: "asc" }, select: { id: true } })

  await db.$transaction(
    async (tx) => {
      if (existing) await tx.exam.delete({ where: { id: existing.id } })
      // Soal bank paket ini (dicocokkan dari teks pertanyaan) dibuat ulang agar ikut versi terbaru.
      await tx.question.deleteMany({ where: { subjectId: subject.id, prompt: { in: [...prompts] } } })

      // ---- 3. Bank soal ----
      const bank = await tx.question.createManyAndReturn({
        data: questions.map((q) => ({
          subjectId: subject.id,
          createdById: admin?.id ?? null,
          type: q.type,
          prompt: q.prompt,
          options: q.options ?? [],
          answerKey: q.answerKey ?? {},
          points: q.points,
          topic: q.topic,
          difficulty: q.difficulty,
          subtes: q.subtes,
          pembahasan: q.pembahasan,
        })),
        select: { id: true, prompt: true },
      })
      const idOf = new Map(bank.map((b) => [b.prompt, b.id]))

      // ---- 4. Ujian preset ----
      await tx.exam.create({
        data: {
          subjectId: subject.id,
          createdById: admin?.id ?? null,
          categoryId: category?.id ?? null,
          title: EXAM_TITLE,
          kind: "TRYOUT",
          workType: "QUIZ",
          instructions: [
            `Simulasi CAT SKD CPNS 2026: ${SKD_TOTAL_QUESTIONS} soal dalam ${SKD_DURATION_MINUTES} menit.`,
            "• Nomor 1–30 TWK, 31–65 TIU, 66–110 TKP.",
            "• TWK & TIU: jawaban benar 5, salah/kosong 0. TKP: setiap pilihan bernilai 1–5.",
            "• Lulus bila TWK ≥ 65, TIU ≥ 80, dan TKP ≥ 166.",
            "• Jawaban tersimpan otomatis; ujian dikumpulkan otomatis saat waktu habis.",
          ].join("\n"),
          durationMinutes: SKD_PRESET.durationMinutes,
          questionsPerPage: SKD_PRESET.questionsPerPage,
          scoringMode: SKD_PRESET.scoringMode,
          shuffleQuestions: SKD_PRESET.shuffleQuestions,
          shuffleOptions: SKD_PRESET.shuffleOptions,
          showScore: SKD_PRESET.showScore,
          showReview: SKD_PRESET.showReview,
          maxAttempts: 3,
          openToAll: true,
          blockCopyPaste: true,
          publishedAt: new Date(),
          questions: {
            create: questions.map((q, i) => ({
              type: q.type,
              prompt: q.prompt,
              options: q.options ?? [],
              answerKey: q.answerKey ?? {},
              points: q.points,
              order: i + 1,
              sourceId: idOf.get(q.prompt) ?? null,
              subtes: q.subtes,
              pembahasan: q.pembahasan,
            })),
          },
        },
      })
    },
    { timeout: 60_000 }
  )

  console.log(`✓ Mata uji ${SUBJECT_CODE}: ${questions.length} soal bank.`)
  console.log(`✓ Ujian "${EXAM_TITLE}" terbit — ${SKD_DURATION_MINUTES} menit, 1 soal per layar, terbuka untuk semua peserta.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())
