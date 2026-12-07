import type { Metadata } from "next"
import type { Prisma } from "@/generated/prisma/client"
import { Download, Plus, Ticket } from "lucide-react"
import { db } from "@/lib/db"
import { requireRole } from "@/lib/auth/dal"
import { ADMINS } from "@/lib/auth/roles"
import { formatDateTime } from "@/lib/format"
import { getAuthSettings } from "@/lib/site/config"
import { couponState, COUPON_STATE_LABEL, MAX_COUPONS_PER_BATCH, type CouponState } from "@/lib/auth/coupon"
import { cn } from "@/lib/utils"
import { EmptyState, PageHeader, Pagination, parsePage, SearchForm, str, UrlTabs } from "@/components/shell/page-parts"
import { FormDialog } from "@/components/forms/form-dialog"
import { FormField } from "@/components/forms/action-form"
import { NativeSelect } from "@/components/forms/native-select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { generateCoupons } from "./actions"
import { CouponBulkBar } from "./client"

export const metadata: Metadata = { title: "Kupon Login" }

const PAGE_SIZE = 50
const SELECT_FORM = "coupon-select"
const STATE_TINT: Record<CouponState, string> = {
  unused: "bg-tint-sky text-tint-sky-fg",
  used: "bg-tint-green text-tint-green-fg",
  expired: "bg-tint-orange text-tint-orange-fg",
  inactive: "bg-muted text-muted-foreground",
}
const STATUS_TABS: { key: string; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "unused", label: "Belum dipakai" },
  { key: "used", label: "Dipakai" },
  { key: "expired", label: "Kedaluwarsa" },
  { key: "inactive", label: "Nonaktif" },
]

function statusWhere(status: string, now: Date): Prisma.LoginCouponWhereInput {
  const live: Prisma.LoginCouponWhereInput = { isActive: true, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] }
  if (status === "unused") return { ...live, userId: null }
  if (status === "used") return { ...live, userId: { not: null } }
  if (status === "expired") return { isActive: true, expiresAt: { lte: now } }
  if (status === "inactive") return { isActive: false }
  return {}
}

export default async function CouponsPage({ searchParams }: PageProps<"/admin/kupon">) {
  await requireRole(...ADMINS)
  const sp = await searchParams
  const now = new Date()
  const status = STATUS_TABS.find((t) => t.key === str(sp.status))?.key ?? "semua"
  const batch = str(sp.batch)
  const q = str(sp.q)?.toUpperCase()
  const page = parsePage(sp.page)
  const where: Prisma.LoginCouponWhereInput = {
    AND: [
      statusWhere(status, now),
      batch ? { batch } : {},
      q ? { OR: [{ code: { contains: q } }, { user: { name: { contains: q, mode: "insensitive" } } }] } : {},
    ],
  }
  const [total, coupons, batches, groups, settings] = await Promise.all([
    db.loginCoupon.count({ where }),
    db.loginCoupon.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { code: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: { id: true, code: true, batch: true, isActive: true, expiresAt: true, userId: true, redeemedAt: true, group: { select: { name: true } }, user: { select: { name: true, lastLoginAt: true } } },
    }),
    db.loginCoupon.groupBy({ by: ["batch"], _count: true, orderBy: { batch: "asc" } }),
    db.group.findMany({ where: { archivedAt: null }, orderBy: { name: "asc" }, select: { id: true, name: true } }),
    getAuthSettings(),
  ])
  const params = { status, batch, q }
  const qs = (o: Record<string, string | undefined>) => {
    const u = new URLSearchParams(Object.entries({ ...params, ...o }).filter((e): e is [string, string] => !!e[1] && e[1] !== "semua"))
    return u.size ? `?${u}` : ""
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Kupon Login"
        description="Login Mode 2: peserta masuk dengan kode kupon. Satu kupon = satu peserta; pemakaian pertama membuat akun, pemakaian berikutnya masuk ke akun yang sama."
        actions={
          <>
            <a href={`/admin/kupon/ekspor${batch ? `?batch=${encodeURIComponent(batch)}` : ""}`} download className="inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-medium hover:bg-muted">
              <Download className="size-4" aria-hidden /> Ekspor Excel{batch ? " (batch ini)" : ""}
            </a>
            <FormDialog
              title="Buat Kupon"
              description="Kode acak 10 karakter (format XXXXX-XXXXX), tanpa huruf/angka yang mudah tertukar."
              action={generateCoupons}
              submitLabel="Buat kupon"
              trigger={
                <Button className="rounded-xl">
                  <Plus aria-hidden /> Buat kupon
                </Button>
              }
            >
              <FormField name="batch" label="Nama batch" hint="Untuk pengelompokan & ekspor, mis. “Tryout Gelombang 1”.">
                <Input id="batch" name="batch" maxLength={60} required defaultValue={batch} />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField name="count" label="Jumlah kupon" hint={`1–${MAX_COUPONS_PER_BATCH} per pembuatan.`}>
                  <Input id="count" name="count" type="number" min={1} max={MAX_COUPONS_PER_BATCH} defaultValue={10} required />
                </FormField>
                <FormField name="expiresAt" label="Berlaku sampai (WIB)" hint="Kosong = tanpa batas. Setelahnya kupon & akunnya tidak bisa masuk.">
                  <Input id="expiresAt" name="expiresAt" type="datetime-local" />
                </FormField>
              </div>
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
            </FormDialog>
          </>
        }
      />

      {!settings.couponLogin && (
        <p className="rounded-2xl bg-tint-orange p-4 text-sm text-tint-orange-fg">
          Login dengan kode kupon sedang <strong>dinonaktifkan</strong>. Super Admin dapat membukanya di Kontrol Fitur → Akses publik.
        </p>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <UrlTabs label="Filter status" active={status} tabs={STATUS_TABS.map((t) => ({ key: t.key, href: `/admin/kupon${qs({ status: t.key, page: undefined })}`, label: t.label }))} />
        <SearchForm basePath="/admin/kupon" params={params} placeholder="Cari kode atau nama pemakai…" className="lg:w-80">
          <input type="hidden" name="status" value={status} />
          <NativeSelect name="batch" defaultValue={batch ?? ""} aria-label="Batch" className="sm:w-52">
            <option value="">Semua batch</option>
            {batches.map((b) => (
              <option key={b.batch} value={b.batch}>
                {b.batch} ({b._count})
              </option>
            ))}
          </NativeSelect>
        </SearchForm>
      </div>

      {coupons.length === 0 ? (
        <EmptyState title={batches.length === 0 ? "Belum ada kupon" : "Tidak ada kupon yang cocok"} description="Tekan “Buat kupon”, lalu ekspor ke Excel untuk dibagikan ke peserta." />
      ) : (
        <>
          <form id={SELECT_FORM} />
          <CouponBulkBar formId={SELECT_FORM} />
          <Card className="py-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-3xl text-sm">
                <thead className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
                  <tr>
                    <th className="w-10 py-3 pl-5">
                      <span className="sr-only">Pilih</span>
                    </th>
                    <th className="px-3 py-3 font-medium">Kode</th>
                    <th className="px-3 py-3 font-medium">Batch</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Pemakai</th>
                    <th className="px-3 py-3 font-medium">Kelompok</th>
                    <th className="px-5 py-3 font-medium">Berlaku sampai</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {coupons.map((c) => {
                    const state = couponState(c, now)
                    return (
                      <tr key={c.id} className={cn(state === "inactive" && "opacity-60")}>
                        <td className="py-3 pl-5">
                          <input type="checkbox" name="ids" value={c.id} form={SELECT_FORM} aria-label={`Pilih ${c.code}`} className="size-4 accent-primary" />
                        </td>
                        <td className="px-3 py-3">
                          <span className="flex items-center gap-1.5 font-mono font-semibold tracking-wider">
                            <Ticket className="size-3.5 text-muted-foreground" aria-hidden />
                            {c.code}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-xs">{c.batch}</td>
                        <td className="px-3 py-3">
                          <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", STATE_TINT[state])}>{COUPON_STATE_LABEL[state]}</span>
                        </td>
                        <td className="px-3 py-3 text-xs">
                          {c.user ? (
                            <>
                              <span className="block font-medium text-foreground">{c.user.name}</span>
                              <span className="text-muted-foreground">{c.redeemedAt ? `sejak ${formatDateTime(c.redeemedAt)}` : ""}</span>
                            </>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-xs">{c.group?.name ? <Badge variant="outline">{c.group.name}</Badge> : <span className="text-muted-foreground">—</span>}</td>
                        <td className="px-5 py-3 text-xs text-muted-foreground">{c.expiresAt ? formatDateTime(c.expiresAt) : "Tanpa batas"}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
      <Pagination basePath="/admin/kupon" params={params} page={page} pageCount={Math.ceil(total / PAGE_SIZE)} total={total} />
    </div>
  )
}
