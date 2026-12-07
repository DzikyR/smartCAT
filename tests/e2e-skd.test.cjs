// Uji ujung-ke-ujung SKD CPNS 2026 lewat HTTP (Server Action dipanggil seperti browser).
// Prasyarat: npm run build && npm run db:seed && npm run seed:cpns2026 && npm start -- -p 3123
// Percobaan uji pada "Tryout SKD CPNS 2026 - Paket 1" dihapus di akhir.
const ROOT = require("node:path").resolve(__dirname, "..")
const fs = require("node:fs")
require(`${ROOT}/node_modules/dotenv`).config({ path: `${ROOT}/.env`, quiet: true })
const { encodeReply } = require(`${ROOT}/node_modules/next/dist/compiled/react-server-dom-webpack/client.node.js`)
const { Client } = require(`${ROOT}/node_modules/pg`)
const manifest = require(`${ROOT}/.next/server/server-reference-manifest.json`).node
const BASE = process.env.TEST_BASE ?? "http://localhost:3123"

const pw = Object.fromEntries(
  fs.readFileSync(`${ROOT}/.akun-demo.txt`, "utf8").split("\n").slice(2).filter(Boolean).map((l) => l.trim().split(/\s+/).slice(1))
)
let pass = 0, fail = 0
const check = (n, ok, x = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${n}${x && !ok ? "  — " + String(x).slice(0, 400) : ""}`) }
class Jar { c = new Map(); add(r) { for (const s of r.headers.getSetCookie()) { const [kv] = s.split(";"); const i = kv.indexOf("="); this.c.set(kv.slice(0, i), kv.slice(i + 1)) } } get header() { return [...this.c].map(([k, v]) => `${k}=${v}`).join("; ") } }
async function login(identifier, password = pw[identifier]) {
  const jar = new Jar(); const r1 = await fetch(`${BASE}/api/auth/csrf`); jar.add(r1); const { csrfToken } = await r1.json()
  jar.add(await fetch(`${BASE}/api/auth/callback/credentials`, { method: "POST", redirect: "manual", headers: { cookie: jar.header, "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ csrfToken, identifier, password }) }))
  return jar
}
const id = (n, f) => { const e = Object.entries(manifest).find(([, v]) => v.exportedName === n && v.filename.includes(f)); if (!e) throw new Error(`action ${n} ${f}?`); return e[0] }
const form = (o) => { const fd = new FormData(); for (const [k, v] of Object.entries(o)) fd.append(k, String(v)); return fd }
const PREV = { ok: false, error: "" }
async function act(jar, page, file, name, args) {
  const body = await encodeReply(args)
  const res = await fetch(BASE + page, { method: "POST", redirect: "manual", headers: { cookie: jar.header, origin: BASE, "next-action": id(name, file), ...(typeof body === "string" ? { "content-type": "text/plain;charset=UTF-8" } : {}) }, body })
  jar.add(res)
  let result; for (const l of (await res.text()).split("\n")) { const m = l.match(/^[0-9a-f]+:(.*)$/); if (m) try { const v = JSON.parse(m[1]); if (v && typeof v === "object" && (typeof v.ok === "boolean" || typeof v.error === "string" || "needName" in v)) result = v } catch {} }
  return result
}
// React menyisipkan <!-- --> di antara potongan teks; dibuang agar pencocokan teks stabil.
const html = async (jar, path) => (await (await fetch(BASE + path, { headers: { cookie: jar.header }, redirect: "manual" })).text()).replaceAll("<!-- -->", "")
const P = "(app)/ujian/actions"

;(async () => {
  const pg = new Client({ connectionString: process.env.DATABASE_URL }); await pg.connect()
  const one = async (q, p = []) => (await pg.query(q, p)).rows[0]
  const all = async (q, p = []) => (await pg.query(q, p)).rows
  const exam = await one(`select id from exams where title='Tryout SKD CPNS 2026 - Paket 1'`)
  if (!exam) throw new Error("Jalankan npm run seed:cpns2026 terlebih dahulu.")
  const me = await one(`select id from users where username='2401001'`)
  await pg.query(`delete from attempts where "examId"=$1 and "userId"=$2`, [exam.id, me.id])

  const p1 = await login("2401001"), p2 = await login("2401002")
  try {
    let r = await act(p1, `/ujian/${exam.id}`, P, "startExam", [exam.id, PREV, form({})])
    check("Peserta memulai Tryout SKD", r?.ok === true, JSON.stringify(r))
    const attempt = await one(`select id, layout from attempts where "examId"=$1 and "userId"=$2 and status='IN_PROGRESS'`, [exam.id, me.id])
    const qs = await all(`select id, subtes, type, "answerKey", pembahasan from exam_questions where "examId"=$1`, [exam.id])
    const byId = new Map(qs.map((q) => [q.id, q]))
    const order = attempt.layout.questions.map((x) => byId.get(x).subtes)
    const blocks = order.join(",").replace(/(TWK,)+/, "TWK|").replace(/(TIU,)+/, "TIU|").replace(/(TKP,?)+/, "TKP")
    check("Urutan soal peserta: blok TWK(30) → TIU(35) → TKP(45)", blocks === "TWK|TIU|TKP" && order.slice(0, 30).every((s) => s === "TWK") && order.slice(30, 65).every((s) => s === "TIU") && order.slice(65).every((s) => s === "TKP"), blocks)

    const page = await html(p1, `/ujian/${exam.id}`)
    check("Lembar ujian tampil (110 soal, label subtes)", page.includes("dari 110") && page.includes("TWK"))
    const leakedExplanation = qs.some((q) => q.pembahasan && page.includes(q.pembahasan.slice(0, 60).replace(/"/g, "&quot;")))
    check("Kunci, bobot TKP & pembahasan tidak terkirim ke peserta", !/answerKey|scores|optionId/.test(page) && !leakedExplanation)

    // TWK semua benar (150), TIU 16 benar (80, tepat ambang), TKP pilih bobot 4 semua (180).
    const answers = {}
    let tiu = 0
    for (const q of qs) {
      if (q.subtes === "TWK") answers[q.id] = q.answerKey.optionId
      else if (q.subtes === "TIU") answers[q.id] = tiu++ < 16 ? q.answerKey.optionId : ["a", "b", "c", "d", "e"].find((o) => o !== q.answerKey.optionId)
      else answers[q.id] = Object.entries(q.answerKey.scores).find(([, v]) => v === 4)[0]
    }
    r = await act(p1, `/ujian/${exam.id}`, P, "saveProgress", [attempt.id, answers, [], 0])
    check("Simpan otomatis 110 jawaban", r?.ok === true, JSON.stringify(r))
    r = await act(p1, `/ujian/${exam.id}`, P, "submitExam", [attempt.id, answers, []])
    check("Kumpulkan ujian", r?.ok === true, JSON.stringify(r))
    const done = await one(`select status, score, "skdResult" from attempts where id=$1`, [attempt.id])
    const s = done.skdResult
    check("skdResult: TWK 150 · TIU 80 · TKP 180 · total 410/550", s && s.TWK === 150 && s.TIU === 80 && s.TKP === 180 && s.total === 410 && s.max === 550, JSON.stringify(s))
    check("Status LULUS (TIU tepat di ambang 80) & score 0–100 = 74,55", s?.passed === true && done.status === "GRADED" && done.score === 74.55, JSON.stringify(done))

    const hasil = await html(p1, `/hasil/${attempt.id}`)
    check("Halaman hasil: LULUS, skor subtes, ambang batas", hasil.includes("LULUS") && hasil.includes("Ambang batas ≥ 166") && hasil.includes("410"))
    check("Halaman pembahasan: kunci, bobot TKP, pembahasan & SVG figural", hasil.includes("Pembahasan") && hasil.includes("Kunci") && /5 poin/.test(hasil) && hasil.includes("<svg"))
    check("SVG di halaman pembahasan tanpa skrip/handler", !/<svg[^>]*\son\w+=|<script[^>]*>[^<]*alert/i.test(hasil))
    const other = await fetch(`${BASE}/hasil/${attempt.id}`, { headers: { cookie: p2.header } })
    const otherText = await other.text()
    check("Peserta lain tidak dapat membuka hasil orang lain", other.status === 404 || /NEXT_HTTP_ERROR_FALLBACK;404|tidak ditemukan/i.test(otherText) && !otherText.includes("Total skor SKD"))

    // Gagal NAB: TKP pilih bobot 1 semua (45 < 166).
    r = await act(p1, `/ujian/${exam.id}`, P, "startExam", [exam.id, PREV, form({})])
    const a2 = await one(`select id from attempts where "examId"=$1 and "userId"=$2 and status='IN_PROGRESS'`, [exam.id, me.id])
    const low = { ...answers }
    for (const q of qs) if (q.subtes === "TKP") low[q.id] = Object.entries(q.answerKey.scores).find(([, v]) => v === 1)[0]
    await act(p1, `/ujian/${exam.id}`, P, "submitExam", [a2.id, low, []])
    const d2 = await one(`select "skdResult" from attempts where id=$1`, [a2.id])
    check("Percobaan ke-2: TKP 45 (< 166) → TIDAK LULUS walau TWK/TIU lolos", d2.skdResult?.TKP === 45 && d2.skdResult.passTWK && !d2.skdResult.passTKP && !d2.skdResult.passed, JSON.stringify(d2.skdResult))
    check("Halaman hasil ke-2 menampilkan TIDAK LULUS & subtes yang gagal", (await html(p1, `/hasil/${a2.id}`)).includes("TIDAK LULUS"))

    // ---------- AI Generator (tanpa API key di lingkungan uji) ----------
    const admin = await login("admin")
    const aiPage = await html(admin, "/bank-soal/ai")
    check("Halaman AI Generator tampil untuk Admin", aiPage.includes("AI Question Generator"))
    const blockedPage = await fetch(`${BASE}/bank-soal/ai`, { headers: { cookie: p1.header }, redirect: "manual" })
    check("Peserta tidak dapat membuka AI Generator", blockedPage.status >= 300 && blockedPage.status < 400 || /NEXT_REDIRECT/.test(await blockedPage.text()))
    if (!process.env.ANTHROPIC_API_KEY && !process.env.GEMINI_API_KEY) {
      r = await act(admin, "/bank-soal/ai", "bank-soal/ai/actions", "generateAiQuestions", [PREV, form({ mode: "generate", subtes: "TKP", materi: "adaptasi-tik", count: 3, difficulty: "campuran" })])
      check("AI tanpa API key → pesan konfigurasi yang jelas", r?.ok === false && /belum dikonfigurasi/.test(r.error), JSON.stringify(r))
    }
    r = await act(admin, "/bank-soal/ai", "bank-soal/ai/actions", "generateAiQuestions", [PREV, form({ mode: "generate", subtes: "TKP", materi: "tidak-ada", count: 3 })])
    check("AI: materi di luar kisi-kisi → ditolak validasi", r?.ok === false && !!r.fieldErrors?.materi, JSON.stringify(r))
    r = await act(admin, "/bank-soal/ai", "bank-soal/ai/actions", "generateAiQuestions", [PREV, form({ mode: "generate", subtes: "TKP", materi: "adaptasi-tik", count: 99 })])
    check("AI: jumlah > 20 → ditolak validasi", r?.ok === false && !!r.fieldErrors?.count, JSON.stringify(r))

    // ---------- Regulasi SKD (Super Admin & Admin) ----------
    const RG = "admin/regulasi/actions"
    const rina = await login("dosen.rina")
    const regPage = await fetch(`${BASE}/admin/regulasi`, { headers: { cookie: rina.header }, redirect: "manual" })
    check("Pengajar tidak dapat membuka Regulasi SKD", (regPage.status >= 300 && regPage.status < 400) || /NEXT_REDIRECT/.test(await regPage.text()))
    check("Admin membuka Regulasi SKD", (await html(admin, "/admin/regulasi")).includes("Formasi Umum"))
    const base = { dasarHukum: "KepmenPANRB No. 674 Tahun 2026", durationMinutes: 100, composition: { TWK: 30, TIU: 35, TKP: 45 } }
    const umum = { key: "umum", name: "Formasi Umum", passing: { TWK: 65, TIU: 80, TKP: 166 }, minTotal: null }
    const cum = { key: "cumlaude", name: "Formasi Cumlaude", passing: { TWK: 65, TIU: 85, TKP: 166 }, minTotal: null }
    r = await act(rina, "/admin/regulasi", RG, "saveRegulation", [{ ...base, formasi: [umum, cum] }])
    check("Pengajar memanggil saveRegulation → ditolak", r?.ok !== true)
    r = await act(admin, "/admin/regulasi", RG, "saveRegulation", [{ ...base, formasi: [{ ...umum, passing: { TWK: 999, TIU: 80, TKP: 166 } }] }])
    check("Regulasi tidak sah (ambang TWK 999) → ditolak server", r?.ok === false && /TWK/.test(r.error), JSON.stringify(r))
    const auditBefore = Number((await one(`select count(*) n from audit_logs where action='SKD_REGULATION_UPDATED'`)).n)
    r = await act(admin, "/admin/regulasi", RG, "saveRegulation", [{ ...base, formasi: [umum, cum] }])
    check("Admin menyimpan regulasi dengan Formasi Cumlaude", r?.ok === true, JSON.stringify(r))
    check("Perubahan regulasi tercatat di log audit", Number((await one(`select count(*) n from audit_logs where action='SKD_REGULATION_UPDATED'`)).n) === auditBefore + 1)

    await pg.query(`update exams set "skdFormasi"='cumlaude' where id=$1`, [exam.id])
    r = await act(p1, `/ujian/${exam.id}`, P, "startExam", [exam.id, PREV, form({})])
    const a3 = await one(`select id from attempts where "examId"=$1 and "userId"=$2 and status='IN_PROGRESS'`, [exam.id, me.id])
    await act(p1, `/ujian/${exam.id}`, P, "submitExam", [a3?.id, answers, []])
    const d3 = (await one(`select "skdResult" from attempts where id=$1`, [a3?.id]))?.skdResult
    check("Ujian berformasi Cumlaude: TIU 80 < 85 → TIDAK LULUS, snapshot formasi & ambang", d3?.formasi === "Formasi Cumlaude" && d3.threshold?.TIU === 85 && d3.passTIU === false && d3.passed === false, JSON.stringify(d3))
    const hasil3 = await html(p1, `/hasil/${a3?.id}`)
    check("Halaman hasil menampilkan formasi & ambang snapshot (TIU ≥ 85)", hasil3.includes("Formasi Cumlaude") && hasil3.includes("Ambang batas ≥ 85"))
    r = await act(admin, "/admin/regulasi", RG, "saveRegulation", [{ ...base, formasi: [umum] }])
    check("Formasi yang masih dipakai ujian tidak dapat dihapus", r?.ok === false && /dipakai ujian/.test(r.error), JSON.stringify(r))
    await pg.query(`update exams set "skdFormasi"=null where id=$1`, [exam.id])
    r = await act(admin, "/admin/regulasi", RG, "resetRegulation", [])
    check("Kembalikan regulasi bawaan", r?.ok === true && !(await one(`select 1 from site_settings where key='skd.regulation'`)), JSON.stringify(r))
    check("Hasil lama tetap memakai snapshot Cumlaude setelah regulasi di-reset", (await html(p1, `/hasil/${a3?.id}`)).includes("Ambang batas ≥ 85"))

    // ---------- Pengaturan AI (khusus Super Admin) ----------
    const AI = "admin/ai/actions"
    const sa = await login("superadmin")
    const aiAdmin = await fetch(`${BASE}/admin/ai`, { headers: { cookie: admin.header }, redirect: "manual" })
    check("Admin (bukan Super Admin) tidak dapat membuka Pengaturan AI", (aiAdmin.status >= 300 && aiAdmin.status < 400) || /NEXT_REDIRECT/.test(await aiAdmin.text()))
    const FAKE = "sk-ant-api03-E2Etestkey0000000000000000000000000000000000wxyz"
    r = await act(admin, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "auto", anthropicKey: FAKE })])
    check("Admin memanggil saveAiSettings → ditolak", r?.ok !== true)
    // Validasi format dinamis: hanya menolak yang pasti salah salin (spasi, terlalu pendek, karakter tak terlihat).
    r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "auto", anthropicKey: "kunci salah salin" })])
    check("Format API key: berisi spasi → ditolak", r?.ok === false && !!r.fieldErrors?.anthropicKey, JSON.stringify(r))
    r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "auto", geminiKey: "pendek" })])
    check("Format API key: terlalu pendek → ditolak", r?.ok === false && !!r.fieldErrors?.geminiKey, JSON.stringify(r))
    r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "auto", geminiKey: "AQ.E2E​fake00000000000000000000" })])
    check("Format API key: karakter tak terlihat (zero-width) → ditolak", r?.ok === false && !!r.fieldErrors?.geminiKey, JSON.stringify(r))

    // Simpan kunci palsu: server dengan verifikasi (bawaan) menolaknya lewat penyedia; server uji dengan
    // AI_SKIP_KEY_CHECK=1 menyimpannya agar enkripsi/penyamaran dapat diuji tanpa kunci asli.
    r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "auto", anthropicKey: FAKE })])
    const verifyMode = r?.ok !== true
    if (verifyMode) {
      console.log("  (mode verifikasi penyedia aktif — uji penyimpanan kunci palsu dilewati)")
      check("Verifikasi saat simpan: kunci Claude palsu ditolak Anthropic & tidak tersimpan", !!r?.fieldErrors?.anthropicKey && !(await one(`select 1 from site_settings where key='ai.config'`)), JSON.stringify(r))
      for (const [field, key] of [["geminiKey", "AQ.E2Efake0000000000TestOnly0000000000000000xYz"], ["geminiKey", "AIzaE2Efake000000000000000000000000000"]]) {
        r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "gemini", [field]: key })])
        check(`Verifikasi saat simpan: format ${key.slice(0, 4)}… lolos format, ditolak Google`, r?.ok === false && /ditolak/.test(r.fieldErrors?.[field] ?? ""), JSON.stringify(r))
      }
      r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "openai", openaiBaseUrl: "https://api.openai.com/v1", openaiModel: "model-x", openaiKey: "sk-E2Efake000000000000000000000000" })])
      check("Verifikasi saat simpan: kunci OpenAI palsu ditolak", r?.ok === false && !!r.fieldErrors?.openaiKey, JSON.stringify(r))
    } else {
      check("Super Admin menempel API key Claude", r?.ok === true, JSON.stringify(r))
      const storedCfg = (await one(`select value from site_settings where key='ai.config'`))?.value
      check("API key tersimpan terenkripsi (tidak ada teks asli di database)", !!storedCfg?.anthropicKey && String(storedCfg.anthropicKey).startsWith("v1.") && !JSON.stringify(storedCfg).includes(FAKE.slice(10)), JSON.stringify(storedCfg))
      const aiPage2 = await html(sa, "/admin/ai")
      check("Halaman hanya menampilkan kunci tersamar (sk-ant-…wxyz)", aiPage2.includes("sk-ant-…wxyz") && !aiPage2.includes(FAKE))
      check("Log audit tidak memuat API key", !JSON.stringify(await all(`select metadata from audit_logs where action like 'AI_%' order by "createdAt" desc limit 3`)).includes(FAKE))
      check("AI Generator kini aktif (penyedia Claude)", (await html(admin, "/bank-soal/ai")).includes("Penyedia: Claude"))
      r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "gemini" })])
      check("Simpan tanpa mengetik kunci → kunci lama tetap", r?.ok === true && (await one(`select value from site_settings where key='ai.config'`)).value.anthropicKey === storedCfg.anthropicKey)
      r = await act(sa, "/admin/ai", AI, "checkAiConnection", ["anthropic"])
      check("Uji koneksi dengan kunci palsu → gagal dengan pesan jelas", r?.ok === false && /ditolak|tidak valid|status|terhubung/i.test(r.error), JSON.stringify(r))
      r = await act(sa, "/admin/ai", AI, "removeAiKey", ["anthropic"])
      check("Hapus kunci tersimpan", r?.ok === true && !(await one(`select value from site_settings where key='ai.config'`)).value.anthropicKey)
      // Format kunci apa pun yang wajar diterima: format baru AI Studio "AQ.…" (bertitik), format lama "AIza…",
      // maupun format masa depan yang belum dikenal.
      for (const key of ["AQ.E2Efake0000000000TestOnly0000000000000000xYz", "AIzaE2Efake000000000000000000000000000", "gx2~future/format+KEY=0000000000"]) {
        r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "gemini", geminiKey: key })])
        check(`Format kunci "${key.slice(0, 5)}…" diterima (validasi dinamis)`, r?.ok === true && String((await one(`select value from site_settings where key='ai.config'`)).value.geminiKey).startsWith("v1."), JSON.stringify(r))
      }
      await pg.query(`delete from site_settings where key='ai.config'`)
      r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "openai", openaiBaseUrl: "https://api.openai.com/v1/", openaiModel: "model-x", openaiKey: "sk-E2Efake000000000000000000000000" })])
      check("API lain: preset OpenAI + kunci tersimpan terenkripsi", r?.ok === true && String((await one(`select value from site_settings where key='ai.config'`)).value.openaiKey).startsWith("v1."), JSON.stringify(r))
      check("AI Generator memakai penyedia 'API lain'", (await html(admin, "/bank-soal/ai")).includes("Penyedia: API lain"))
      r = await act(sa, "/admin/ai", AI, "checkAiConnection", ["openai"])
      check("API lain: uji koneksi kunci palsu → ditolak dengan pesan jelas", r?.ok === false && /ditolak|status/.test(r.error), JSON.stringify(r))
    }
    await pg.query(`delete from site_settings where key='ai.config'`)
    r = await act(sa, "/admin/ai", AI, "saveAiSettings", [PREV, form({ provider: "openai", openaiBaseUrl: "http://evil.example.com/v1", openaiModel: "model-x" })])
    check("API lain: Base URL http non-lokal ditolak (cegah SSRF)", r?.ok === false && !!r.fieldErrors?.openaiBaseUrl, JSON.stringify(r))
    check("Halaman Pengaturan AI memuat tutorial", (await html(sa, "/admin/ai")).includes("Tutorial: cara mendapatkan API key"))
    await pg.query(`delete from site_settings where key='ai.config'`)

    // ---------- Navigasi peserta (CAT online) & tombol keluar ----------
    const dash = await html(p1, "/dashboard")
    check("Peserta: menu Kelas & 'Kelas Saya' tidak tampil", !dash.includes('href="/kelas"') && !dash.includes("Kelas Saya"))
    check("Tombol Keluar tersedia di sidebar", />Keluar</.test(dash))

    // ---------- Login Mode 1: daftar → menunggu verifikasi → disetujui ----------
    const FT = "admin/fitur/actions", AU = "lib/auth/actions", RG2 = "auth/public-actions"
    await act(sa, "/admin/fitur", FT, "setAuthSetting", ["registrationOpen", true])
    r = await act(sa, "/admin/fitur", FT, "setAuthSetting", ["requireApproval", true])
    check("Super Admin mewajibkan verifikasi admin", r?.ok === true, JSON.stringify(r))
    const NEWU = { name: "E2E Pendaftar Verifikasi", email: "e2e.verif@smartcat.local", password: "Kuat12345abc" }
    await act(new Jar(), "/daftar", RG2, "registerAction", [PREV, form({ ...NEWU, confirm: NEWU.password })])
    const pendingUser = await one(`select id, "approvedAt" from users where email=$1`, [NEWU.email])
    check("Daftar mandiri → akun dibuat berstatus menunggu verifikasi", !!pendingUser && pendingUser.approvedAt === null)
    r = await act(new Jar(), "/login", AU, "loginAction", [{}, form({ identifier: NEWU.email, password: NEWU.password })])
    check("Akun menunggu verifikasi tidak bisa masuk (pesan jelas)", r?.error?.includes("menunggu verifikasi"), JSON.stringify(r))
    check("Admin melihat panel 'Menunggu verifikasi'", (await html(admin, "/admin/pengguna")).includes("E2E Pendaftar Verifikasi"))
    r = await act(rina, "/admin/pengguna", "pengguna/actions", "approveUsers", [[pendingUser.id]])
    check("Pengajar tidak dapat menyetujui akun", r?.ok !== true)
    r = await act(admin, "/admin/pengguna", "pengguna/actions", "approveUsers", [[pendingUser.id]])
    check("Admin menyetujui akun", r?.ok === true, JSON.stringify(r))
    const approvedJar = await login(NEWU.email, NEWU.password)
    check("Setelah disetujui, akun bisa masuk", (await html(approvedJar, "/dashboard")).includes("E2E Pendaftar Verifikasi"))

    // ---------- Login Mode 2: kode kupon ----------
    const KP = "admin/kupon/actions"
    const grp = await one(`select id from groups where name='IF-1A'`)
    r = await act(rina, "/admin/kupon", KP, "generateCoupons", [PREV, form({ batch: "E2E Kupon", count: 2 })])
    check("Pengajar tidak dapat membuat kupon", r?.ok !== true)
    r = await act(admin, "/admin/kupon", KP, "generateCoupons", [PREV, form({ batch: "E2E Kupon", count: 2, groupId: grp.id })])
    const kupon = await all(`select id, code from login_coupons where batch='E2E Kupon' order by code`)
    check("Admin membuat 2 kupon berformat XXXXX-XXXXX", r?.ok === true && kupon.length === 2 && kupon.every((k) => /^[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(k.code)), JSON.stringify(r))
    const kJar = new Jar()
    r = await act(kJar, "/login", AU, "couponLoginAction", [{}, form({ code: kupon[0].code })])
    check("Kupon pertama kali tanpa nama → diminta nama lengkap", r?.needName === true, JSON.stringify(r))
    r = await act(kJar, "/login", AU, "couponLoginAction", [{}, form({ code: "ZZZZZ-ZZZZZ", name: "Tebak Kode" })])
    check("Kode kupon salah → ditolak", r?.error?.includes("tidak valid"), JSON.stringify(r))
    r = await act(kJar, "/login", AU, "couponLoginAction", [{}, form({ code: kupon[0].code.toLowerCase().replace("-", " "), name: "E2E Peserta Kupon" })])
    if (r?.error) console.log("  (login kupon:", r.error, ")")
    const kUser = await one(`select u.id, u."approvedAt", u.role, (select count(*)::int from group_members gm where gm."userId"=u.id and gm."groupId"=$2) ingroup from login_coupons c join users u on u.id=c."userId" where c.id=$1`, [kupon[0].id, grp.id])
    check("Login kupon: akun peserta dibuat, terverifikasi, masuk kelompok kupon", kUser?.role === "PESERTA" && !!kUser.approvedAt && kUser.ingroup === 1, JSON.stringify(kUser))
    check("Login kupon: langsung masuk dashboard", (await html(kJar, "/dashboard")).includes("E2E Peserta Kupon"))
    const kJar2 = new Jar()
    await act(kJar2, "/login", AU, "couponLoginAction", [{}, form({ code: kupon[0].code })])
    check("Kode yang sama → masuk ke akun yang sama (tanpa isi nama)", (await html(kJar2, "/dashboard")).includes("E2E Peserta Kupon") && Number((await one(`select count(*) n from users where name='E2E Peserta Kupon'`)).n) === 1)
    r = await act(admin, "/admin/kupon", KP, "setCouponsActive", [[kupon[0].id], false])
    check("Nonaktifkan kupon → sesi pemakai ikut berhenti", r?.ok === true && !(await html(kJar, "/dashboard")).includes("E2E Peserta Kupon"))
    r = await act(new Jar(), "/login", AU, "couponLoginAction", [{}, form({ code: kupon[0].code })])
    check("Kupon nonaktif tidak bisa dipakai masuk", !!r?.error, JSON.stringify(r))
    await pg.query(`update login_coupons set "expiresAt"=now() - interval '1 day' where id=$1`, [kupon[1].id])
    r = await act(new Jar(), "/login", AU, "couponLoginAction", [{}, form({ code: kupon[1].code, name: "E2E Kedaluwarsa" })])
    check("Kupon kedaluwarsa → ditolak", r?.error?.includes("berakhir"), JSON.stringify(r))
    r = await act(admin, "/admin/kupon", KP, "deleteUnusedCoupons", [kupon.map((k) => k.id)])
    check("Hapus kupon: hanya yang belum dipakai", r?.ok === true && Number((await one(`select count(*) n from login_coupons where batch='E2E Kupon'`)).n) === 1, JSON.stringify(r))
    // Kupon custom: kode ditentukan admin (huruf saja / angka saja / campuran)
    const CUSTOM = ["E2EKUPONHURUF", "98765432", "e2e-andi_2026"]
    r = await act(admin, "/admin/kupon", KP, "generateCoupons", [PREV, form({ batch: "E2E Kupon", mode: "custom", codes: "AB!\nE2EOK" })])
    check("Kupon custom: karakter tidak sah → ditolak per field", r?.ok === false && /AB!/.test(r.fieldErrors?.codes ?? ""), JSON.stringify(r))
    r = await act(admin, "/admin/kupon", KP, "generateCoupons", [PREV, form({ batch: "E2E Kupon", mode: "custom", codes: CUSTOM.join("\n") })])
    const customRows = await all(`select code from login_coupons where batch='E2E Kupon' and code = any($1)`, [CUSTOM.map((c) => c.toUpperCase())])
    check("Kupon custom: huruf saja, angka saja, campuran dibuat (huruf besar)", r?.ok === true && customRows.length === 3, JSON.stringify(r))
    r = await act(admin, "/admin/kupon", KP, "generateCoupons", [PREV, form({ batch: "E2E Kupon", mode: "custom", codes: "e2ekuponhuruf" })])
    check("Kupon custom: kode yang sudah ada → ditolak", r?.ok === false && /Sudah dipakai/.test(r.fieldErrors?.codes ?? ""), JSON.stringify(r))
    const cJar = new Jar()
    r = await act(cJar, "/login", AU, "couponLoginAction", [{}, form({ code: " e2e-andi_2026 ", name: "E2E Peserta Custom" })])
    check("Login dengan kode custom (huruf kecil & spasi) → masuk", !r?.error && (await html(cJar, "/dashboard")).includes("E2E Peserta Custom"), JSON.stringify(r))
    const cJar2 = new Jar()
    await act(cJar2, "/login", AU, "couponLoginAction", [{}, form({ code: "98765432", name: "E2E Angka" })])
    check("Login dengan kode custom angka saja → masuk", (await html(cJar2, "/dashboard")).includes("E2E Angka"))
    check("Daftar kupon menandai kode custom", (await html(admin, "/admin/kupon?batch=E2E%20Kupon")).includes(">custom<"))
    const ekspor = await fetch(`${BASE}/admin/kupon/ekspor?batch=E2E%20Kupon`, { headers: { cookie: admin.header } })
    check("Ekspor kupon ke Excel", ekspor.status === 200 && (ekspor.headers.get("content-type") ?? "").includes("spreadsheetml"))
    await act(sa, "/admin/fitur", FT, "setAuthSetting", ["couponLogin", false])
    r = await act(new Jar(), "/login", AU, "couponLoginAction", [{}, form({ code: "ABCDE-FGHJK", name: "X Y" })])
    check("Login kupon dinonaktifkan Super Admin → ditolak", r?.error?.includes("dinonaktifkan"), JSON.stringify(r))
    await act(sa, "/admin/fitur", FT, "setAuthSetting", ["couponLogin", true])
    check("Halaman masuk menampilkan tab Akun & Kode Kupon", (await (await fetch(`${BASE}/login`)).text()).includes("Kode Kupon"))
  } finally {
    await pg.query(`delete from attempts where "examId"=$1 and "userId"=$2`, [exam.id, me.id])
    await pg.query(`delete from users where email like 'e2e.verif@%' or id in (select "userId" from login_coupons where batch='E2E Kupon')`)
    await pg.query(`delete from login_coupons where batch='E2E Kupon'`)
    await pg.end()
  }
  console.log(`\n${pass} lulus, ${fail} gagal`)
  if (fail) process.exit(1)
})().catch((e) => { console.error(e); process.exit(1) })
