/**
 * Kupon login — fungsi murni (format & pembuatan kode).
 *
 * Kode = kredensial peserta, jadi harus sulit ditebak: 10 karakter dari alfabet 31 huruf/angka
 * (tanpa 0/O/1/I/L yang mudah tertukar) ≈ 8×10¹⁴ kemungkinan, ditambah rate limit login.
 * Format tampilan "XXXXX-XXXXX"; masukan peserta boleh huruf kecil/spasi/tanpa tanda hubung.
 */
import { randomInt } from "node:crypto"

export const COUPON_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
export const COUPON_LENGTH = 10
export const MAX_COUPONS_PER_BATCH = 500

const PATTERN = new RegExp(`^[${COUPON_ALPHABET}]{${COUPON_LENGTH}}$`)

/** Kode acak kriptografis "XXXXX-XXXXX". */
export function generateCouponCode() {
  let raw = ""
  for (let i = 0; i < COUPON_LENGTH; i++) raw += COUPON_ALPHABET[randomInt(COUPON_ALPHABET.length)]
  return `${raw.slice(0, 5)}-${raw.slice(5)}`
}

/** Normalisasi masukan peserta → "XXXXX-XXXXX", atau null bila formatnya tidak mungkin sah. */
export function normalizeCouponCode(input: unknown): string | null {
  const raw = String(input ?? "")
    .toUpperCase()
    .replace(/[\s-]/g, "")
  if (!PATTERN.test(raw)) return null
  return `${raw.slice(0, 5)}-${raw.slice(5)}`
}

export type CouponState = "unused" | "used" | "expired" | "inactive"

export function couponState(c: { isActive: boolean; expiresAt: Date | null; userId: string | null }, now = new Date()): CouponState {
  if (!c.isActive) return "inactive"
  if (c.expiresAt && c.expiresAt <= now) return "expired"
  return c.userId ? "used" : "unused"
}

export const COUPON_STATE_LABEL: Record<CouponState, string> = {
  unused: "Belum dipakai",
  used: "Dipakai",
  expired: "Kedaluwarsa",
  inactive: "Nonaktif",
}

/** Username & email internal akun kupon (tidak dipakai untuk login dengan password). */
export const couponUsername = (code: string) => `kpn-${code.toLowerCase()}`
export const couponEmail = (code: string) => `kupon-${code.toLowerCase()}@kupon.smartcat.local`
