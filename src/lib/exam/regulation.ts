import "server-only"
import { cache } from "react"
import { db } from "@/lib/db"
import { DEFAULT_REGULATION, parseRegulation, type SkdRegulation } from "./skd"

/** Kunci baris site_settings untuk Regulasi SKD. */
export const REGULATION_KEY = "skd.regulation"

/**
 * Regulasi SKD yang berlaku (diatur Super Admin/Admin di /admin/regulasi).
 * Dibaca langsung tanpa cache lintas-permintaan agar penilaian selalu memakai aturan
 * terbaru; dedup per permintaan dengan React cache. DB bermasalah/isi rusak → bawaan.
 */
export const getSkdRegulation = cache(async (): Promise<SkdRegulation> => {
  try {
    const row = await db.siteSetting.findUnique({ where: { key: REGULATION_KEY }, select: { value: true } })
    return row ? parseRegulation(row.value) : DEFAULT_REGULATION
  } catch (e) {
    console.error("[regulasi] gagal memuat, memakai bawaan", e)
    return DEFAULT_REGULATION
  }
})

/** Apakah regulasi masih bawaan (belum pernah disimpan). */
export async function regulationIsDefault() {
  return !(await db.siteSetting.findUnique({ where: { key: REGULATION_KEY }, select: { key: true } }))
}
