"use server"

import { refresh } from "next/cache"
import { z } from "zod"
import { db } from "@/lib/db"
import { audit } from "@/lib/audit"
import { requireRole } from "@/lib/auth/dal"
import { ADMINS } from "@/lib/auth/roles"
import { fail, formObject, ok, prismaCode, zodFail, type ActionResult } from "@/lib/action-result"
import { optionalLocalDateTime } from "@/lib/validation"
import { appOrigin } from "@/lib/auth/account"
import { couponShareText, couponSharePath, couponState, customCodeError, generateCouponCode, MAX_COUPONS_PER_BATCH, normalizeCustomCode, type CouponState } from "@/lib/auth/coupon"
import { qrDataUrl } from "@/lib/classes/qr"
import { formatDateTime } from "@/lib/format"
import { getAuthSettings, getTexts } from "@/lib/site/config"

const schema = z.object({
  batch: z.string().trim().min(2, "Minimal 2 karakter").max(60, "Maksimal 60 karakter"),
  /** acak = dibuat sistem; custom = kode ditentukan admin (satu per baris) */
  mode: z.enum(["acak", "custom"]).default("acak"),
  count: z.coerce.number("Jumlah harus angka").int("Bilangan bulat").min(1, `1–${MAX_COUPONS_PER_BATCH}`).max(MAX_COUPONS_PER_BATCH, `1–${MAX_COUPONS_PER_BATCH}`).optional(),
  codes: z.string().max(30_000, "Terlalu panjang").optional(),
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
  const { batch, mode, count, codes: rawCodes, groupId, expiresAt } = parsed.data
  if (expiresAt && expiresAt <= new Date()) return fail("Periksa isian.", { expiresAt: "Harus di masa depan" })
  if (groupId && !(await db.group.findUnique({ where: { id: groupId }, select: { id: true } }))) return fail("Periksa isian.", { groupId: "Kelompok tidak ditemukan" })

  if (mode === "custom") {
    // Kode ditentukan admin: satu per baris (koma/titik koma juga diterima), huruf saja/angka saja boleh.
    const list = (rawCodes ?? "")
      .split(/[\n,;]+/)
      .map(normalizeCustomCode)
      .filter(Boolean)
    if (list.length === 0) return fail("Periksa isian.", { codes: "Isi minimal satu kode" })
    if (list.length > MAX_COUPONS_PER_BATCH) return fail("Periksa isian.", { codes: `Maksimal ${MAX_COUPONS_PER_BATCH} kode sekaligus` })
    const invalid = list.map((c) => [c, customCodeError(c)] as const).filter(([, e]) => e)
    if (invalid.length) return fail("Periksa isian.", { codes: invalid.slice(0, 3).map(([c, e]) => `"${c}": ${e}`).join("; ") })
    const dupes = list.filter((c, i) => list.indexOf(c) !== i)
    if (dupes.length) return fail("Periksa isian.", { codes: `Kode ganda: ${[...new Set(dupes)].slice(0, 5).join(", ")}` })
    const taken = await db.loginCoupon.findMany({ where: { code: { in: list } }, select: { code: true } })
    if (taken.length) return fail("Periksa isian.", { codes: `Sudah dipakai kupon lain: ${taken.slice(0, 5).map((t) => t.code).join(", ")}` })
    try {
      await db.loginCoupon.createMany({ data: list.map((code) => ({ code, batch, groupId, expiresAt, createdById: actor.id })) })
    } catch (e) {
      if (prismaCode(e) === "P2002") return fail("Salah satu kode baru saja dipakai kupon lain. Periksa lalu coba lagi.", { codes: "Kode sudah ada" })
      throw e
    }
    await audit("COUPONS_GENERATED", { userId: actor.id, entity: "LoginCoupon", metadata: { batch, count: list.length, custom: true, groupId, expiresAt: expiresAt?.toISOString() ?? null } })
    refresh()
    return ok(`${list.length} kupon custom dibuat untuk batch "${batch}".`, { batch, count: list.length })
  }

  if (!count) return fail("Periksa isian.", { count: `Isi 1–${MAX_COUPONS_PER_BATCH}` })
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

export type CouponShare = { code: string; url: string; qr: string; text: string; state: CouponState; userName: string | null; couponLogin: boolean }

/** Data untuk dialog "Bagikan kupon": tautan login berisi kode, QR, dan pesan siap kirim. */
export async function getCouponShare(id: string): Promise<ActionResult<CouponShare>> {
  await requireRole(...ADMINS)
  const c = await db.loginCoupon.findUnique({
    where: { id: String(id) },
    select: { code: true, isActive: true, expiresAt: true, userId: true, user: { select: { name: true } } },
  })
  if (!c) return fail("Kupon tidak ditemukan.")
  const [texts, settings] = await Promise.all([getTexts(), getAuthSettings()])
  const url = `${appOrigin()}${couponSharePath(c.code)}`
  const state = couponState(c)
  return ok(undefined, {
    code: c.code,
    url,
    qr: await qrDataUrl(url),
    text: couponShareText({ appName: texts["app.name"], code: c.code, url, expiresAt: c.expiresAt, used: !!c.userId, formatDate: formatDateTime }),
    state,
    userName: c.user?.name ?? null,
    couponLogin: settings.couponLogin,
  })
}
