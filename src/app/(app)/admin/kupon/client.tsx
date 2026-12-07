"use client"

import { useState, useTransition } from "react"
import { AlertTriangle, Loader2, Power, PowerOff, Shuffle, Trash2, Type } from "lucide-react"
import { toast } from "sonner"
import { CUSTOM_CODE_MAX, CUSTOM_CODE_MIN, MAX_COUPONS_PER_BATCH } from "@/lib/auth/coupon"
import { cn } from "@/lib/utils"
import { FormField } from "@/components/forms/action-form"
import { NativeSelect } from "@/components/forms/native-select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { deleteUnusedCoupons, setCouponsActive } from "./actions"

/** Isian dialog "Buat kupon": kode acak buatan sistem, atau kode sendiri (custom). */
export function CouponCreateFields({ groups, defaultBatch }: { groups: { id: string; name: string }[]; defaultBatch?: string }) {
  const [mode, setMode] = useState<"acak" | "custom">("acak")
  const modes = [
    { key: "acak" as const, label: "Kode acak", hint: "Dibuat sistem, sulit ditebak", icon: Shuffle },
    { key: "custom" as const, label: "Kode sendiri", hint: "Tentukan kodenya", icon: Type },
  ]
  return (
    <>
      <input type="hidden" name="mode" value={mode} />
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Jenis kode">
        {modes.map(({ key, label, hint, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={mode === key}
            onClick={() => setMode(key)}
            className={cn("flex items-start gap-2 rounded-xl border p-3 text-left text-sm transition-colors", mode === key ? "border-primary bg-secondary" : "hover:bg-muted")}
          >
            <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>
              <span className="block font-medium">{label}</span>
              <span className="block text-xs text-muted-foreground">{hint}</span>
            </span>
          </button>
        ))}
      </div>
      <FormField name="batch" label="Nama batch" hint="Untuk pengelompokan & ekspor, mis. “Tryout Gelombang 1”.">
        <Input id="batch" name="batch" maxLength={60} required defaultValue={defaultBatch} />
      </FormField>
      {mode === "acak" ? (
        <FormField name="count" label="Jumlah kupon" hint={`1–${MAX_COUPONS_PER_BATCH} per pembuatan. Format XXXXX-XXXXX, tanpa 0/O/1/I/L.`}>
          <Input id="count" name="count" type="number" min={1} max={MAX_COUPONS_PER_BATCH} defaultValue={10} required />
        </FormField>
      ) : (
        <>
          <FormField
            name="codes"
            label="Kode kupon (satu per baris)"
            hint={`${CUSTOM_CODE_MIN}–${CUSTOM_CODE_MAX} karakter: huruf saja, angka saja, atau campuran; boleh - dan _. Huruf besar/kecil dianggap sama. Satu kode = satu peserta.`}
          >
            <Textarea id="codes" name="codes" rows={5} required spellCheck={false} placeholder={"TRYOUTCPNS\nANDI2026\n123456"} className="font-mono uppercase" />
          </FormField>
          <p className="flex items-start gap-2 rounded-xl bg-tint-orange p-3 text-xs text-tint-orange-fg">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            Kode kupon berfungsi sebagai kata sandi peserta. Kode buatan sendiri lebih mudah ditebak — gunakan kode yang tidak umum dan isi masa berlaku.
          </p>
        </>
      )}
      <FormField name="expiresAt" label="Berlaku sampai (WIB)" hint="Kosong = tanpa batas. Setelahnya kupon & akunnya tidak bisa masuk.">
        <Input id="expiresAt" name="expiresAt" type="datetime-local" />
      </FormField>
      <FormField name="groupId" label="Kelompok peserta (opsional)" hint="Pemakai kupon otomatis masuk kelompok ini dan mendapat ujian yang ditujukan ke kelompok tersebut.">
        <NativeSelect id="groupId" name="groupId" defaultValue="">
          <option value="">— Tanpa kelompok (hanya ujian terbuka untuk semua) —</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </NativeSelect>
      </FormField>
    </>
  )
}

/** Aksi untuk kupon yang dicentang (checkbox name="ids" di form `formId`). */
export function CouponBulkBar({ formId }: { formId: string }) {
  const [pending, start] = useTransition()
  const selected = () => {
    const form = document.getElementById(formId) as HTMLFormElement | null
    return form ? new FormData(form).getAll("ids").map(String) : []
  }
  const run = (fn: (ids: string[]) => Promise<{ ok: boolean; message?: string; error?: string }>, confirmText?: string) => {
    const ids = selected()
    if (ids.length === 0) return void toast.info("Centang kupon terlebih dahulu.")
    if (confirmText && !confirm(confirmText.replace("{n}", String(ids.length)))) return
    start(async () => {
      const r = await fn(ids)
      if (r.ok) toast.success(r.message)
      else toast.error(r.error)
    })
  }
  const toggleAll = (checked: boolean) => document.querySelectorAll<HTMLInputElement>(`input[name="ids"][form="${formId}"]`).forEach((el) => (el.checked = checked))

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="mr-2 flex items-center gap-2 text-sm">
        <input type="checkbox" className="size-4 accent-primary" onChange={(e) => toggleAll(e.target.checked)} /> Pilih semua di halaman ini
      </label>
      <Button variant="outline" size="sm" className="rounded-lg" disabled={pending} onClick={() => run((ids) => setCouponsActive(ids, true))}>
        <Power aria-hidden /> Aktifkan
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="rounded-lg"
        disabled={pending}
        onClick={() => run((ids) => setCouponsActive(ids, false), "Nonaktifkan {n} kupon? Peserta pemakai kupon tersebut tidak dapat masuk lagi.")}
      >
        <PowerOff aria-hidden /> Nonaktifkan
      </Button>
      <Button variant="ghost" size="sm" className="rounded-lg text-destructive" disabled={pending} onClick={() => run(deleteUnusedCoupons, "Hapus {n} kupon? Hanya kupon yang belum dipakai yang dihapus.")}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Trash2 aria-hidden />} Hapus yang belum dipakai
      </Button>
    </div>
  )
}
