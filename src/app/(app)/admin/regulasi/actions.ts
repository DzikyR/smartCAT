"use server"

import { refresh } from "next/cache"
import { db } from "@/lib/db"
import { audit } from "@/lib/audit"
import { requireRole } from "@/lib/auth/dal"
import { ADMINS } from "@/lib/auth/roles"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { normalizeRegulation, regulationErrors } from "@/lib/exam/skd"
import { getSkdRegulation, REGULATION_KEY } from "@/lib/exam/regulation"

/** Formasi yang masih dipakai ujian tidak boleh dihapus (ujian akan diam-diam pindah ke formasi bawaan). */
async function formasiInUse(keys: string[]) {
  if (keys.length === 0) return []
  return db.exam.findMany({ where: { scoringMode: "SKD_CPNS", skdFormasi: { in: keys } }, select: { title: true, skdFormasi: true }, take: 5 })
}

/**
 * Simpan Regulasi SKD (Super Admin & Admin). Data dari browser divalidasi ulang penuh.
 * Berlaku untuk percobaan yang dikumpulkan sesudahnya; hasil lama memakai snapshot aturannya sendiri.
 */
export async function saveRegulation(input: unknown): Promise<ActionResult> {
  const actor = await requireRole(...ADMINS)
  const next = normalizeRegulation(input)
  const errors = regulationErrors(next)
  if (errors.length) return fail(errors.slice(0, 5).join(" "))

  const before = await getSkdRegulation()
  const removed = before.formasi.map((f) => f.key).filter((k) => !next.formasi.some((f) => f.key === k))
  const used = await formasiInUse(removed)
  if (used.length) return fail(`Formasi masih dipakai ujian (mis. "${used[0].title}"). Ubah formasi ujian tersebut terlebih dahulu.`)

  await db.siteSetting.upsert({ where: { key: REGULATION_KEY }, create: { key: REGULATION_KEY, value: next }, update: { value: next } })
  await audit("SKD_REGULATION_UPDATED", { userId: actor.id, entity: "SiteSetting", entityId: REGULATION_KEY, severity: "WARNING", metadata: { before, after: next } })
  refresh()
  return ok("Regulasi SKD disimpan. Berlaku untuk ujian yang dikumpulkan mulai sekarang.")
}

/** Kembali ke regulasi bawaan aplikasi (KepmenPANRB No. 674 Tahun 2026 — Formasi Umum). */
export async function resetRegulation(): Promise<ActionResult> {
  const actor = await requireRole(...ADMINS)
  const before = await getSkdRegulation()
  const used = await formasiInUse(before.formasi.map((f) => f.key).filter((k) => k !== "umum"))
  if (used.length) return fail(`Formasi "${used[0].skdFormasi}" masih dipakai ujian "${used[0].title}". Ubah formasi ujian tersebut terlebih dahulu.`)
  await db.siteSetting.deleteMany({ where: { key: REGULATION_KEY } })
  await audit("SKD_REGULATION_RESET", { userId: actor.id, entity: "SiteSetting", entityId: REGULATION_KEY, severity: "WARNING", metadata: { before } })
  refresh()
  return ok("Regulasi dikembalikan ke bawaan.")
}
