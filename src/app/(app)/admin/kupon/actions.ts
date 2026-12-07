"use server"

import { refresh } from "next/cache"
import { z } from "zod"
import { db } from "@/lib/db"
import { audit } from "@/lib/audit"
import { requireRole } from "@/lib/auth/dal"
import { ADMINS } from "@/lib/auth/roles"
import { fail, formObject, ok, zodFail, type ActionResult } from "@/lib/action-result"
import { optionalLocalDateTime } from "@/lib/validation"
import { generateCouponCode, MAX_COUPONS_PER_BATCH } from "@/lib/auth/coupon"

const schema = z.object({
  batch: z.string().trim().min(2, "Minimal 2 karakter").max(60, "Maksimal 60 karakter"),
  count: z.coerce.number("Jumlah harus angka").int("Bilangan bulat").min(1, `1–${MAX_COUPONS_PER_BATCH}`).max(MAX_COUPONS_PER_BATCH, `1–${MAX_COUPONS_PER_BATCH}`),
  groupId: z
    .string()
    .optional()
    .transform((v) => v || null),
  expiresAt: optionalLocalDateTime,
})

/** Buat kupon login massal (Mode 2). Kode acak kriptografis; bentrok (sangat jarang) dibuat ulang. */
export async function generateCoupons(_prev: ActionResult, formData: FormData): Promise<ActionResult<{ batch: string; count: number }>> {
  const actor = await requireRole(...ADMINS)
  const parsed = schema.safeParse(formObject(formData))
  if (!parsed.success) return zodFail(parsed.error)
  const { batch, count, groupId, expiresAt } = parsed.data
  if (expiresAt && expiresAt <= new Date()) return fail("Periksa isian.", { expiresAt: "Harus di masa depan" })
  if (groupId && !(await db.group.findUnique({ where: { id: groupId }, select: { id: true } }))) return fail("Periksa isian.", { groupId: "Kelompok tidak ditemukan" })

  let created = 0
  for (let round = 0; round < 5 && created < count; round++) {
    const codes = new Set<string>()
    while (codes.size < count - created) codes.add(generateCouponCode())
    const r = await db.loginCoupon.createMany({
      data: [...codes].map((code) => ({ code, batch, groupId, expiresAt, createdById: actor.id })),
      skipDuplicates: true,
    })
    created += r.count
  }
  await audit("COUPONS_GENERATED", { userId: actor.id, entity: "LoginCoupon", metadata: { batch, count: created, groupId, expiresAt: expiresAt?.toISOString() ?? null } })
  refresh()
  return ok(`${created} kupon dibuat untuk batch "${batch}".`, { batch, count: created })
}

/**
 * Aktifkan/nonaktifkan kupon. Menonaktifkan kupon yang sudah dipakai juga menutup akses
 * pemiliknya (sesi berjalan berhenti pada permintaan berikutnya).
 */
export async function setCouponsActive(ids: string[], active: boolean): Promise<ActionResult> {
  const actor = await requireRole(...ADMINS)
  const list = [...new Set((Array.isArray(ids) ? ids : []).map(String))].slice(0, 1000)
  if (list.length === 0) return fail("Pilih kupon terlebih dahulu.")
  const coupons = await db.loginCoupon.findMany({ where: { id: { in: list } }, select: { id: true, userId: true } })
  const userIds = coupons.map((c) => c.userId).filter((v): v is string => !!v)
  await db.$transaction([
    db.loginCoupon.updateMany({ where: { id: { in: coupons.map((c) => c.id) } }, data: { isActive: active } }),
    ...(userIds.length ? [db.user.updateMany({ where: { id: { in: userIds }, role: "PESERTA" }, data: { isActive: active } })] : []),
  ])
  await audit(active ? "COUPONS_ACTIVATED" : "COUPONS_DEACTIVATED", { userId: actor.id, entity: "LoginCoupon", severity: active ? "INFO" : "WARNING", metadata: { count: coupons.length } })
  refresh()
  return ok(`${coupons.length} kupon ${active ? "diaktifkan" : "dinonaktifkan"}.`)
}

/** Hapus kupon yang BELUM dipakai (kupon terpakai disimpan agar akun & hasil peserta tetap terlacak). */
export async function deleteUnusedCoupons(ids: string[]): Promise<ActionResult> {
  const actor = await requireRole(...ADMINS)
  const list = [...new Set((Array.isArray(ids) ? ids : []).map(String))].slice(0, 1000)
  if (list.length === 0) return fail("Pilih kupon terlebih dahulu.")
  const r = await db.loginCoupon.deleteMany({ where: { id: { in: list }, userId: null } })
  await audit("COUPONS_DELETED", { userId: actor.id, entity: "LoginCoupon", severity: "WARNING", metadata: { count: r.count } })
  refresh()
  return r.count ? ok(`${r.count} kupon belum terpakai dihapus.${r.count < list.length ? " Kupon yang sudah dipakai tidak dihapus." : ""}`) : fail("Kupon yang sudah dipakai tidak dapat dihapus — nonaktifkan saja.")
}
