import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { db } from "@/lib/db"
import { requireFeature } from "@/lib/features/access"
import { STAFF } from "@/lib/auth/roles"
import { listManagedSubjects, managedSubjects } from "@/lib/data/access"
import { aiProvider } from "@/lib/ai/generate"
import { EmptyState, PageHeader, str } from "@/components/shell/page-parts"
import { buttonVariants } from "@/components/ui/button"
import { AiWizard } from "./ai-wizard"

export const metadata: Metadata = { title: "AI Generator Soal" }

export default async function AiGeneratorPage({ searchParams }: PageProps<"/bank-soal/ai">) {
  const user = await requireFeature("bank-soal.ai", ...STAFF)
  const sp = await searchParams
  const subjects = await listManagedSubjects(user)
  if (subjects.length === 0) return <EmptyState title="Belum ada mata uji yang Anda kelola" />
  const subject = subjects.find((s) => s.id === str(sp.subject)) ?? subjects.find((s) => s.code === "SKD-CPNS") ?? subjects[0]
  const exams = await db.exam.findMany({
    where: { subject: managedSubjects(user), attempts: { none: { status: { not: "IN_PROGRESS" } } } },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, subjectId: true },
  })
  const provider = await aiProvider()

  return (
    <div className="flex flex-col gap-6">
      <Link href={`/bank-soal?subject=${subject.id}`} className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 w-fit" })}>
        <ArrowLeft aria-hidden /> Bank Soal
      </Link>
      <PageHeader
        title="AI Question Generator & Extractor"
        description="Buat soal HOTS SKD CPNS 2026 dari kisi-kisi atau ubah contoh soal menjadi variasi baru. Semua hasil masuk Pratinjau Impor dulu — tidak ada yang tersimpan sebelum Anda menyetujuinya."
      />
      <AiWizard
        provider={provider === "anthropic" ? "Claude (Anthropic)" : provider === "gemini" ? "Gemini (Google)" : provider === "openai" ? "API lain (kompatibel OpenAI)" : null}
        subjects={subjects.map((s) => ({ id: s.id, label: `${s.code} · ${s.name}` }))}
        exams={exams}
        initialSubject={subject.id}
      />
    </div>
  )
}
