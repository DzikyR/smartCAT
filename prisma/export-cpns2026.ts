import { writeFileSync, mkdirSync } from "node:fs"
import { PACKAGES } from "./seeds/packages"
import type { SeedQuestion } from "./seeds/types"

/**
 * Ekspor paket soal SKD CPNS 2026 ke docs/soal/paket_N_skd_2026.json & .md
 * (kunci, pembahasan, bobot TKP, kode SVG figural). Sumber kebenaran tetap berkas seeder.
 *   npx tsx prisma/export-cpns2026.ts 3 4 5     (tanpa argumen = semua paket)
 */
const LETTERS = ["A", "B", "C", "D", "E"] as const
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PACKAGES)
mkdirSync("docs/soal", { recursive: true })

const stripSvg = (s: string) => s.replace(/<svg[\s\S]*?<\/svg>/g, "[gambar]")
const hasSvg = (s: string) => s.includes("<svg")

for (const no of wanted) {
  const pkg = PACKAGES[no]
  if (!pkg) throw new Error(`Paket ${no} tidak dikenal`)
  const all: SeedQuestion[] = [...pkg.TWK, ...pkg.TIU, ...pkg.TKP]
  const json = {
    paket: Number(no),
    judul: `Tryout SKD CPNS 2026 - Paket ${no}`,
    komposisi: { TWK: pkg.TWK.length, TIU: pkg.TIU.length, TKP: pkg.TKP.length, total: all.length },
    penilaian: "TWK & TIU: benar 5, salah/kosong 0. TKP: bobot 1–5 per opsi. Ambang: TWK 65, TIU 80, TKP 166.",
    soal: all.map((q, i) => ({
      nomor: i + 1,
      subtes: q.subtes,
      topik: q.topic,
      kesulitan: q.difficulty,
      pertanyaan: q.prompt,
      opsi: Object.fromEntries(q.options.map((o, j) => [LETTERS[j], o])),
      ...(q.subtes === "TKP" ? { bobot: Object.fromEntries(q.scores.map((s, j) => [LETTERS[j], s])) } : { kunci: q.key }),
      pembahasan: q.pembahasan,
    })),
  }
  writeFileSync(`docs/soal/paket_${no}_skd_2026.json`, JSON.stringify(json, null, 2) + "\n")

  const md: string[] = [
    `# Tryout SKD CPNS 2026 — Paket ${no}`,
    "",
    `${all.length} soal: TWK ${pkg.TWK.length} (nomor 1–${pkg.TWK.length}), TIU ${pkg.TIU.length} (nomor ${pkg.TWK.length + 1}–${pkg.TWK.length + pkg.TIU.length}), TKP ${pkg.TKP.length} (nomor ${pkg.TWK.length + pkg.TIU.length + 1}–${all.length}).`,
    "",
    "Penilaian: TWK & TIU benar 5, salah/kosong 0; TKP bobot 1–5 per opsi. Ambang batas: TWK 65 · TIU 80 · TKP 166.",
    "Soal figural memuat kode SVG; versi bergambar ada di berkas JSON dan di aplikasi.",
    "",
  ]
  let section = ""
  all.forEach((q, i) => {
    if (q.subtes !== section) {
      section = q.subtes
      md.push(`## ${section === "TWK" ? "Tes Wawasan Kebangsaan (TWK)" : section === "TIU" ? "Tes Intelegensia Umum (TIU)" : "Tes Karakteristik Pribadi (TKP)"}`, "")
    }
    md.push(`### ${i + 1}. ${q.topic}`, "", stripSvg(q.prompt).trim(), "")
    if (hasSvg(q.prompt)) md.push("```svg", q.prompt.match(/<svg[\s\S]*?<\/svg>/)![0], "```", "")
    q.options.forEach((o, j) => {
      const tag = q.subtes === "TKP" ? ` _(bobot ${q.scores[j]})_` : ""
      md.push(hasSvg(o) ? `- **${LETTERS[j]}.** [gambar]${tag}` : `- **${LETTERS[j]}.** ${o}${tag}`)
    })
    md.push("")
    if (q.subtes !== "TKP") md.push(`**Kunci: ${q.key}**`, "")
    md.push(`**Pembahasan.** ${q.pembahasan}`, "")
  })
  writeFileSync(`docs/soal/paket_${no}_skd_2026.md`, md.join("\n"))

  const dist = (["TWK", "TIU"] as const).map((s) => `${s} ${LETTERS.map((l) => `${l}${(pkg[s] as { key: string }[]).filter((q) => q.key === l).length}`).join(" ")}`)
  console.log(`✓ Paket ${no}: ${all.length} soal → docs/soal/paket_${no}_skd_2026.{json,md} · sebaran kunci ${dist.join(" · ")}`)
}
