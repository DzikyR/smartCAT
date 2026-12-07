/**
 * Kupon login — fungsi murni (format & pembuatan kode).
 *
 * Kode = kredensial peserta, jadi harus sulit ditebak: 10 karakter dari alfabet 31 huruf/angka
 * (tanpa 0/O/1/I/L yang mudah tertukar) ≈ 8×10¹⁴ kemungkinan, ditambah rate limit login.
 * Format tampilan "XXXXX-XXXXX"; masukan peserta boleh huruf kecil/spasi/tanpa tanda hubung.
 */
export const COUPON_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
export const COUPON_LENGTH = 10
export const MAX_COUPONS_PER_BATCH = 500

const PATTERN = new RegExp(`^[${COUPON_ALPHABET}]{${COUPON_LENGTH}}$`)

/**
 * Kode acak kriptografis "XXXXX-XXXXX" (Web Crypto — tersedia di Node 20+ & browser, jadi modul
 * ini aman diimpor komponen klien). Rejection sampling: byte ≥ 248 dibuang agar tiap huruf peluangnya sama.
 */
export function generateCouponCode() {
  const limit = 256 - (256 % COUPON_ALPHABET.length)
  let raw = ""
  while (raw.length < COUPON_LENGTH) {
    for (const b of crypto.getRandomValues(new Uint8Array(16))) {
      if (b < limit && raw.length < COUPON_LENGTH) raw += COUPON_ALPHABET[b % COUPON_ALPHABET.length]
    }
  }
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

// ---------------------------------------------------------------------------
// Kode custom (ditentukan admin): huruf saja, angka saja, atau campuran
// ---------------------------------------------------------------------------

export const CUSTOM_CODE_MIN = 4
export const CUSTOM_CODE_MAX = 40
const CUSTOM_PATTERN = new RegExp(`^[A-Z0-9_-]{${CUSTOM_CODE_MIN},${CUSTOM_CODE_MAX}}$`)

/** Bentuk simpan kode custom: huruf besar, tanpa spasi. */
export const normalizeCustomCode = (input: unknown) => String(input ?? "").trim().toUpperCase().replace(/\s+/g, "")

/** Pesan error kode custom, atau null bila sah. Tidak wajib kombinasi huruf & angka. */
export function customCodeError(code: string): string | null {
  if (code.length < CUSTOM_CODE_MIN || code.length > CUSTOM_CODE_MAX) return `${CUSTOM_CODE_MIN}–${CUSTOM_CODE_MAX} karakter`
  if (!CUSTOM_PATTERN.test(code)) return "hanya huruf, angka, tanda hubung (-), dan garis bawah (_)"
  if (/^[-_]|[-_]$/.test(code)) return "tidak boleh diawali/diakhiri - atau _"
  return null
}

/** Kode acak buatan sistem (format XXXXX-XXXXX) — selain itu dianggap kode custom. */
export const isGeneratedCode = (code: string) => /^[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(code) && [...code.replace("-", "")].every((c) => COUPON_ALPHABET.includes(c))

/**
 * Kandidat pencarian kupon dari masukan peserta: bentuk apa adanya (huruf besar, tanpa spasi)
 * — untuk kode custom — dan bentuk "XXXXX-XXXXX" bila masukan cocok dengan kode acak yang
 * diketik tanpa tanda hubung/dengan spasi. Kosong = format tidak mungkin sah.
 */
export function couponLookupCandidates(input: unknown): string[] {
  const raw = normalizeCustomCode(input)
  const out = new Set<string>()
  if (CUSTOM_PATTERN.test(raw)) out.add(raw)
  const generated = normalizeCouponCode(input)
  if (generated) out.add(generated)
  return [...out]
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
