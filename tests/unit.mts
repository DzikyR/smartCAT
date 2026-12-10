// Unit test fungsi murni SmartCAT: impor teks/Word, validasi baris Excel, pengacakan,
// pengamanan (IP/SEB), tata tertib. Jalankan: npm run test:unit
const src = (p: string) => new URL(`../src/lib/${p}`, import.meta.url).href
const { parseQuestionImport, splitQuestionBlocks, parseDifficulty } = await import(src("exam/import.ts"))
const { buildQuestion, revalidateImported, normalizeType } = await import(src("exam/question-build.ts"))
const { buildLayout, applyLayout } = await import(src("exam/layout.ts"))
const { ipAllowed, parseIpList, sebKeyHash, sebHashValid } = await import(src("exam/security.ts"))
const { examRules, parseCustomRules, customRulesError } = await import(src("exam/rules.ts"))
const { autoGradeQuiz, quizPercent } = await import(src("exam/grading.ts"))
const { reopenedStartedAt } = await import(src("exam/reopen.ts"))

let pass = 0, fail = 0
const check = (n: string, ok: boolean, x: unknown = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${n}${!ok ? "  — " + JSON.stringify(x) : ""}`) }

// ---- Impor teks: mode bernomor (Word) & campuran ----
const word = "Templat Soal SmartCAT\n\nPetunjuk: hapus bagian ini\n\n1. Ibukota Indonesia adalah ...\n\nA. Bandung\n\n*B. Jakarta\n\nC. Surabaya\n\nKesulitan: Mudah\n\n2. Jelaskan konsep rekursi\n\ndengan contoh singkat.\n\nPoin: 10\n\n3. Python case-sensitive.\n\nKunci: Benar"
let r = parseQuestionImport(word)
check("Word (tiap paragraf dipisah baris kosong): 3 soal, judul/petunjuk diabaikan", r.questions.length === 3 && r.errors.length === 0, r)
check("Word: PG kunci B & kesulitan Mudah", r.questions[0].answerKey.optionId === "b" && r.questions[0].difficulty === 1, r.questions[0])
check("Word: esai dua paragraf tetap satu soal, poin 10", r.questions[1].type === "ESSAY" && r.questions[1].prompt.includes("contoh singkat") && r.questions[1].points === 10, r.questions[1])
const mixed = "1. Soal bernomor satu?\nA. ya\n*B. tidak\n\nSoal tanpa nomor ini benar.\nKunci: Salah\n\n2. Soal nomor dua apa?\nKunci: x | y"
r = parseQuestionImport(mixed)
check("Campuran bernomor & tanpa nomor: 3 soal terpisah", r.questions.length === 3 && r.questions.map((q: { type: string }) => q.type).join() === "MULTIPLE_CHOICE,TRUE_FALSE,SHORT_ANSWER", r)
check("Tanpa nomor sama sekali: dipisah baris kosong", splitQuestionBlocks("Soal satu?\nA. a\n*B. b\n\nSoal dua?\nKunci: Benar").length === 2)
check("Kesulitan tidak dikenal → error", parseQuestionImport("Soal apa ini ya?\nKesulitan: ekstrem").errors.length === 1)
check("parseDifficulty: teks/angka/kosong", parseDifficulty("Sulit") === 3 && parseDifficulty("1") === 1 && parseDifficulty("") === 2 && parseDifficulty("??") === null)

// ---- Validasi baris Excel / editor massal ----
const ok1 = buildQuestion({ type: "PG", prompt: "Ibukota Indonesia?", options: ["Bandung", "", "Jakarta"], key: "C", points: "2", topic: "Umum", difficulty: "Mudah" })
check("PG dengan pilihan B kosong: id dipadatkan, kunci tetap menunjuk 'Jakarta'", ok1.question?.options.length === 2 && ok1.question.options[1].text === "Jakarta" && ok1.question.answerKey.optionId === "b" && ok1.question.points === 2, ok1)
check("PG kunci menunjuk pilihan kosong → error", !!buildQuestion({ type: "PG", prompt: "Ibukota Indonesia?", options: ["A", "", "C"], key: "B" }).error)
check("Jenis tidak dikenal → error", !!buildQuestion({ type: "Matching", prompt: "Pasangkan berikut ini" }).error)
check("Alias jenis: 'Pilihan Ganda', 'b/s', 'uraian'", normalizeType("Pilihan Ganda") === "MULTIPLE_CHOICE" && normalizeType("b/s") === "TRUE_FALSE" && normalizeType("Uraian") === "ESSAY")
check("BS kunci 'salah' / Isian 'a | b' / Esai", buildQuestion({ type: "BS", prompt: "Bumi itu datar.", key: "salah" }).question?.answerKey.value === false && buildQuestion({ type: "Isian", prompt: "Kata kunci fungsi?", key: "def | define" }).question?.answerKey.accepted.length === 2 && buildQuestion({ type: "Esai", prompt: "Jelaskan rekursi!" }).question?.type === "ESSAY")
check("Poin di luar 0,5–100 → error", !!buildQuestion({ type: "Esai", prompt: "Jelaskan rekursi!", points: 500 }).error)
check("Poin desimal berkoma '2,5'", buildQuestion({ type: "Esai", prompt: "Jelaskan rekursi!", points: "2,5" }).question?.points === 2.5)

// ---- Validasi ulang data pratinjau dari klien ----
check("Revalidasi: data utuh lolos", !!revalidateImported(ok1.question).question)
check("Revalidasi: kunci dimanipulasi ke pilihan yang tidak ada → ditolak", !!revalidateImported({ ...ok1.question, answerKey: { optionId: "z" } }).error)
check("Revalidasi: jenis palsu → ditolak", !!revalidateImported({ type: "HACK", prompt: "xxxxxx" }).error)
check("Revalidasi: poin dimanipulasi 9999 → ditolak", !!revalidateImported({ ...ok1.question, points: 9999 }).error)

// ---- Koreksi & pengacakan ----
const qs = [
  { id: "a", type: "MULTIPLE_CHOICE", points: 2, answerKey: { optionId: "b" } },
  { id: "b", type: "TRUE_FALSE", points: 1, answerKey: { value: false } },
  { id: "c", type: "ESSAY", points: 5, answerKey: null },
]
const g = autoGradeQuiz(qs, { a: "b", b: "false", c: "esai" })
check("Koreksi otomatis PG+BS, esai menunggu", g.scores.a === 2 && g.scores.b === 1 && g.pendingEssay)
check("Persentase (2+1+4)/8 = 87.5", quizPercent(qs, { a: 2, b: 1, c: 4 }) === 87.5)

// ---- Reset lunak: sisa waktu dikembalikan ----
const t0 = new Date("2026-11-04T08:00:00Z"), now = new Date("2026-11-04T10:00:00Z"), min = (m: number) => new Date(t0.getTime() + m * 60_000)
check("Reset lunak: terpakai 20 mnt (simpan terakhir) → mulai = sekarang − 20 mnt", reopenedStartedAt({ startedAt: t0, lastSavedAt: min(20), extraMinutes: 0 }, { durationMinutes: 90 }, now).getTime() === now.getTime() - 20 * 60_000)
check("Reset lunak: belum pernah tersimpan → waktu penuh", reopenedStartedAt({ startedAt: t0, lastSavedAt: null, extraMinutes: 0 }, { durationMinutes: 90 }, now).getTime() === now.getTime())
check("Reset lunak: terpakai dibatasi durasi + tambahan", reopenedStartedAt({ startedAt: t0, lastSavedAt: min(200), extraMinutes: 10 }, { durationMinutes: 90 }, now).getTime() === now.getTime() - 100 * 60_000)
let seed = 11
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const lq = Array.from({ length: 8 }, (_, i) => ({ id: `q${i}`, options: [{ id: "a", text: "A" }, { id: "b", text: "B" }, { id: "c", text: "C" }] }))
const layout = buildLayout(lq, { shuffleQuestions: true, shuffleOptions: true }, rand)
check("Acak: permutasi lengkap & tersimpan", [...layout.questions].sort().join() === lq.map((q) => q.id).join() && applyLayout(lq, layout).map((q: { id: string }) => q.id).join() === layout.questions.join())

// ---- Pengamanan ----
check("IP: CIDR lab /24", ipAllowed("10.1.2.3", "10.1.2.0/24") && !ipAllowed("10.1.3.3", "10.1.2.0/24") && ipAllowed("::ffff:10.1.2.9", "10.1.2.0/24"))
check("IP: daftar tidak valid dilaporkan", parseIpList("1.2.3.4/40, abc").invalid.length === 2)
const KEY = "f".repeat(64), URL1 = "https://ujian.kampus.ac.id/ujian/x1"
check("SEB: hash Config Key cocok / URL lain ditolak", sebHashValid([sebKeyHash(URL1, KEY)], [URL1], [KEY]) && !sebHashValid([sebKeyHash(URL1 + "2", KEY)], [URL1], [KEY]))

// ---- Tata tertib ----
const rules = examRules({ durationMinutes: 90, endAt: null, maxAttempts: 1, token: "X", showScore: false, passingScore: 70, requireFullscreen: true, blockCopyPaste: true, lockDevice: true, maxLeaves: 3, allowedIps: "10.0.0.0/8", requireSeb: true, rules: "1. Kamera menyala\n- Dilarang mencontek", _count: { questions: 40 } })
const text = rules.map((r: { text: string }) => r.text).join(" | ")
check("Aturan otomatis sesuai pengaturan", ["40 soal", "90 menit", "Nilai minimal lulus: 70", "Token", "Safe Exam Browser", "jaringan", "layar penuh", "setelah 3×", "Salin", "perangkat yang sama", "diumumkan"].every((k) => text.includes(k)), text)
check("Aturan tambahan: bullet/nomor dibuang, di akhir", rules.at(-1).source === "author" && rules.at(-1).text === "Dilarang mencontek" && parseCustomRules("  \n• satu").join() === "satu")
check("Aturan > 20 baris → error", !!customRulesError(Array.from({ length: 21 }, () => "x").join("\n")))

// ---- Kontrol fitur (feature toggle) ----
const { resolveFeature, FEATURE_KEYS, FEATURES } = await import(src("features/registry.ts"))
check("Fitur: tanpa override = bawaan (role berhak aktif, role lain ditolak)", resolveFeature("bank-soal.impor", "DOSEN", {}) && !resolveFeature("bank-soal.impor", "PESERTA", {}))
check("Fitur: SUPER_ADMIN selalu lolos walau dimatikan global", resolveFeature("bank-soal.impor", "SUPER_ADMIN", { "bank-soal.impor": { enabled: false, roles: {} } }))
check("Fitur: saklar role mati hanya untuk role itu", !resolveFeature("bank-soal.impor", "DOSEN", { "bank-soal.impor": { enabled: true, roles: { DOSEN: false } } }) && resolveFeature("bank-soal.impor", "ADMIN", { "bank-soal.impor": { enabled: true, roles: { DOSEN: false } } }))
check("Fitur: saklar global mati menimpa saklar role aktif", !resolveFeature("hasil.lihat", "PESERTA", { "hasil.lihat": { enabled: false, roles: { PESERTA: true } } }))
check("Fitur: override tidak bisa menambah akses ke role tak berhak", !resolveFeature("admin.kelompok", "DOSEN", { "admin.kelompok": { enabled: true, roles: { DOSEN: true } } }))
check("Fitur: registry tidak pernah menyebut SUPER_ADMIN", FEATURE_KEYS.every((k: string) => !FEATURES[k].roles.includes("SUPER_ADMIN")))

// ---- Tampilan situs: tema, teks, aset ----
const { parseTheme, themeCss, contrast, pickForeground, contrastWarnings } = await import(src("site/theme.ts"))
const { sniffImage } = await import(src("site/branding.ts"))
const { mergeTexts, fill, textError, DEFAULT_TEXTS } = await import(new URL("../src/content/texts.ts", import.meta.url).href)
check("Tema: data DB rusak/berbahaya → diabaikan (bawaan)", JSON.stringify(parseTheme({ light: { primary: "red}body{display:none" }, dark: {} })) === JSON.stringify({ light: {}, dark: {} }) && Object.keys(parseTheme(null).light).length === 0)
check("Tema: key asing ditolak, hex dinormalisasi huruf kecil", parseTheme({ light: { primary: "#AABBCC", evil: "#000000" }, dark: {} }).light.primary === undefined && parseTheme({ light: { primary: "#AABBCC" }, dark: {} }).light.primary === "#aabbcc")
const css = themeCss({ light: { primary: "#0f766e" }, dark: { background: "#000000" } })
check("Tema: CSS per mode dengan selector (0,2,0), token turunan ikut", css.startsWith(":root:not(.dark){") && css.includes("--ring:#0f766e") && css.includes("--sidebar-primary:#0f766e") && css.includes(":root.dark{--background:#000000;--foreground:"), css)
check("Tema: tanpa override → tidak ada CSS", themeCss({ light: {}, dark: {} }) === "")
check("Kontras: putih/hitam 21:1, warna sama 1:1", Math.round(contrast("#ffffff", "#000000")) === 21 && contrast("#5b4fe9", "#5b4fe9") === 1)
check("Foreground otomatis: primary terang → teks gelap, gelap → putih", pickForeground("#fde047", ["#ffffff", "#15131f"]) === "#15131f" && pickForeground("#1e3a8a", ["#ffffff", "#15131f"]) === "#ffffff")
check("Peringatan kontras untuk warna tengah yang sulit dibaca", contrastWarnings("light", { primary: "#777777" }).length === 1 && contrastWarnings("light", { primary: "#1e3a8a" }).length === 0)
check("Teks: override digabung, key asing & kosong diabaikan", mergeTexts({ "app.name": "UjianKu", "x.y": "z", "login.cta": "  " })["app.name"] === "UjianKu" && mergeTexts({ "login.cta": "  " })["login.cta"] === DEFAULT_TEXTS["login.cta"] && !("x.y" in mergeTexts({ "x.y": "z" })))
check("Teks: placeholder diisi", fill("Ada {n} esai, {x} tetap", { n: 3 }) === "Ada 3 esai, {x} tetap")
check("Teks: validasi panjang, baris, placeholder", !!textError("app.name", "x".repeat(41)) && !!textError("login.cta", "a\nb") && !!textError("dashboard.staff.toGrade", "Ada {jumlah}") && textError("dashboard.staff.toGrade", "Tersisa {n} esai") === null && !!textError("login.title", "Halo {n}"))
check("Aset: format dikenali dari isi berkas, SVG/HTML ditolak", sniffImage(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) === "image/png" && sniffImage(new TextEncoder().encode("<svg onload=alert(1)>")) === null && sniffImage(new Uint8Array([0, 0, 1, 0, 1])) === "image/x-icon")

// ---- Menu navigasi: label dari CMS ----
type NavOut = { title?: string; items: { href: string; label: string; textKey?: string }[] }[]
const { navFor } = await import(new URL("../src/components/shell/nav.ts", import.meta.url).href)
const pesertaNav: NavOut = navFor("PESERTA", [], { "nav.ujian": "Tes Saya", "nav.section.akun": "" })
const labels = pesertaNav.flatMap((s) => s.items.map((i) => i.label))
check("Menu: label ubahan dipakai, kosong → bawaan, fitur nonaktif → menu hilang", labels.includes("Tes Saya") && !labels.includes("Hasil Ujian") && pesertaNav.some((s) => s.title === "Akun"), labels)
const saItems = (navFor("SUPER_ADMIN", [], {}) as NavOut).flatMap((s) => s.items).filter((i) => ["/admin/fitur", "/admin/situs", "/admin/log"].includes(i.href))
check("Menu: item khusus Super Admin tidak bisa diganti labelnya", saItems.length === 3 && saItems.every((i) => !i.textKey))

// ---- Kode kelas (Class Code) ----
const { normalizeCode, formatCode, sanitizeCodeInput, CODE_ALPHABET } = await import(src("classes/code-format.ts"))
check("Kode: huruf kecil, spasi & strip dinormalisasi", normalizeCode(" k7m-qx2p ") === "K7MQX2P" && normalizeCode("K7M QX2P") === "K7MQX2P")
check("Kode: karakter ambigu (0/O/1/I/L) & panjang salah ditolak sebelum ke DB", [normalizeCode("K7MQX2O"), normalizeCode("K7M0X2P"), normalizeCode("ABC12"), normalizeCode("ABCDEFGHJ"), normalizeCode("ILLEGAL"), normalizeCode(42), normalizeCode("x".repeat(500))].every((v) => v === null))
check("Kode: tanpa karakter ambigu di alfabet (31 karakter)", CODE_ALPHABET.length === 31 && !/[01OIL]/.test(CODE_ALPHABET))
check("Kode: injeksi SQL/HTML ditolak", normalizeCode("' OR 1=1--") === null && normalizeCode("<script>") === null)
check("Kode: tampilan berkelompok & input dibersihkan", formatCode("K7MQX2P") === "K7M-QX2P" && sanitizeCodeInput("k7m-qx2p!@#") === "K7M-QX2P")

// ---- Berkas jawaban Tugas ----
const { sniffSubmission, safeFileName, attachmentHeader } = await import(src("submissions/files.ts"))
const enc = (s: string) => new TextEncoder().encode(s)
const PK = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0, 0])
check("Berkas: PDF/DOCX/PNG dikenali dari isi + ekstensi", sniffSubmission(enc("%PDF-1.7 ..."), "laporan.pdf") === "application/pdf" && sniffSubmission(PK, "tugas.DOCX")?.includes("wordprocessingml") && sniffSubmission(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), "a.png") === "image/png")
check("Berkas: HTML/SVG/EXE menyamar sebagai .pdf/.docx ditolak", sniffSubmission(enc("<html><script>alert(1)</script>"), "x.pdf") === null && sniffSubmission(enc("<svg onload=alert(1)>"), "x.png") === null && sniffSubmission(enc("MZ\x90\x00"), "x.docx") === null)
check("Berkas: isi & ekstensi tidak cocok ditolak (PDF bernama .png, ZIP bernama .exe)", sniffSubmission(enc("%PDF-1.4"), "x.png") === null && sniffSubmission(PK, "x.exe") === null)
check("Berkas: nama dibersihkan dari path & karakter berbahaya", safeFileName("../../etc/passwd.pdf") === "passwd.pdf" && safeFileName('C:\\Users\\a\\"tugas"<1>.pdf') === "tugas1.pdf" && safeFileName("..") === "berkas" && safeFileName("x".repeat(300) + ".pdf").length <= 121 && safeFileName("x".repeat(300) + ".pdf").endsWith(".pdf"))
check("Berkas: Content-Disposition attachment aman untuk nama non-ASCII", attachmentHeader('Laporan "akhir" é.pdf') === `attachment; filename="Laporan _akhir_ _.pdf"; filename*=UTF-8''Laporan%20%22akhir%22%20%C3%A9.pdf`)

// ---- Daftar NIM (roster) ----
const { parseRoster } = await import(src("classes/roster.ts"))
const ros = parseRoster("NIM\tNama\n2401001\tAndi Pratama\n2401002, Bunga\n\n2401003;Citra Maharani\n2401001 \nBAD NIM!!\n24A-01.x")
check("Roster: tab/koma/titik koma, baris judul & kosong dilewati, NIM huruf kecil, duplikat digabung", ros.entries.length === 4 && ros.entries[0].studentId === "2401001" && ros.entries.find((e: { studentId: string }) => e.studentId === "2401003")?.name === "Citra Maharani" && ros.entries.some((e: { studentId: string }) => e.studentId === "24a-01.x"), ros)
check("Roster: baris tidak valid dilaporkan", ros.invalid.length === 1 && ros.invalid[0] === "BAD NIM!!", ros.invalid)

check("Peringatan: primary terlalu pucat untuk dipakai sebagai teks (mis. #e3f2fd di mode terang)", contrastWarnings("light", { primary: "#e3f2fd" }).some((w: { label: string }) => w.label.includes("teks")) && !contrastWarnings("light", { primary: "#1e3a8a" }).some((w: { label: string }) => w.label.includes("teks")))

// ---- Login & daftar dengan Google (keputusan murni) ----
const { decideGoogleLogin } = await import(src("auth/google.ts"))
const ON = { googleLogin: true, registrationOpen: true }
const NONE = { byGoogleId: null, byEmail: null }
const gp = { sub: "g-123", email: " Andi@Gmail.com ", email_verified: true, name: "Andi Pratama" }
let gd = decideGoogleLogin(gp, ON, NONE)
check("Google: email belum terdaftar → buat akun (email dinormalisasi, nama dari Google)", gd.action === "create" && gd.email === "andi@gmail.com" && gd.name === "Andi Pratama", gd)
check("Google: tanpa nama → nama dari bagian depan email", decideGoogleLogin({ ...gp, name: "" }, ON, NONE).name === "andi")
check("Google: email belum diverifikasi Google → ditolak (cegah ambil alih akun)", decideGoogleLogin({ ...gp, email_verified: false }, ON, NONE).error === "google_unverified" && decideGoogleLogin({ ...gp, email_verified: undefined }, ON, NONE).error === "google_unverified")
gd = decideGoogleLogin(gp, ON, { byGoogleId: null, byEmail: { id: "u1", isActive: true, googleId: null } })
check("Google: email sudah terdaftar (akun lama) → masuk & ditautkan", gd.action === "login" && gd.userId === "u1" && gd.link === true, gd)
gd = decideGoogleLogin(gp, ON, { byGoogleId: { id: "u1", isActive: true, googleId: "g-123" }, byEmail: null })
check("Google: sudah tertaut → masuk tanpa tautan ulang (walau email Google berubah)", gd.action === "login" && gd.link === false, gd)
check("Google: email sudah tertaut ke akun Google lain → ditolak", decideGoogleLogin(gp, ON, { byGoogleId: null, byEmail: { id: "u1", isActive: true, googleId: "g-LAIN" } }).error === "google_conflict")
check("Google: akun dinonaktifkan → ditolak", decideGoogleLogin(gp, ON, { byGoogleId: null, byEmail: { id: "u1", isActive: false, googleId: null } }).error === "google_inactive")
check("Google: pendaftaran ditutup → akun baru ditolak, akun lama tetap bisa masuk", decideGoogleLogin(gp, { googleLogin: true, registrationOpen: false }, NONE).error === "google_closed" && decideGoogleLogin(gp, { googleLogin: true, registrationOpen: false }, { byGoogleId: null, byEmail: { id: "u1", isActive: true, googleId: null } }).action === "login")
check("Google: dimatikan Super Admin → ditolak", decideGoogleLogin(gp, { googleLogin: false, registrationOpen: true }, NONE).error === "google_disabled")

// ---- Monitoring ujian: status koneksi & format waktu ----
const { liveState, formatAgo, formatRemaining, countAnswered } = await import(src("exam/monitoring.ts"))
const T = 1_000_000_000
check("Monitoring: sinyal 30 dtk lalu → online", liveState({ lastSeen: T - 30_000, expired: false }, T) === "online")
check("Monitoring: 2 mnt tanpa sinyal → tersendat", liveState({ lastSeen: T - 120_000, expired: false }, T) === "lambat")
check("Monitoring: 5 mnt tanpa sinyal → terputus", liveState({ lastSeen: T - 300_000, expired: false }, T) === "putus")
check("Monitoring: lewat batas waktu → waktu habis (meski online)", liveState({ lastSeen: T, expired: true }, T) === "habis")
check("Monitoring: format sinyal terakhir", formatAgo(3_000) === "baru saja" && formatAgo(45_000) === "45 dtk lalu" && formatAgo(130 * 60_000) === "2 j 10 mnt lalu")
check("Monitoring: format sisa waktu", formatRemaining(Infinity) === "tanpa batas" && formatRemaining(-1) === "habis" && formatRemaining(30_000) === "< 1 mnt" && formatRemaining(90 * 60_000) === "1 j 30 mnt")
check("Monitoring: jawaban kosong tidak dihitung", countAnswered({ a: "b", b: "", c: "  ", d: "teks" }) === 2 && countAnswered(null) === 0)

// ---- Rekap nilai kelas (Penilaian & Rekap) ----
const { gradeCell, averageScore, toPoints } = await import(src("classes/gradebook-math.ts"))
const NOW = new Date("2026-11-19T12:00:00Z"), PAST = new Date("2026-11-18T12:00:00Z"), FUTURE = new Date("2026-11-20T12:00:00Z")
const at = (status: string, score: number | null, extra = {}) => ({ status, score, submittedAt: PAST, isLate: false, feedback: null, ...extra })
let cell = gradeCell([at("GRADED", 60), at("GRADED", 85.555, { feedback: "bagus" }), at("SUBMITTED", null)], PAST, NOW)
check("Rekap: beberapa percobaan dinilai → nilai terbaik + feedback-nya", cell.state === "graded" && cell.score === 85.56 && cell.feedback === "bagus", cell)
cell = gradeCell([at("SUBMITTED", null, { isLate: true, submissionUrl: "https://x.id" })], PAST, NOW)
check("Rekap: diserahkan belum dinilai → perlu dinilai, tanpa nilai", cell.state === "pending" && cell.score === null && cell.isLate && cell.submissionUrl === "https://x.id", cell)
check("Rekap: tidak mengumpulkan & tenggat lewat → 0", gradeCell([], PAST, NOW).state === "missing" && gradeCell([], PAST, NOW).score === 0)
check("Rekap: tenggat belum lewat / tanpa tenggat → belum ada nilai", gradeCell([], FUTURE, NOW).state === "none" && gradeCell([], null, NOW).score === null)
const cells = [gradeCell([at("GRADED", 80)], PAST, NOW), gradeCell([], PAST, NOW), gradeCell([at("SUBMITTED", null)], PAST, NOW), gradeCell([], FUTURE, NOW)]
check("Rekap: rata-rata menghitung 0 (tidak mengumpulkan), mengabaikan 'perlu dinilai' & 'belum'", averageScore(cells) === 40, averageScore(cells))
check("Rekap: rata-rata tanpa nilai → null", averageScore([gradeCell([], null, NOW)]) === null)
check("Rekap: konversi ke poin Tugas", toPoints(80, 50) === 40 && toPoints(75, null) === 75 && toPoints(null, 50) === null)

// =============================================================================
//  SmartCAT — SKD CPNS 2026
// =============================================================================
const skdMod = await import(src("exam/skd.ts"))
const { computeSkd, skdPercent, parseTkpWeights, tkpWeightsError, shuffleWithinSubtes, orderBySubtes, parseSubtes, skdNumberRange, isSkdResult } = skdMod
const { sanitizeRichText } = await import(src("exam/svg.ts"))
const { splitRich, plainText } = await import(src("exam/rich-text.ts"))

// ---- Konstanta regulasi ----
check("SKD: komposisi 30/35/45 = 110 soal, maks 150/175/225 = 550", skdMod.SKD_TOTAL_QUESTIONS === 110 && skdMod.SKD_COMPOSITION.TWK + skdMod.SKD_COMPOSITION.TIU + skdMod.SKD_COMPOSITION.TKP === 110 && skdMod.SKD_MAX_SCORE.TWK + skdMod.SKD_MAX_SCORE.TIU + skdMod.SKD_MAX_SCORE.TKP === 550)
check("SKD: ambang batas TWK 65 · TIU 80 · TKP 166, durasi 100 menit", skdMod.SKD_PASSING_GRADE.TWK === 65 && skdMod.SKD_PASSING_GRADE.TIU === 80 && skdMod.SKD_PASSING_GRADE.TKP === 166 && skdMod.SKD_DURATION_MINUTES === 100)
check("SKD: rentang nomor TWK 1–30, TIU 31–65, TKP 66–110", JSON.stringify([skdNumberRange("TWK"), skdNumberRange("TIU"), skdNumberRange("TKP")]) === JSON.stringify([{ from: 1, to: 30 }, { from: 31, to: 65 }, { from: 66, to: 110 }]))
check("SKD: parseSubtes teks bebas", parseSubtes("twk") === "TWK" && parseSubtes("Tes Intelegensia Umum") === "TIU" && parseSubtes("") === null && parseSubtes("XYZ") === null)

// ---- Penilaian PG_TKP ----
const tkpQ = { id: "t", type: "PG_TKP", points: 5, answerKey: { scores: { a: 1, b: 3, c: 5, d: 4, e: 2 } } }
const pgQ = { id: "p", type: "MULTIPLE_CHOICE", points: 5, answerKey: { optionId: "b" } }
let gr = autoGradeQuiz([tkpQ, pgQ], { t: "d", p: "b" })
check("PG_TKP: skor = bobot opsi terpilih (D=4); PG benar = 5", gr.scores.t === 4 && gr.scores.p === 5, gr)
gr = autoGradeQuiz([tkpQ, pgQ], { t: "", p: "a" })
check("PG_TKP kosong = 0; PG salah = 0", gr.scores.t === 0 && gr.scores.p === 0, gr)
check("PG_TKP: opsi tak dikenal = 0, bobot dibatasi poin soal", autoGradeQuiz([tkpQ], { t: "z" }).scores.t === 0 && autoGradeQuiz([{ ...tkpQ, answerKey: { scores: { a: 99 } } }], { t: "a" }).scores.t === 5)

// ---- Rekap SKD & ambang batas ----
const mk = (subtes: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: `${subtes}${i}`, subtes, points: 5 }))
const paket = [...mk("TWK", 30), ...mk("TIU", 35), ...mk("TKP", 45)]
const fillScores = (subtes: string, n: number, v: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`${subtes}${i}`, v]))
// TWK 13×5 = 65 (tepat ambang), TIU 16×5 = 80 (tepat), TKP 45 soal: 166 = 31×4 + 14×3
const sc = { ...fillScores("TWK", 13, 5), ...fillScores("TIU", 16, 5), ...Object.fromEntries(paket.filter((q) => q.subtes === "TKP").map((q, i) => [q.id, i < 31 ? 4 : 3])) }
let skd = computeSkd(paket, sc)
check("SKD: tepat di ambang batas (65/80/166) → LULUS", skd.TWK === 65 && skd.TIU === 80 && skd.TKP === 166 && skd.passed && skd.total === 311 && skd.max === 550, skd)
skd = computeSkd(paket, { ...sc, TWK0: 0 })
check("SKD: TWK 60 (< 65) → TIDAK LULUS walau total tinggi", skd.TWK === 60 && !skd.passTWK && skd.passTIU && skd.passTKP && !skd.passed, skd)
check("SKD: skor 0–100 untuk rekap lama = total/550", skdPercent(computeSkd(paket, sc)) === 56.55)
check("SKD: soal tanpa subtes diabaikan", computeSkd([{ id: "x", subtes: null, points: 5 }], { x: 5 }).total === 0)
check("SKD: isSkdResult menolak JSON rusak", isSkdResult(computeSkd(paket, sc)) && !isSkdResult({ TWK: "1" }) && !isSkdResult(null))

// ---- Regulasi SKD (diatur Admin) ----
const { DEFAULT_REGULATION, regulationErrors, parseRegulation, normalizeRegulation, formasiOf, describeFormasi } = skdMod
const reg2 = {
  ...DEFAULT_REGULATION,
  formasi: [
    DEFAULT_REGULATION.formasi[0],
    { key: "cumlaude", name: "Formasi Cumlaude", passing: { TWK: 65, TIU: 85, TKP: 166 }, minTotal: null },
    { key: "khusus", name: "Formasi Khusus", passing: { TWK: null, TIU: null, TKP: null }, minTotal: 300 },
  ],
}
check("Regulasi bawaan sah & deskripsi 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166'", regulationErrors(DEFAULT_REGULATION).length === 0 && describeFormasi(DEFAULT_REGULATION.formasi[0]) === "TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166")
check("Regulasi dengan 3 formasi sah", regulationErrors(reg2).length === 0, regulationErrors(reg2))
check("Regulasi: ambang > skor maks subtes → error", regulationErrors({ ...reg2, formasi: [{ ...DEFAULT_REGULATION.formasi[0], passing: { TWK: 151, TIU: 80, TKP: 166 } }] }).some((e: string) => e.includes("TWK")))
check("Regulasi: formasi pertama wajib 'umum', kode unik, tanpa ambang → error", regulationErrors({ ...reg2, formasi: [reg2.formasi[1]] }).length > 0 && regulationErrors({ ...reg2, formasi: [reg2.formasi[0], reg2.formasi[1], { ...reg2.formasi[1], name: "Lain" }] }).some((e: string) => e.includes("dipakai lebih dari sekali")) && regulationErrors({ ...reg2, formasi: [reg2.formasi[0], { ...reg2.formasi[2], minTotal: null }] }).some((e: string) => e.includes("minimal satu ambang")))
check("Regulasi: komposisi 0 / total > 200 / durasi 0 → error", regulationErrors({ ...reg2, composition: { TWK: 0, TIU: 35, TKP: 45 } }).length > 0 && regulationErrors({ ...reg2, composition: { TWK: 100, TIU: 100, TKP: 1 } }).some((e: string) => e.includes("200")) && regulationErrors({ ...reg2, durationMinutes: 0 }).length > 0)
check("parseRegulation: JSON rusak / tidak sah → bawaan", parseRegulation({ composition: { TWK: -1 } }) === DEFAULT_REGULATION && parseRegulation(null) === DEFAULT_REGULATION && parseRegulation("x") === DEFAULT_REGULATION)
check("normalizeRegulation: angka teks & ambang kosong → number/null", (() => { const n = normalizeRegulation({ ...reg2, durationMinutes: "90", formasi: [{ ...reg2.formasi[0], passing: { TWK: "60", TIU: "", TKP: null } }] }); return n.durationMinutes === 90 && n.formasi[0].passing.TWK === 60 && n.formasi[0].passing.TIU === null })())
check("formasiOf: kode dikenal / tidak dikenal → formasi pertama", formasiOf(reg2, "cumlaude").name === "Formasi Cumlaude" && formasiOf(reg2, "hilang").key === "umum" && formasiOf(reg2, null).key === "umum")
skd = computeSkd(paket, sc, formasiOf(reg2, "cumlaude"))
check("Formasi Cumlaude (TIU ≥ 85): TIU 80 → TIDAK LULUS, snapshot ambang tersimpan", !skd.passTIU && !skd.passed && skd.formasi === "Formasi Cumlaude" && skd.threshold.TIU === 85 && skd.maxPer.TKP === 225, skd)
skd = computeSkd(paket, sc, formasiOf(reg2, "khusus"))
check("Formasi tanpa ambang subtes + total ≥ 300: total 311 → LULUS", skd.passTWK && skd.passTIU && skd.passTKP && skd.passTotal === true && skd.passed, skd)
skd = computeSkd(paket, { ...sc, TWK0: 0, TWK1: 0, TWK2: 0 }, formasiOf(reg2, "khusus"))
check("Formasi total ≥ 300: total 296 → TIDAK LULUS (passTotal false)", skd.total === 296 && skd.passTotal === false && !skd.passed, skd)

// ---- Login: kupon (Mode 2) & verifikasi admin (Mode 1) ----
const { generateCouponCode, normalizeCouponCode, couponState, COUPON_ALPHABET } = await import(src("auth/coupon.ts"))
const { accountBlock } = await import(src("auth/approval.ts"))
const codes = Array.from({ length: 2000 }, () => generateCouponCode())
check("Kupon: format XXXXX-XXXXX, alfabet tanpa 0/O/1/I/L", codes.every((c: string) => /^[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(c) && !/[01OIL]/.test(c)) && !/[01OIL]/.test(COUPON_ALPHABET))
check("Kupon: 2000 kode acak tanpa duplikat", new Set(codes).size === codes.length)
check("Kupon: normalisasi masukan (huruf kecil, spasi, tanpa tanda hubung)", normalizeCouponCode(" abcde fghjk ") === "ABCDE-FGHJK" && normalizeCouponCode("ABCDEFGHJK") === "ABCDE-FGHJK")
check("Kupon: masukan tidak sah → null (karakter ambigu/panjang salah)", normalizeCouponCode("ABCDE-FGHJ0") === null && normalizeCouponCode("ABC") === null && normalizeCouponCode(null) === null)
const { customCodeError, normalizeCustomCode, couponLookupCandidates, isGeneratedCode } = await import(src("auth/coupon.ts"))
check("Kupon custom: huruf saja / angka saja / campuran sah", customCodeError("TRYOUT") === null && customCodeError("123456") === null && customCodeError("ANDI_2026-X") === null)
check("Kupon custom: terlalu pendek/panjang, karakter aneh, diawali tanda → error", !!customCodeError("ABC") && !!customCodeError("A".repeat(41)) && !!customCodeError("KODE!") && !!customCodeError("-KODE") && !!customCodeError("KODE_"))
check("Kupon custom: dinormalisasi huruf besar tanpa spasi", normalizeCustomCode(" tryout cpns ") === "TRYOUTCPNS")
check("Kupon: kandidat pencarian (custom apa adanya + format acak)", JSON.stringify(couponLookupCandidates("andi2026")) === JSON.stringify(["ANDI2026"]) && couponLookupCandidates("abcde fghjk").includes("ABCDE-FGHJK") && couponLookupCandidates("x!").length === 0)
check("Kupon: bedakan kode acak sistem vs custom", isGeneratedCode(generateCouponCode()) && !isGeneratedCode("TRYOUT2026") && !isGeneratedCode("ABCDE-FGHJ0"))
const PAST2 = new Date(Date.now() - 1000), FUT2 = new Date(Date.now() + 86_400_000)
check("Kupon: status belum dipakai / dipakai / kedaluwarsa / nonaktif", couponState({ isActive: true, expiresAt: FUT2, userId: null }) === "unused" && couponState({ isActive: true, expiresAt: null, userId: "u" }) === "used" && couponState({ isActive: true, expiresAt: PAST2, userId: "u" }) === "expired" && couponState({ isActive: false, expiresAt: null, userId: null }) === "inactive")
check("Verifikasi: peserta belum disetujui → pending (bila diwajibkan)", accountBlock({ role: "PESERTA", approvedAt: null, accessUntil: null }, true) === "pending" && accountBlock({ role: "PESERTA", approvedAt: null, accessUntil: null }, false) === null)
check("Verifikasi: staf tidak pernah tertahan; peserta disetujui lolos", accountBlock({ role: "DOSEN", approvedAt: null, accessUntil: null }, true) === null && accountBlock({ role: "PESERTA", approvedAt: new Date(), accessUntil: null }, true) === null)
check("Verifikasi: masa akses (kupon) habis → expired", accountBlock({ role: "PESERTA", approvedAt: new Date(), accessUntil: PAST2 }, true) === "expired" && accountBlock({ role: "PESERTA", approvedAt: new Date(), accessUntil: FUT2 }, true) === null)

// ---- Tata letak SKD: blok subtes tetap ----
const mixed2 = [{ id: "k1", subtes: "TKP" }, { id: "w1", subtes: "TWK" }, { id: "i1", subtes: "TIU" }, { id: "w2", subtes: "TWK" }, { id: "k2", subtes: "TKP" }]
check("SKD layout: urutkan TWK → TIU → TKP (stabil)", orderBySubtes(mixed2).map((q: { id: string }) => q.id).join() === "w1,w2,i1,k1,k2")
const sh = shuffleWithinSubtes(mixed2, () => 0)
check("SKD layout: acak hanya di dalam blok", sh.slice(0, 2).every((id: string) => id.startsWith("w")) && sh[2] === "i1" && sh.slice(3).every((id: string) => id.startsWith("k")), sh)
const lay = buildLayout(mixed2.map((q) => ({ ...q, options: null })), { shuffleQuestions: true, shuffleOptions: false, scoringMode: "SKD_CPNS" }, () => 0.5)
check("buildLayout mode SKD_CPNS memakai blok subtes", lay.questions.slice(0, 2).every((id: string) => id.startsWith("w")) && lay.questions[2] === "i1")

// ---- Bobot TKP ----
check("Bobot TKP: parse 'A:5|B:4|C:3|D:2|E:1'", JSON.stringify(parseTkpWeights("A:5|B:4|C:3|D:2|E:1")) === JSON.stringify({ a: 5, b: 4, c: 3, d: 2, e: 1 }) && parseTkpWeights("B") === null)
check("Bobot TKP: nilai berulang → error", !!tkpWeightsError({ a: 5, b: 5, c: 3, d: 2, e: 1 }, ["a", "b", "c", "d", "e"]))
check("Bobot TKP: di luar 1–5 / bukan 5 opsi → error", !!tkpWeightsError({ a: 6, b: 4, c: 3, d: 2, e: 1 }, ["a", "b", "c", "d", "e"]) && !!tkpWeightsError({ a: 2, b: 1 }, ["a", "b"]))

// ---- Impor Excel/editor (buildQuestion) ----
const opts5 = ["Satu", "Dua", "Tiga", "Empat", "Lima"]
let bq = buildQuestion({ type: "PG_TKP", subtes: "TKP", prompt: "Situasi kerja TKP?", options: opts5, key: "A:1|B:3|C:5|D:4|E:2", pembahasan: "C paling tepat." })
check("Impor PG_TKP: bobot → answerKey.scores, subtes TKP, poin 5, pembahasan", bq.question?.type === "PG_TKP" && bq.question.answerKey.scores.c === 5 && bq.question.points === 5 && bq.question.subtes === "TKP" && bq.question.pembahasan === "C paling tepat.", bq)
bq = buildQuestion({ type: "", prompt: "Situasi kerja TKP?", options: opts5, key: "A:1|B:3|C:5|D:4|E:2" })
check("Impor: jenis kosong + kunci bobot → otomatis PG_TKP & subtes TKP", bq.question?.type === "PG_TKP" && bq.question.subtes === "TKP", bq)
bq = buildQuestion({ type: "PG", subtes: "TWK", prompt: "Soal TWK apa ya?", options: opts5, key: "B" })
check("Impor PG bersubtes: poin kosong = 5", bq.question?.points === 5 && bq.question.subtes === "TWK", bq)
check("Impor: TKP berjenis PG biasa → ditolak", !!buildQuestion({ type: "PG", subtes: "TKP", prompt: "Situasi kerja TKP?", options: opts5, key: "B" }).error)
check("Impor: bobot TKP berulang → ditolak", !!buildQuestion({ type: "PG_TKP", prompt: "Situasi kerja TKP?", options: opts5, key: "A:5|B:5|C:3|D:2|E:1" }).error)
check("Impor: subtes tidak dikenal → ditolak", !!buildQuestion({ type: "PG", subtes: "SKB", prompt: "Soal apa ini ya?", options: opts5, key: "A" }).error)
check("Impor: templat lama tanpa Subtes/Pembahasan tetap terbaca", buildQuestion({ type: "PG", prompt: "Ibukota Indonesia?", options: ["Bandung", "Jakarta"], key: "B" }).question?.points === 1)

// ---- Revalidasi pratinjau (anti-manipulasi) ----
const tkpOk = buildQuestion({ type: "PG_TKP", prompt: "Situasi kerja TKP?", options: opts5, key: "A:1|B:3|C:5|D:4|E:2" }).question
check("Revalidasi PG_TKP utuh lolos", !!revalidateImported(tkpOk).question)
check("Revalidasi PG_TKP: bobot dimanipulasi jadi semua 5 → ditolak", !!revalidateImported({ ...tkpOk, answerKey: { scores: { a: 5, b: 5, c: 5, d: 5, e: 5 } } }).error)
check("Revalidasi PG_TKP: bobot string/objek → ditolak", !!revalidateImported({ ...tkpOk, answerKey: { scores: { a: "5", b: {}, c: 3, d: 2, e: 1 } } }).error)
check("Revalidasi: subtes palsu dari klien diabaikan/ditolak", !!revalidateImported({ ...tkpOk, subtes: "TWK" }).error)

// ---- Impor teks/Word CPNS ----
const wordCpns = `1. Soal TKP tentang AI di kantor?
A. satu
B. dua
C. tiga
D. empat
E. lima
Kunci: A:1|B:3|C:5|D:4|E:2
Subtes: TKP
Pembahasan: Baris pertama pembahasan.

Paragraf kedua pembahasan.

2. Soal TIU deret 2, 4, 8, ...?
A. 10
*B. 16
C. 12
D. 14
E. 18
Subtes: TIU
Topik: Deret`
r = parseQuestionImport(wordCpns)
check("Word CPNS: 2 soal (pembahasan multi-paragraf tidak memecah soal)", r.questions.length === 2 && r.errors.length === 0, r)
check("Word CPNS: soal 1 PG_TKP bobot C=5 + pembahasan 2 paragraf", r.questions[0]?.type === "PG_TKP" && r.questions[0].answerKey.scores.c === 5 && r.questions[0].pembahasan.includes("Paragraf kedua"), r.questions[0])
check("Word CPNS: soal 2 PG TIU kunci B, poin 5", r.questions[1]?.type === "MULTIPLE_CHOICE" && r.questions[1].answerKey.optionId === "b" && r.questions[1].subtes === "TIU" && r.questions[1].points === 5, r.questions[1])
const svgImport = `1. Perhatikan gambar:
<svg viewBox="0 0 10 10">
  <rect x="1" y="1" width="8" height="8"/>
</svg>
Bentuk apakah itu?
A. Persegi
B. Lingkaran
Kunci: A`
r = parseQuestionImport(svgImport)
check("Word: <svg> multi-baris tetap di dalam pertanyaan", r.questions.length === 1 && r.questions[0].prompt.includes("<rect") && r.questions[0].prompt.includes("Bentuk apakah"), r)

// ---- Sanitizer SVG ----
const evil = `Teks <svg viewBox="0 0 10 10" onload="alert(1)"><script>alert(2)</script><rect x="1" y="1" width="5" height="5" onclick="x()" style="fill:red"/><a href="javascript:alert(3)"><circle r="2"/></a><foreignObject><div>hai</div></foreignObject><image href="http://evil/x.png"/><use href="#a"/><rect fill="url(http://evil/p)"/><rect fill="url(#ok)"/></svg> akhir`
const clean = sanitizeRichText(evil)
check("SVG: script, on*, style, a/href, foreignObject, image, use dibuang", !/script|onload|onclick|style=|href|foreignObject|<image|<use|<a[\s>]|alert/i.test(clean), clean)
check("SVG: bentuk dasar & url(#id) internal dipertahankan, url eksternal dinetralkan", clean.includes("<rect") && clean.includes('fill="url(#ok)"') && !clean.includes("evil"), clean)
check("SVG: teks di luar SVG tidak diubah", clean.startsWith("Teks ") && clean.endsWith(" akhir"))
check("SVG: case-sensitive viewBox dipertahankan + role img", /<svg[^>]*viewBox="0 0 10 10"/.test(clean) && /role="img"/.test(clean), clean)
check("SVG: width/height tetap diganti → responsif via viewBox", /<svg[^>]*viewBox="0 0 300 100"[^>]*width="300"/.test(sanitizeRichText('<svg width="300" height="100"><rect width="1" height="1"/></svg>')))
check("SVG: tag SCRIPT huruf besar juga dibuang", !/script|alert/i.test(sanitizeRichText('<svg viewBox="0 0 1 1"><SCRIPT>alert(1)</SCRIPT></svg>')))
check("SVG: elemen svg bersarang/blok rusak tidak lolos sebagai HTML", !sanitizeRichText('<svg viewBox="0 0 1 1"><img src=x onerror=alert(1)></svg>').includes("onerror"))
check("Rich text: split teks/SVG & plainText", splitRich('a<svg viewBox="0 0 1 1"></svg>b').length === 3 && plainText('a <svg viewBox="0 0 1 1"><rect/></svg> b') === "a [gambar] b")

// ---- Validasi paket seeder 110 soal (semua paket) ----
type SeedItem = { subtes: string; topic: string; prompt: string; options: string[]; key?: string; scores?: number[]; pembahasan: string; difficulty: number }
const SEED_PACKAGES: [string, string][] = [
  ["Paket 1", "../prisma/seeds/"],
  ["Paket 2", "../prisma/seeds/paket2/"],
]
const allPrompts = new Map<string, string>()
for (const [label, dir] of SEED_PACKAGES) {
  const TWK: SeedItem[] = (await import(new URL(dir + "seed-twk.ts", import.meta.url).href)).TWK_QUESTIONS
  const TIU: SeedItem[] = (await import(new URL(dir + "seed-tiu.ts", import.meta.url).href)).TIU_QUESTIONS
  const TKP: SeedItem[] = (await import(new URL(dir + "seed-tkp.ts", import.meta.url).href)).TKP_QUESTIONS
  check(`Seeder ${label}: 30 TWK + 35 TIU + 45 TKP`, TWK.length === 30 && TIU.length === 35 && TKP.length === 45, [TWK.length, TIU.length, TKP.length])
  const seedErrors: string[] = []
  for (const [i, s] of [...TWK, ...TIU, ...TKP].entries()) {
    const key = s.subtes === "TKP" ? s.scores!.map((v, j) => `${String.fromCharCode(65 + j)}:${v}`).join("|") : s.key!
    const b = buildQuestion({ type: s.subtes === "TKP" ? "PG_TKP" : "PG", subtes: s.subtes, prompt: s.prompt, options: s.options, key, pembahasan: s.pembahasan, topic: s.topic, difficulty: s.difficulty })
    if (b.error) seedErrors.push(`#${i + 1} ${s.topic}: ${b.error}`)
    else if (s.prompt.includes("<svg") && sanitizeRichText(s.prompt) !== b.question.prompt) seedErrors.push(`#${i + 1}: SVG berubah saat sanitasi ulang`)
    else if (!s.pembahasan || s.pembahasan.length < 20) seedErrors.push(`#${i + 1}: pembahasan kosong`)
    // Soal bank dicocokkan seeder lewat teks pertanyaan → wajib unik di semua paket.
    const dup = allPrompts.get(s.prompt)
    if (dup) seedErrors.push(`#${i + 1}: teks pertanyaan sama dengan soal di ${dup}`)
    allPrompts.set(s.prompt, label)
  }
  check(`Seeder ${label}: seluruh 110 soal lolos validasi impor (5 opsi, kunci/bobot sah, pembahasan ada, tanpa duplikat)`, seedErrors.length === 0, seedErrors)
  const figural = TIU.filter((q) => q.topic.startsWith("Figural"))
  check(`Seeder ${label} TIU: 9 soal figural ber-SVG (3 di antaranya matriks 3×3)`, figural.length === 9 && figural.every((q) => q.prompt.includes("<svg") || q.options.some((o) => o.includes("<svg"))) && figural.filter((q) => q.topic.includes("Matriks")).length === 3)
  const svgDropped = figural.flatMap((q) => [q.prompt, ...q.options]).filter((t) => t.includes("<svg") && (sanitizeRichText(t).match(/<svg/g) ?? []).length !== (t.match(/<svg/g) ?? []).length)
  check(`Seeder ${label} TIU: tidak ada SVG figural yang dibuang sanitizer`, svgDropped.length === 0, svgDropped.length)
  check(`Seeder ${label} TIU: tanpa analogi kata model lama`, !TIU.some((q) => /analogi kata/i.test(q.topic) || /\w+\s*:\s*\w+\s*=\s*\w+\s*:\s*\.\.\./.test(q.prompt)))
  const pos5 = TKP.map((q) => q.scores!.indexOf(5))
  check(`Seeder ${label} TKP: posisi opsi skor 5 tersebar di A–E`, [0, 1, 2, 3, 4].every((p) => pos5.filter((x) => x === p).length >= 5), pos5)
  check(`Seeder ${label} TKP: ≥ 8 soal Adaptasi TIK`, TKP.filter((q) => q.topic.startsWith("Adaptasi TIK")).length >= 8)
  const keys = [...TWK, ...TIU].map((q) => q.key)
  check(`Seeder ${label} TWK/TIU: kunci tersebar di A–E`, ["A", "B", "C", "D", "E"].every((k) => keys.filter((x) => x === k).length >= 10), keys.join(""))
}

// ---- Bagikan kupon: tautan login (#kode=), baca kembali, pesan ----
{
  const { couponSharePath, couponCodeFromHash, couponShareText } = await import(src("auth/coupon.ts"))
  const path = couponSharePath("ABCDE-FGHJK")
  check("Bagikan kupon: kode di fragmen (#), bukan query (tidak terkirim ke server)", path === "/login?mode=kupon#kode=ABCDE-FGHJK" && !path.split("#")[0].includes("ABCDE"), path)
  check("Bagikan kupon: kode dari tautan dibaca kembali & dinormalisasi", couponCodeFromHash("#kode=ABCDE-FGHJK") === "ABCDE-FGHJK" && couponCodeFromHash("#kode=andi2026") === "ANDI2026" && couponCodeFromHash(new URL("https://x" + couponSharePath("TRY_OUT-1")).hash) === "TRY_OUT-1")
  check("Bagikan kupon: fragmen kosong/rusak/tanpa kode → null", couponCodeFromHash("") === null && couponCodeFromHash("#kode=") === null && couponCodeFromHash("#kode=%E0%A4%A") === null && couponCodeFromHash("#lain=ABCDE-FGHJK") === null && couponCodeFromHash("#kode=x!") === null)
  const msg = couponShareText({ appName: "SmartCAT", code: "ABCDE-FGHJK", url: "https://x/login?mode=kupon#kode=ABCDE-FGHJK", expiresAt: new Date("2027-01-01T00:00:00Z"), formatDate: () => "1 Jan 2027" })
  check("Bagikan kupon: pesan memuat kode, tautan, masa berlaku, isi nama", msg.includes("ABCDE-FGHJK") && msg.includes("https://x/login") && msg.includes("1 Jan 2027") && msg.includes("nama lengkap"), msg)
  check("Bagikan kupon: pesan kupon terpakai = masuk kembali", couponShareText({ appName: "S", code: "K", url: "u", used: true }).includes("masuk kembali"))
}

console.log(`\n${pass} lulus, ${fail} gagal`)
if (fail) process.exit(1)
