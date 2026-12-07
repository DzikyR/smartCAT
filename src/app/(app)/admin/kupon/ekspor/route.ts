import ExcelJS from "exceljs"
import { getCurrentUser, isAdmin } from "@/lib/auth/dal"
import { db } from "@/lib/db"
import { formatDateTime } from "@/lib/format"
import { couponState, COUPON_STATE_LABEL } from "@/lib/auth/coupon"
import { appOrigin } from "@/lib/auth/account"

/** Ekspor kupon (opsional per batch) ke Excel untuk dibagikan ke peserta. */
export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user || !isAdmin(user)) return new Response("Tidak diizinkan", { status: 403 })
  const batch = new URL(request.url).searchParams.get("batch")?.slice(0, 60) || null
  const coupons = await db.loginCoupon.findMany({
    where: batch ? { batch } : {},
    orderBy: [{ batch: "asc" }, { createdAt: "asc" }],
    take: 10_000,
    select: { code: true, batch: true, isActive: true, expiresAt: true, userId: true, redeemedAt: true, group: { select: { name: true } }, user: { select: { name: true } } },
  })
  const wb = new ExcelJS.Workbook()
  wb.creator = "SmartCAT"
  const ws = wb.addWorksheet("Kupon", { views: [{ state: "frozen", ySplit: 1 }] })
  ws.columns = [
    { header: "Kode kupon", width: 16 },
    { header: "Batch", width: 24 },
    { header: "Kelompok", width: 18 },
    { header: "Berlaku sampai", width: 20 },
    { header: "Status", width: 14 },
    { header: "Dipakai oleh", width: 26 },
    { header: "Dipakai pada", width: 20 },
    { header: "Cara masuk", width: 46 },
  ]
  const header = ws.getRow(1)
  header.font = { bold: true, color: { argb: "FFFFFFFF" } }
  header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1D4ED8" } }
  const loginUrl = `${appOrigin()}/login?mode=kupon`
  for (const c of coupons) {
    ws.addRow([
      c.code,
      c.batch,
      c.group?.name ?? "",
      c.expiresAt ? formatDateTime(c.expiresAt) : "Tanpa batas",
      COUPON_STATE_LABEL[couponState(c)],
      c.user?.name ?? "",
      c.redeemedAt ? formatDateTime(c.redeemedAt) : "",
      `${loginUrl} → tab "Kode Kupon"`,
    ])
  }
  ws.getColumn(1).font = { name: "Consolas", bold: true }
  const buffer = Buffer.from(await wb.xlsx.writeBuffer())
  const name = `kupon-${(batch ?? "semua").replace(/[^\w-]+/g, "_").slice(0, 50)}.xlsx`
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store",
    },
  })
}
