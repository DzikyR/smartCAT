"use client"

import { useActionState, useEffect, useState } from "react"
import { AlertCircle, KeyRound, Loader2, Ticket } from "lucide-react"
import { couponLoginAction, type LoginState } from "@/lib/auth/actions"
import { couponCodeFromHash } from "@/lib/auth/coupon"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Mode = "akun" | "kupon"

/**
 * Dua mode masuk: (1) akun terdaftar / Google yang sudah diverifikasi admin,
 * (2) kode kupon dari admin. `account` = form akun + tombol Google (dirender server).
 */
export function LoginModes({ account, couponEnabled, initialMode = "akun" }: { account: React.ReactNode; couponEnabled: boolean; initialMode?: Mode }) {
  const [mode, setMode] = useState<Mode>(couponEnabled ? initialMode : "akun")
  const [shared, setShared] = useState<string | null>(null)
  // Tautan bagikan kupon (/login?mode=kupon#kode=...): isi kode, lalu hapus kode dari bilah alamat.
  useEffect(() => {
    if (!couponEnabled) return
    const code = couponCodeFromHash(window.location.hash)
    if (!code) return
    /* eslint-disable react-hooks/set-state-in-effect -- fragmen URL hanya terbaca di klien setelah hidrasi */
    setShared(code)
    setMode("kupon")
    /* eslint-enable react-hooks/set-state-in-effect */
    history.replaceState(null, "", window.location.pathname + window.location.search)
  }, [couponEnabled])
  if (!couponEnabled) return <>{account}</>
  const tabs: { key: Mode; label: string; icon: typeof KeyRound }[] = [
    { key: "akun", label: "Akun", icon: KeyRound },
    { key: "kupon", label: "Kode Kupon", icon: Ticket },
  ]
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1" role="tablist" aria-label="Cara masuk">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`tab-${key}`}
            aria-selected={mode === key}
            aria-controls={`panel-${key}`}
            onClick={() => setMode(key)}
            className={cn("flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors", mode === key ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            <Icon className="size-4" aria-hidden /> {label}
          </button>
        ))}
      </div>
      <div id="panel-akun" role="tabpanel" aria-labelledby="tab-akun" hidden={mode !== "akun"}>
        {account}
      </div>
      <div id="panel-kupon" role="tabpanel" aria-labelledby="tab-kupon" hidden={mode !== "kupon"}>
        <CouponForm key={shared ?? ""} sharedCode={shared} />
      </div>
    </div>
  )
}

function CouponForm({ sharedCode }: { sharedCode: string | null }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(couponLoginAction, {})
  return (
    <form action={action} className="flex flex-col gap-4">
      {state.error && (
        <Alert variant="destructive" aria-live="polite">
          <AlertCircle aria-hidden />
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">Kode kupon</Label>
        <Input
          id="code"
          name="code"
          defaultValue={state.code ?? sharedCode ?? undefined}
          placeholder="mis. XXXXX-XXXXX"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={50}
          required
          className="h-11 rounded-xl font-mono tracking-widest uppercase"
        />
        {sharedCode && !state.code && <p className="text-xs text-muted-foreground">Kode terisi dari tautan undangan.</p>}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="coupon-name">
          Nama lengkap <span className="font-normal text-muted-foreground">(wajib saat pertama kali)</span>
        </Label>
        <Input id="coupon-name" name="name" defaultValue={state.name} autoFocus={!!sharedCode && !state.code} autoComplete="name" maxLength={100} required={state.needName} aria-invalid={state.needName || undefined} className="h-11 rounded-xl" />
      </div>
      <p className="text-xs text-muted-foreground">Kode kupon diberikan oleh penyelenggara. Simpan kode Anda — kode yang sama dipakai untuk masuk kembali dan melihat hasil.</p>
      <Button type="submit" disabled={pending} className="h-11 rounded-xl text-base">
        {pending && <Loader2 className="animate-spin" aria-hidden />}
        Masuk dengan kupon
      </Button>
    </form>
  )
}
