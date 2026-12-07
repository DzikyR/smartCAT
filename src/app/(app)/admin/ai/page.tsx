import type { Metadata } from "next"
import { requireRole } from "@/lib/auth/dal"
import { describeAiConfig, getAiConfig } from "@/lib/ai/config"
import { PageHeader } from "@/components/shell/page-parts"
import { AiSettingsForm } from "./ai-settings-form"

export const metadata: Metadata = { title: "Pengaturan AI" }

export default async function AiSettingsPage() {
  await requireRole("SUPER_ADMIN")
  // Hanya ringkasan tersamar yang dikirim ke browser — API key utuh tetap di server.
  const summary = describeAiConfig(await getAiConfig())
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Pengaturan AI"
        description="API key untuk AI Question Generator & Extractor di Bank Soal. Kunci dienkripsi (AES-256-GCM) sebelum disimpan dan tidak pernah ditampilkan utuh."
      />
      <AiSettingsForm summary={summary} />
    </div>
  )
}
