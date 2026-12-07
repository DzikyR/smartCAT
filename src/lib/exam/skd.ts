/**
 * Aturan SKD CPNS 2026 (KepmenPANRB No. 674 Tahun 2026 — Formasi Umum) — fungsi murni.
 *
 *   TWK  no.  1–30   30 soal   maks 150   ambang batas ≥ 65
 *   TIU  no. 31–65   35 soal   maks 175   ambang batas ≥ 80
 *   TKP  no. 66–110  45 soal   maks 225   ambang batas ≥ 166
 *
 * TWK/TIU: benar 5, salah/kosong 0. TKP: skor opsi terpilih 1–5, kosong 0.
 * Lulus = ketiga ambang batas terpenuhi.
 *
 * Angka di file ini adalah nilai BAWAAN. Nilai yang berlaku diatur Super Admin/Admin di menu
 * Regulasi SKD (/admin/regulasi, disimpan di site_settings "skd.regulation") — lihat
 * SkdRegulation & parseRegulation di bawah, dan loader server src/lib/exam/regulation.ts.
 */

export const SKD_SUBTES = ["TWK", "TIU", "TKP"] as const
export type SubtesCode = (typeof SKD_SUBTES)[number]

export const SKD_SUBTES_NAME: Record<SubtesCode, string> = {
  TWK: "Tes Wawasan Kebangsaan",
  TIU: "Tes Intelegensia Umum",
  TKP: "Tes Karakteristik Pribadi",
}

/** Jumlah soal tiap subtes (urutan blok = urutan SKD_SUBTES). */
export const SKD_COMPOSITION: Record<SubtesCode, number> = { TWK: 30, TIU: 35, TKP: 45 }
export const SKD_PASSING_GRADE: Record<SubtesCode, number> = { TWK: 65, TIU: 80, TKP: 166 }
export const SKD_POINTS_PER_QUESTION = 5
export const SKD_TOTAL_QUESTIONS = 110
export const SKD_DURATION_MINUTES = 100
export const SKD_MAX_SCORE: Record<SubtesCode, number> = {
  TWK: SKD_COMPOSITION.TWK * SKD_POINTS_PER_QUESTION,
  TIU: SKD_COMPOSITION.TIU * SKD_POINTS_PER_QUESTION,
  TKP: SKD_COMPOSITION.TKP * SKD_POINTS_PER_QUESTION,
}

export const SKD_PRESET = {
  title: "Tryout SKD CPNS 2026",
  durationMinutes: SKD_DURATION_MINUTES,
  questionsPerPage: 1,
  scoringMode: "SKD_CPNS",
  kind: "TRYOUT",
  shuffleQuestions: false,
  shuffleOptions: true,
  showScore: true,
  showReview: true,
} as const

/** Rentang nomor soal tiap subtes, mis. TIU → { from: 31, to: 65 }. */
export function skdNumberRange(subtes: SubtesCode, composition: Record<SubtesCode, number> = SKD_COMPOSITION) {
  let from = 1
  for (const s of SKD_SUBTES) {
    if (s === subtes) return { from, to: from + composition[s] - 1 }
    from += composition[s]
  }
  return { from: 0, to: -1 }
}

export function isSubtes(value: unknown): value is SubtesCode {
  return typeof value === "string" && (SKD_SUBTES as readonly string[]).includes(value)
}

/** Normalisasi teks subtes dari impor ("twk", "Wawasan Kebangsaan", …); null bila kosong/tidak dikenal. */
export function parseSubtes(value: unknown): SubtesCode | null {
  const v = String(value ?? "").trim().toUpperCase()
  if (!v) return null
  if (isSubtes(v)) return v
  if (v.includes("WAWASAN")) return "TWK"
  if (v.includes("INTELEGENSI") || v.includes("INTELIGENSI")) return "TIU"
  if (v.includes("KARAKTERISTIK")) return "TKP"
  return null
}

// ---------------------------------------------------------------------------
// Regulasi (dapat diatur Super Admin/Admin)
// ---------------------------------------------------------------------------

/** Ambang batas satu formasi. null = ambang subtes/total tidak diberlakukan. */
export type SkdFormasi = {
  /** Kode unik (slug), mis. "umum", "cumlaude" */
  key: string
  name: string
  passing: Record<SubtesCode, number | null>
  /** Skor total minimal (opsional), mis. formasi yang memakai nilai kumulatif */
  minTotal: number | null
}

export type SkdRegulation = {
  /** Dasar hukum yang ditampilkan, mis. "KepmenPANRB No. 674 Tahun 2026" */
  dasarHukum: string
  durationMinutes: number
  composition: Record<SubtesCode, number>
  /** Formasi pertama ("umum") = bawaan untuk ujian yang tidak memilih formasi */
  formasi: SkdFormasi[]
}

export const DEFAULT_FORMASI: SkdFormasi = { key: "umum", name: "Formasi Umum", passing: { ...SKD_PASSING_GRADE }, minTotal: null }

export const DEFAULT_REGULATION: SkdRegulation = {
  dasarHukum: "KepmenPANRB No. 674 Tahun 2026",
  durationMinutes: SKD_DURATION_MINUTES,
  composition: { ...SKD_COMPOSITION },
  formasi: [DEFAULT_FORMASI],
}

export const REGULATION_LIMITS = { maxPerSubtes: 100, maxTotalQuestions: 200, maxFormasi: 12, maxDuration: 600 } as const

export const maxScoreOf = (composition: Record<SubtesCode, number>): Record<SubtesCode, number> => ({
  TWK: composition.TWK * SKD_POINTS_PER_QUESTION,
  TIU: composition.TIU * SKD_POINTS_PER_QUESTION,
  TKP: composition.TKP * SKD_POINTS_PER_QUESTION,
})
export const totalQuestionsOf = (composition: Record<SubtesCode, number>) => composition.TWK + composition.TIU + composition.TKP

const isInt = (v: unknown, min: number, max: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= min && v <= max

/**
 * Validasi regulasi (dari form admin / JSON tersimpan). Mengembalikan pesan error (kosong = sah).
 * Batas: tiap subtes 1–100 soal, total ≤ 200, ambang 0..skor maks, ≤ 12 formasi, kode formasi unik,
 * formasi "umum" wajib ada di urutan pertama, tiap formasi memberlakukan minimal satu ambang.
 */
export function regulationErrors(reg: SkdRegulation): string[] {
  const errors: string[] = []
  if (typeof reg.dasarHukum !== "string" || !reg.dasarHukum.trim() || reg.dasarHukum.length > 200) errors.push("Dasar hukum wajib diisi (maks. 200 karakter).")
  if (!isInt(reg.durationMinutes, 1, REGULATION_LIMITS.maxDuration)) errors.push(`Durasi harus 1–${REGULATION_LIMITS.maxDuration} menit.`)
  for (const s of SKD_SUBTES) {
    if (!isInt(reg.composition?.[s], 1, REGULATION_LIMITS.maxPerSubtes)) errors.push(`Jumlah soal ${s} harus 1–${REGULATION_LIMITS.maxPerSubtes}.`)
  }
  const compositionOk = errors.every((e) => !e.startsWith("Jumlah soal"))
  if (compositionOk && totalQuestionsOf(reg.composition) > REGULATION_LIMITS.maxTotalQuestions) errors.push(`Total soal maksimal ${REGULATION_LIMITS.maxTotalQuestions}.`)
  const max = compositionOk ? maxScoreOf(reg.composition) : null
  const totalMax = max ? max.TWK + max.TIU + max.TKP : null
  if (!Array.isArray(reg.formasi) || reg.formasi.length === 0) return [...errors, "Minimal satu formasi."]
  if (reg.formasi.length > REGULATION_LIMITS.maxFormasi) errors.push(`Maksimal ${REGULATION_LIMITS.maxFormasi} formasi.`)
  if (reg.formasi[0]?.key !== "umum") errors.push("Formasi pertama harus berkode \"umum\" (bawaan).")
  const keys = new Set<string>()
  const names = new Set<string>()
  reg.formasi.forEach((f, i) => {
    const name = typeof f?.name === "string" ? f.name.trim() : ""
    const label = name || `Formasi ${i + 1}`
    if (typeof f?.key !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.key) || f.key.length > 40) errors.push(`${label}: kode hanya huruf kecil, angka, dan tanda hubung (maks. 40).`)
    else if (keys.has(f.key)) errors.push(`${label}: kode "${f.key}" dipakai lebih dari sekali.`)
    else keys.add(f.key)
    if (!name || name.length > 80) errors.push(`Formasi ${i + 1}: nama wajib diisi (maks. 80 karakter).`)
    else if (names.has(name.toLowerCase())) errors.push(`${label}: nama dipakai lebih dari sekali.`)
    else names.add(name.toLowerCase())
    for (const s of SKD_SUBTES) {
      const v = f?.passing?.[s]
      if (v !== null && !isInt(v, 0, max?.[s] ?? 1000)) errors.push(`${label}: ambang ${s} harus 0–${max?.[s] ?? "skor maks"} atau dikosongkan.`)
    }
    if (f?.minTotal !== null && !isInt(f?.minTotal, 0, totalMax ?? 5000)) errors.push(`${label}: skor total minimal harus 0–${totalMax ?? "skor maks"} atau dikosongkan.`)
    if (f?.passing && SKD_SUBTES.every((s) => f.passing[s] === null) && f.minTotal === null) errors.push(`${label}: isi minimal satu ambang batas.`)
  })
  return errors
}

/** Bentuk ulang regulasi dari JSON tak tepercaya (tanpa validasi nilai). */
export function normalizeRegulation(value: unknown): SkdRegulation {
  const v = (value ?? {}) as Partial<SkdRegulation>
  const num = (x: unknown) => (x === null || x === undefined || x === "" ? null : Number(x))
  return {
    dasarHukum: typeof v.dasarHukum === "string" ? v.dasarHukum.trim() : "",
    durationMinutes: Number(v.durationMinutes),
    composition: { TWK: Number(v.composition?.TWK), TIU: Number(v.composition?.TIU), TKP: Number(v.composition?.TKP) },
    formasi: Array.isArray(v.formasi)
      ? v.formasi.map((f) => ({
          key: String(f?.key ?? "").trim(),
          name: String(f?.name ?? "").trim(),
          passing: { TWK: num(f?.passing?.TWK), TIU: num(f?.passing?.TIU), TKP: num(f?.passing?.TKP) },
          minTotal: num(f?.minTotal),
        }))
      : [],
  }
}

/** Regulasi tersimpan → nilai sah; bila rusak/tidak sah kembali ke bawaan (ujian tetap berjalan). */
export function parseRegulation(value: unknown): SkdRegulation {
  if (!value || typeof value !== "object") return DEFAULT_REGULATION
  const reg = normalizeRegulation(value)
  return regulationErrors(reg).length ? DEFAULT_REGULATION : reg
}

/** Formasi untuk ujian (kode tak dikenal/kosong → formasi pertama). */
export function formasiOf(reg: SkdRegulation, key: string | null | undefined): SkdFormasi {
  return reg.formasi.find((f) => f.key === key) ?? reg.formasi[0] ?? DEFAULT_FORMASI
}

/** Ringkasan ambang batas, mis. "TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166". */
export function describeFormasi(f: Pick<SkdFormasi, "passing" | "minTotal">) {
  const parts = SKD_SUBTES.filter((s) => f.passing[s] !== null).map((s) => `${s} ≥ ${f.passing[s]}`)
  if (f.minTotal !== null) parts.push(`Total ≥ ${f.minTotal}`)
  return parts.join(" · ")
}

export type SkdResult = {
  TWK: number
  TIU: number
  TKP: number
  total: number
  max: number
  passTWK: boolean
  passTIU: boolean
  passTKP: boolean
  /** Ada bila formasi memakai skor total minimal */
  passTotal?: boolean
  passed: boolean
  /** Snapshot aturan saat dinilai — hasil lama tidak berubah bila regulasi diubah kemudian */
  formasi?: string
  threshold?: { TWK: number | null; TIU: number | null; TKP: number | null; total: number | null }
  maxPer?: Record<SubtesCode, number>
}

/**
 * Rekap SKD dari skor per soal. Soal tanpa subtes diabaikan.
 * `max` = jumlah poin maksimum soal bersubtes (550 untuk paket lengkap).
 * `formasi` = aturan kelulusan (bawaan Formasi Umum 65/80/166); ambang null = tidak diberlakukan.
 */
export function computeSkd(questions: { id: string; subtes: string | null; points: number }[], scores: Record<string, number>, formasi: SkdFormasi = DEFAULT_FORMASI): SkdResult {
  const sum: Record<SubtesCode, number> = { TWK: 0, TIU: 0, TKP: 0 }
  const maxPer: Record<SubtesCode, number> = { TWK: 0, TIU: 0, TKP: 0 }
  for (const q of questions) {
    if (!isSubtes(q.subtes)) continue
    sum[q.subtes] += Math.max(0, Math.min(q.points, scores[q.id] ?? 0))
    maxPer[q.subtes] += q.points
  }
  const meets = (value: number, min: number | null) => min === null || value >= min
  const total = sum.TWK + sum.TIU + sum.TKP
  const passTWK = meets(sum.TWK, formasi.passing.TWK)
  const passTIU = meets(sum.TIU, formasi.passing.TIU)
  const passTKP = meets(sum.TKP, formasi.passing.TKP)
  const passTotal = meets(total, formasi.minTotal)
  return {
    ...sum,
    total,
    max: maxPer.TWK + maxPer.TIU + maxPer.TKP,
    passTWK,
    passTIU,
    passTKP,
    ...(formasi.minTotal !== null ? { passTotal } : {}),
    passed: passTWK && passTIU && passTKP && passTotal,
    formasi: formasi.name,
    threshold: { ...formasi.passing, total: formasi.minTotal },
    maxPer,
  }
}

/** Penjaga tipe untuk Attempt.skdResult (kolom JSON). */
export function isSkdResult(v: unknown): v is SkdResult {
  const r = v as SkdResult | null
  return !!r && typeof r === "object" && typeof r.TWK === "number" && typeof r.TIU === "number" && typeof r.TKP === "number" && typeof r.passed === "boolean"
}

/** Nilai 0–100 untuk Attempt.score (kompatibel dengan rekap/gradebook lama). */
export function skdPercent(result: SkdResult) {
  return result.max > 0 ? Math.round((result.total / result.max) * 10000) / 100 : 0
}

const rank = (subtes: string | null) => (isSubtes(subtes) ? SKD_SUBTES.indexOf(subtes) : SKD_SUBTES.length)

/** Urutkan soal per blok subtes (TWK → TIU → TKP → lainnya), urutan di dalam blok dipertahankan. */
export function orderBySubtes<Q extends { subtes: string | null }>(questions: Q[]): Q[] {
  return questions
    .map((q, i) => ({ q, i }))
    .sort((a, b) => rank(a.q.subtes) - rank(b.q.subtes) || a.i - b.i)
    .map((x) => x.q)
}

/** Acak urutan soal hanya di dalam blok subtes, agar rentang nomor TWK/TIU/TKP tetap. */
export function shuffleWithinSubtes<Q extends { id: string; subtes: string | null }>(questions: Q[], random: () => number = Math.random): string[] {
  const blocks = new Map<number, string[]>()
  for (const q of orderBySubtes(questions)) {
    const r = rank(q.subtes)
    blocks.set(r, [...(blocks.get(r) ?? []), q.id])
  }
  const out: string[] = []
  for (const r of [...blocks.keys()].sort((a, b) => a - b)) {
    const ids = blocks.get(r)!
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[ids[i], ids[j]] = [ids[j], ids[i]]
    }
    out.push(...ids)
  }
  return out
}

// ---------------------------------------------------------------------------
// Bobot TKP
// ---------------------------------------------------------------------------

export type TkpScores = Record<string, number>

/**
 * Parse bobot TKP "A:5|B:4|C:3|D:2|E:1" (pemisah | , ; atau spasi; huruf → id opsi a–e).
 * Mengembalikan null bila teks bukan format bobot.
 */
export function parseTkpWeights(text: string): Record<string, number> | null {
  const parts = text
    .trim()
    .split(/[|,;\s]+/)
    .filter(Boolean)
  if (parts.length === 0) return null
  const out: Record<string, number> = {}
  for (const p of parts) {
    const m = /^([A-Fa-f])\s*[:=]\s*(-?\d+(?:[.,]\d+)?)$/.exec(p)
    if (!m) return null
    out[m[1].toLowerCase()] = Number(m[2].replace(",", "."))
  }
  return out
}

export const looksLikeTkpWeights = (text: string) => parseTkpWeights(text) !== null

/**
 * Validasi bobot TKP terhadap id opsi yang terisi: tiap opsi wajib bernilai bulat 1–5,
 * tidak boleh berulang. Mengembalikan pesan error atau null.
 */
export function tkpWeightsError(scores: Record<string, number>, optionIds: string[]): string | null {
  if (optionIds.length !== 5) return "soal TKP wajib tepat 5 pilihan (A–E)"
  for (const id of optionIds) {
    const v = scores[id]
    if (v === undefined) return `bobot pilihan ${id.toUpperCase()} belum diisi`
    if (!Number.isInteger(v) || v < 1 || v > 5) return `bobot pilihan ${id.toUpperCase()} harus bilangan bulat 1–5`
  }
  if (Object.keys(scores).some((k) => !optionIds.includes(k))) return "bobot menunjuk pilihan yang tidak ada"
  if (new Set(optionIds.map((id) => scores[id])).size !== optionIds.length) return "bobot 1–5 tidak boleh berulang dalam satu soal"
  return null
}

/** Format bobot untuk ekspor/pratinjau: "A:5|B:4|…" mengikuti urutan opsi. */
export function formatTkpWeights(scores: Record<string, number>, optionIds: string[]) {
  return optionIds.map((id) => `${id.toUpperCase()}:${scores[id] ?? "?"}`).join("|")
}
