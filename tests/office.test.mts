// Uji pulang-pergi Office: templat Excel/Word yang dibuat aplikasi harus terbaca kembali
// tanpa error, dan berkas rusak ditolak dengan pesan jelas.
// Jalankan: npx tsx --conditions=react-server tests/office.test.mts
import ExcelJS from "exceljs"
const office = await import(new URL("../src/lib/exam/office.ts", import.meta.url).href)

let pass = 0, fail = 0
const check = (n: string, ok: boolean, x: unknown = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${n}${!ok ? "  — " + JSON.stringify(x).slice(0, 400) : ""}`) }
const ab = (b: Buffer) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer

const xlsx: Buffer = await office.buildExcelTemplate()
let r = await office.parseExcel(ab(xlsx))
check("Templat Excel → 5 soal contoh terbaca tanpa error", r.questions.length === 5 && r.errors.length === 0, r)
check("Excel: jenis PG/PG/PG_TKP/BS/Esai sesuai urutan", r.questions.map((q: { type: string }) => q.type).join() === "MULTIPLE_CHOICE,MULTIPLE_CHOICE,PG_TKP,TRUE_FALSE,ESSAY", r.questions.map((q: { type: string }) => q.type))
check("Excel: TWK kunci D + pembahasan, poin bawaan 5", r.questions[0].subtes === "TWK" && r.questions[0].answerKey.optionId === "d" && r.questions[0].points === 5 && !!r.questions[0].pembahasan, r.questions[0])
check("Excel: TIU 5 pilihan, kunci D, kesulitan Mudah", r.questions[1].subtes === "TIU" && r.questions[1].options.length === 5 && r.questions[1].answerKey.optionId === "d" && r.questions[1].difficulty === 1, r.questions[1])
check("Excel: PG_TKP bobot C=5, A=1, subtes TKP", r.questions[2].subtes === "TKP" && r.questions[2].answerKey.scores.c === 5 && r.questions[2].answerKey.scores.a === 1, r.questions[2])
check("Excel: soal umum tanpa subtes tetap poin 1/10", r.questions[3].subtes === null && r.questions[3].points === 1 && r.questions[4].points === 10)

// Excel buatan pengguna: baris salah dilaporkan dengan nomor barisnya.
const wb = new ExcelJS.Workbook()
const ws = wb.addWorksheet("Soal")
ws.addRow(["Jenis", "Pertanyaan", "A", "B", "C", "D", "E", "F", "Kunci", "Poin", "Topik", "Kesulitan"])
ws.addRow(["PG", "Soal valid pertama?", "x", "y", "", "", "", "", "A", 1, "", ""])
ws.addRow(["PG", "Soal tanpa kunci?", "x", "y", "", "", "", "", "", 1, "", ""])
ws.addRow([])
ws.addRow(["Esai", "Esai valid kedua apa?", "", "", "", "", "", "", "", 4, "", "Sulit"])
r = await office.parseExcel(ab(Buffer.from(await wb.xlsx.writeBuffer())))
check("Excel pengguna: 2 valid, 1 error 'Baris 3', baris kosong dilewati", r.questions.length === 2 && r.errors.length === 1 && r.errors[0].startsWith("Baris 3"), r)

const docx: Buffer = await office.buildWordTemplate()
r = await office.parseWord(ab(docx))
check("Templat Word → 5 soal contoh, petunjuk diabaikan", r.questions.length === 5 && r.errors.length === 0, r)
check("Word: TWK kunci E (tanda *), topik, subtes & pembahasan terbaca", r.questions[0].answerKey.optionId === "e" && r.questions[0].topic === "Integritas" && r.questions[0].subtes === "TWK" && r.questions[0].pembahasan?.includes("KPK"), r.questions[0])
check("Word: TIU kunci C via baris Kunci; TKP bobot B=5", r.questions[1].answerKey.optionId === "c" && r.questions[1].subtes === "TIU" && r.questions[2].type === "PG_TKP" && r.questions[2].answerKey.scores.b === 5, r.questions.slice(1, 3))

r = await office.parseExcel(ab(Buffer.from("bukan excel")))
check("Berkas rusak (.xlsx palsu) → pesan jelas", r.questions.length === 0 && /bukan Excel/.test(r.errors[0]), r)
r = await office.parseWord(ab(Buffer.from("bukan word")))
check("Berkas rusak (.docx palsu) → pesan jelas", r.questions.length === 0 && /bukan Word/.test(r.errors[0]), r)

console.log(`\n${pass} lulus, ${fail} gagal`)
if (fail) process.exit(1)
