"use server"

import { redirect } from "next/navigation"
import { AuthError, CredentialsSignin } from "next-auth"
import { signIn, signOut } from "@/auth"
import { HOME, safeCallbackUrl } from "@/lib/auth/roles"
import { ACCOUNT_BLOCK_MESSAGE } from "@/lib/auth/approval"

export type LoginState = { error?: string; identifier?: string; code?: string; name?: string; needName?: boolean }

const ERROR_MESSAGES: Record<string, string> = {
  account_locked: "Akun dikunci sementara karena terlalu banyak percobaan gagal. Coba lagi dalam 15 menit.",
  rate_limited: "Terlalu banyak percobaan login dari jaringan Anda. Coba lagi nanti.",
  pending: ACCOUNT_BLOCK_MESSAGE.pending,
  expired: ACCOUNT_BLOCK_MESSAGE.expired,
  coupon_disabled: "Login dengan kode kupon sedang dinonaktifkan.",
  coupon_invalid: "Kode kupon tidak valid atau sudah dinonaktifkan.",
  coupon_expired: "Masa berlaku kupon sudah berakhir.",
  coupon_name: "Pemakaian pertama: isi nama lengkap Anda (2–100 huruf).",
  coupon_inactive_account: "Akun untuk kupon ini dinonaktifkan. Hubungi admin.",
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const identifier = String(formData.get("identifier") ?? "")
  const callback = safeCallbackUrl(formData.get("callbackUrl"), HOME)
  try {
    await signIn("credentials", { identifier, password: String(formData.get("password") ?? ""), redirect: false })
  } catch (error) {
    if (error instanceof CredentialsSignin) return { identifier, error: ERROR_MESSAGES[error.code] ?? "Email/NIM atau password salah." }
    if (error instanceof AuthError) return { identifier, error: "Login gagal. Silakan coba lagi." }
    throw error
  }
  redirect(callback)
}

/** Mode 2: masuk dengan kode kupon. Pemakaian pertama wajib menyertakan nama lengkap. */
export async function couponLoginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const code = String(formData.get("code") ?? "").slice(0, 60)
  const name = String(formData.get("name") ?? "").slice(0, 120)
  try {
    await signIn("coupon", { code, name, redirect: false })
  } catch (error) {
    if (error instanceof CredentialsSignin) return { code, name, needName: error.code === "coupon_name", error: ERROR_MESSAGES[error.code] ?? "Kode kupon tidak valid." }
    if (error instanceof AuthError) return { code, name, error: "Login gagal. Silakan coba lagi." }
    throw error
  }
  redirect(HOME)
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" })
}
