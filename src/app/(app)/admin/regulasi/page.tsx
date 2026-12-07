import type { Metadata } from "next"
import { db } from "@/lib/db"
import { requireRole } from "@/lib/auth/dal"
import { ADMINS } from "@/lib/auth/roles"
import { getSkdRegulation, regulationIsDefault } from "@/lib/exam/regulation"
import { DEFAULT_REGULATION } from "@/lib/exam/skd"
import { PageHeader } from "@/components/shell/page-parts"
import { RegulationEditor } from "./regulation-editor"

export const metadata: Metadata = { title: "Regulasi SKD" }

export default async function RegulationPage() {
  await requireRole(...ADMINS)
  const [regulation, isDefault, usage] = await Promise.all([
    getSkdRegulation(),
    regulationIsDefault(),
    db.exam.groupBy({ by: ["skdFormasi"], where: { scoringMode: "SKD_CPNS" }, _count: true }),
  ])
  // Ujian tanpa formasi memakai formasi pertama ("umum").
  const usedBy = Object.fromEntries(usage.map((u) => [u.skdFormasi ?? "umum", u._count])) as Record<string, number>
  if (usage.some((u) => u.skdFormasi === null)) usedBy.umum = usage.filter((u) => u.skdFormasi === null || u.skdFormasi === "umum").reduce((s, u) => s + u._count, 0)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Regulasi SKD"
        description="Atur dasar hukum, komposisi soal, durasi, dan Nilai Ambang Batas per formasi. Perubahan berlaku untuk ujian yang dikumpulkan sesudahnya — hasil yang sudah ada tetap memakai aturan saat dinilai."
      />
      <RegulationEditor initial={regulation} defaults={DEFAULT_REGULATION} isDefault={isDefault} usedBy={usedBy} />
    </div>
  )
}
