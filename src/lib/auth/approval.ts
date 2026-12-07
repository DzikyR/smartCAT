/**
 * Status akses akun — fungsi murni, dipakai di login (password, Google, kupon) dan di DAL
 * pada setiap permintaan, sehingga akun yang belum diverifikasi/kedaluwarsa tidak bisa masuk
 * maupun memakai sesi lama.
 *
 *  - "pending" : peserta belum diverifikasi admin (Mode 1) dan verifikasi sedang diwajibkan.
 *  - "expired" : batas akses akun (mis. masa berlaku kupon, Mode 2) sudah lewat.
 * Staf (Super Admin/Admin/Pengajar) tidak pernah tertahan verifikasi.
 */
export type AccountBlock = "pending" | "expired"

export function accountBlock(
  user: { role: string; approvedAt: Date | null; accessUntil: Date | null },
  requireApproval: boolean,
  now = new Date()
): AccountBlock | null {
  if (user.accessUntil && user.accessUntil <= now) return "expired"
  if (requireApproval && user.role === "PESERTA" && !user.approvedAt) return "pending"
  return null
}

export const ACCOUNT_BLOCK_MESSAGE: Record<AccountBlock, string> = {
  pending: "Akun Anda menunggu verifikasi admin. Silakan coba lagi setelah disetujui.",
  expired: "Masa akses akun/kupon Anda sudah berakhir. Hubungi admin.",
}
