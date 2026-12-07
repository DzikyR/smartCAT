import "server-only"
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto"

/**
 * Enkripsi rahasia aplikasi (mis. API key AI) sebelum disimpan di database — AES-256-GCM.
 * Kunci diturunkan dari AUTH_SECRET: salinan database saja tidak cukup untuk membaca rahasia.
 * Bila AUTH_SECRET diganti, rahasia lama tidak dapat dibuka (decrypt → null) dan harus diisi ulang.
 *
 * Format: "v1.<iv>.<tag>.<ciphertext>" (base64url).
 */

function key() {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error("AUTH_SECRET belum diatur — rahasia tidak dapat dienkripsi.")
  return createHash("sha256").update(`smartcat:secrets:v1:${secret}`).digest()
}

export function encryptSecret(plain: string): string {
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", key(), iv)
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()])
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), data.toString("base64url")].join(".")
}

export function decryptSecret(sealed: unknown): string | null {
  if (typeof sealed !== "string") return null
  const [version, iv, tag, data] = sealed.split(".")
  if (version !== "v1" || !iv || !tag || !data) return null
  try {
    const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64url"))
    decipher.setAuthTag(Buffer.from(tag, "base64url"))
    return Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8")
  } catch {
    return null // AUTH_SECRET berubah atau data rusak
  }
}

/** Tampilan tersamar untuk UI, mis. "sk-ant-…a1B2". Rahasia utuh tidak pernah dikirim ke browser. */
export function maskSecret(plain: string | null | undefined) {
  if (!plain) return null
  const prefix = plain.startsWith("sk-ant-") ? "sk-ant-" : plain.slice(0, 4)
  return `${prefix}…${plain.slice(-4)}`
}
