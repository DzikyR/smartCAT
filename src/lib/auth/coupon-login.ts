import "server-only"
import { db } from "@/lib/db"
import { generateTempPassword, hashPassword } from "@/lib/password"
import { prismaCode } from "@/lib/action-result"
import { couponEmail, couponLookupCandidates, couponUsername } from "./coupon"

export type CouponLoginError = "coupon_invalid" | "coupon_expired" | "coupon_name" | "coupon_inactive_account"
export type CouponLoginResult = { ok: true; user: { id: string; name: string; email: string; role: "PESERTA" } } | { ok: false; error: CouponLoginError }

/** Nama diawali huruf; boleh huruf, angka, spasi, dan tanda baca nama umum. */
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\p{N} .,'-]{1,99}$/u

/**
 * Login Mode 2 — kode kupon.
 *  - Kupon belum dipakai: wajib isi nama → buat akun PESERTA (terverifikasi, batas akses = masa
 *    berlaku kupon), ikat ke kupon, masukkan ke kelompok kupon (bila ada).
 *  - Kupon sudah dipakai: masuk ke akun pemiliknya (kode = kredensial; nama diabaikan).
 * Pesan error sengaja umum untuk kode yang tidak ada/nonaktif agar kupon tidak bisa ditebak.
 */
export async function redeemCoupon(rawCode: unknown, rawName: unknown, retried = false): Promise<CouponLoginResult> {
  // Kode acak ("XXXXX-XXXXX", boleh diketik tanpa tanda hubung) atau kode custom buatan admin.
  const candidates = couponLookupCandidates(rawCode)
  if (candidates.length === 0) return { ok: false, error: "coupon_invalid" }
  const coupon = await db.loginCoupon.findFirst({
    where: { code: { in: candidates } },
    select: { id: true, code: true, isActive: true, expiresAt: true, groupId: true, user: { select: { id: true, name: true, email: true, role: true, isActive: true } } },
  })
  if (!coupon || !coupon.isActive) return { ok: false, error: "coupon_invalid" }
  if (coupon.expiresAt && coupon.expiresAt <= new Date()) return { ok: false, error: "coupon_expired" }

  if (coupon.user) {
    if (!coupon.user.isActive || coupon.user.role !== "PESERTA") return { ok: false, error: "coupon_inactive_account" }
    await db.user.update({ where: { id: coupon.user.id }, data: { lastLoginAt: new Date() } })
    return { ok: true, user: { id: coupon.user.id, name: coupon.user.name, email: coupon.user.email, role: "PESERTA" } }
  }

  const name = String(rawName ?? "")
    .trim()
    .replace(/\s+/g, " ")
  if (!NAME.test(name)) return { ok: false, error: "coupon_name" }

  const passwordHash = await hashPassword(generateTempPassword(32), 10) // tidak diketahui siapa pun
  try {
    const user = await db.$transaction(async (tx) => {
      // Klaim kupon secara atomik: hanya satu permintaan yang berhasil bila dua orang memakai kode yang sama bersamaan.
      const created = await tx.user.create({
        data: {
          name,
          email: couponEmail(coupon.code),
          username: couponUsername(coupon.code),
          role: "PESERTA",
          passwordHash,
          approvedAt: new Date(),
          accessUntil: coupon.expiresAt,
          lastLoginAt: new Date(),
        },
        select: { id: true, name: true, email: true },
      })
      const claimed = await tx.loginCoupon.updateMany({ where: { id: coupon.id, userId: null }, data: { userId: created.id, redeemedAt: new Date() } })
      if (claimed.count === 0) throw new Error("COUPON_RACE")
      if (coupon.groupId) await tx.groupMember.create({ data: { groupId: coupon.groupId, userId: created.id, role: "STUDENT", status: "ACTIVE", joinedVia: `kupon:${coupon.id}` } })
      return created
    })
    return { ok: true, user: { ...user, role: "PESERTA" } }
  } catch (e) {
    // Kupon baru saja diklaim permintaan lain → coba lagi sebagai login biasa.
    if (!retried && ((e instanceof Error && e.message === "COUPON_RACE") || prismaCode(e) === "P2002")) return redeemCoupon(coupon.code, rawName, true)
    throw e
  }
}
