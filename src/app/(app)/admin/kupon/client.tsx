"use client"

import { useTransition } from "react"
import { Loader2, Power, PowerOff, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { deleteUnusedCoupons, setCouponsActive } from "./actions"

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
