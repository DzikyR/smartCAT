# CLAUDE.md — SmartCAT

**SmartCAT** — *Platform Simulasi CAT SKD CPNS 2026*. Hasil rebranding & perluasan dari **SmartTest** (CBT kampus,
sumber asli di `../smarttest`). Prinsip utama: **memperluas, bukan mengganti** — fitur SmartTest (kelas, tugas,
sesi publik, pengamanan SEB, monitoring) tetap berjalan; fitur CPNS ditambahkan di atasnya.

> Status (Desember 2026): Tahap 1–4 selesai — rebranding, skema & penilaian SKD, UI CAT + SVG, hasil/pembahasan,
> impor Excel/Word CPNS, AI Generator, seeder 2 paket × 110 soal. Uji: unit 166 · office 12 · e2e SKD 69 · e2e SmartTest 260. Fitur admin: Regulasi SKD, Pengaturan AI (Claude/Gemini/API kompatibel OpenAI), Kupon Login, verifikasi akun.

## Perintah

```bash
npm install              # juga prisma generate
npm run dev              # http://localhost:3000
npm run build            # wajib lolos sebelum selesai
npm run test:unit        # tsx tests/unit.mts — uji fungsi murni (impor, penilaian, layout, SKD)
npm run lint
npm run db:migrate       # prisma migrate dev (buat migrasi baru)
npm run db:seed          # data contoh + akun demo (password di .akun-demo.txt)
npm run seed:cpns2026    # 110 soal SKD + preset "Tryout SKD CPNS 2026 - Paket 1"
npm run seed:cpns2026:p2 # Paket 2 (110 soal berbeda) — "Tryout SKD CPNS 2026 - Paket 2"
```

Windows/Laragon, PostgreSQL. `.env` berisi `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`, dan
`ANTHROPIC_API_KEY` / `GEMINI_API_KEY` (AI generator; salah satu cukup).

Uji HTTP: `npm run build && MAIL_TRANSPORT=file npm start -- -p 3123`, lalu `node tests/e2e-skd.test.cjs` dan
`node tests/e2e.test.cjs` (butuh `db:seed` + `seed:cpns2026`; `.akun-demo.txt` berisi password akun demo).
AI opsional: `AI_PROVIDER`, `ANTHROPIC_MODEL` (bawaan `claude-opus-5-5`), `GEMINI_MODEL` (bawaan `gemini-2.5-flash`).

## Teknologi

Next.js 16 (App Router, Server Actions, `cacheComponents`) · React 19 · Prisma 7 (`prisma-client` generator →
`src/generated/prisma`, adapter `pg`) · NextAuth v5 · Tailwind CSS 4 + shadcn (`@base-ui/react`) · ExcelJS · Mammoth
· docx · zod 4 · sonner.

## Peta Kode

| Area | Lokasi |
|---|---|
| Skema DB | `prisma/schema.prisma`, migrasi di `prisma/migrations/` |
| Penilaian (murni) | `src/lib/exam/grading.ts` — `autoGradeQuiz`, `quizPercent` |
| Aturan SKD (murni) | `src/lib/exam/skd.ts` — komposisi, ambang batas, rekap per subtes |
| Finalisasi percobaan | `src/lib/exam/attempt.ts` — `finalizeAttempt` (satu-satunya jalur penilaian otomatis) |
| Tata letak acak | `src/lib/exam/layout.ts` (id opsi a–f tidak pernah berubah → kunci aman diacak) |
| Impor teks/Word | `src/lib/exam/import.ts` — `parseQuestionImport` |
| Impor Excel & templat | `src/lib/exam/office.ts` |
| Validasi soal terstruktur | `src/lib/exam/question-build.ts` — `buildQuestion`, `revalidateImported` |
| Validasi form soal | `src/lib/exam/question-input.ts` |
| Cache soal ujian (tanpa kunci) | `src/lib/exam/question-cache.ts` |
| Lembar ujian CBT | `src/app/(app)/ujian/[id]/exam-runner.tsx` |
| Halaman ujian peserta | `src/app/(app)/ujian/[id]/page.tsx` |
| Hasil peserta | `src/app/(app)/hasil/` + `hasil/[attemptId]` (hasil SKD & pembahasan) |
| Bank soal & impor | `src/app/(app)/bank-soal/` (`impor/import-wizard.tsx`, `actions.ts`, `templat/[format]`) |
| AI generator | `src/lib/ai/` (kisi-kisi, prompt, generate) + `src/app/(app)/bank-soal/ai/` |
| Pratinjau impor (Jalur 1 & 2) | `src/app/(app)/bank-soal/impor/import-preview.tsx` |
| Render soal (teks + SVG) | `src/components/question/rich-content.tsx`, sanitasi di `src/lib/exam/svg.ts` |
| Regulasi SKD (admin) | `src/lib/exam/regulation.ts` (loader) + `src/app/(app)/admin/regulasi/` — site_settings `skd.regulation` |
| Pengaturan AI (Super Admin) | `src/lib/ai/config.ts`, `src/lib/crypto/secret.ts` (AES-256-GCM) + `src/app/(app)/admin/ai/` — site_settings `ai.config` |
| Login Mode 1 (verifikasi admin) | `src/lib/auth/approval.ts` (murni) — dipakai `auth.ts`, `account.ts` (Google), `public-actions.ts` (daftar), DAL; panel di `admin/pengguna` |
| Login Mode 2 (kupon) | `src/lib/auth/coupon.ts` (murni), `coupon-login.ts` (penukaran), provider `coupon` di `auth.ts`, `admin/kupon/`, `app/login/login-modes.tsx` |
| Kontrol fitur | `src/lib/features/registry.ts` (kunci fitur, mis. `bank-soal.impor`) |
| Teks/branding | `src/content/texts.ts`, `src/components/shell/logo.tsx`, `src/app/layout.tsx` |

Role: `SUPER_ADMIN` · `ADMIN` · `DOSEN` (label tampilan "Pengajar") · `PESERTA`.

## Aturan Keamanan (jangan dilanggar)

1. `answerKey` (termasuk skor TKP per opsi) **tidak pernah** dikirim ke klien selama ujian. `question-cache.ts`
   hanya memilih `id, type, prompt, options, points` (+ `subtes`). Skor TKP disimpan di `answerKey`, bukan di `options`.
2. Data pratinjau impor/AI dari browser **tidak dipercaya** → selalu `revalidateImported` di server sebelum simpan.
3. HTML mentah dilarang. Satu-satunya pengecualian: blok `<svg>…</svg>` yang sudah melewati sanitizer allowlist
   (tanpa `script`, `foreignObject`, `on*`, `href` eksternal, `style` berisi `url(`). Sanitasi saat simpan **dan** saat render.
4. Pembahasan & kunci hanya tampil setelah percobaan dikumpulkan dan pengelola mengizinkan (`showScore` + `showReview`).
5. CSP di `next.config.ts` tetap `'self'`; panggilan AI hanya dari server (Server Action), kunci API tidak ke klien.

## Konvensi

- Bahasa UI & komentar: Bahasa Indonesia. Pesan error ramah pengguna.
- Server Action mengembalikan `ActionResult` (`ok()` / `fail()` dari `src/lib/action-result.ts`).
- Logika penilaian/impor/SKD ditulis sebagai **fungsi murni** dan diuji di `tests/unit.mts`.
- Perubahan skema: tambah kolom nullable / berdefault agar data lama tetap sah; jangan hapus kolom lama.
- Soal ujian (`ExamQuestion`) adalah **snapshot** dari bank: setiap kolom baru di `Question` (subtes, pembahasan)
  harus ikut disalin di semua jalur bank → ujian.

## Model Soal CPNS

| Jenis (`QuestionType`) | Kode impor | Subtes | Penilaian |
|---|---|---|---|
| `MULTIPLE_CHOICE` | `PG` | TWK, TIU | Benar = **5**, salah/kosong = **0** (`points` = 5) |
| `PG_TKP` | `PG_TKP` / `TKP` | TKP | Skor opsi terpilih **1–5**, kosong = **0** (`points` = 5 = maks) |

- `Question.subtes` / `ExamQuestion.subtes`: enum `Subtes { TWK TIU TKP }`, nullable (soal non-CPNS = null).
- `Question.pembahasan` / `ExamQuestion.pembahasan`: `String?` (boleh memuat `<svg>`).
- `PG_TKP`: `options = [{id:"a",text}..{id:"e",text}]` (tepat 5 opsi), `answerKey = { scores: { a:5, b:4, c:3, d:2, e:1 } }`.
  Skor bulat 1–5 dan **tidak boleh berulang** (permutasi 1..5).
- `MULTIPLE_CHOICE` CPNS: 5 opsi (A–E), `answerKey = { optionId }`.

## Aturan Ujian SKD CPNS 2026

Sumber yang dipakai proyek: KepmenPANRB No. 674 Tahun 2026 (Formasi Umum) — nilai di bawah adalah konstanta di
`src/lib/exam/skd.ts`; ubah di satu tempat itu bila regulasi berubah.

| Subtes | No. soal | Jumlah | Skor maks | Nilai Ambang Batas |
|---|---|---|---|---|
| TWK | 1–30 | 30 | 150 | **≥ 65** |
| TIU | 31–65 | 35 | 175 | **≥ 80** |
| TKP | 66–110 | 45 | 225 | **≥ 166** |
| **Total** | | **110** | **550** | lulus = ketiga ambang terpenuhi |

- Durasi **100 menit**, **1 soal per halaman**, kumpul otomatis saat waktu habis.
- `Exam.scoringMode = SKD_CPNS`: urutan blok subtes tetap (TWK → TIU → TKP); pengacakan soal hanya **di dalam**
  blok subtes agar rentang nomor tidak berubah. Opsi boleh diacak.
- `Attempt.skdResult` (JSON): `{ TWK, TIU, TKP, total, passTWK, passTIU, passTKP, passed }`.
  `Attempt.score` tetap 0–100 (= total/550×100) agar rekap/gradebook lama tetap kompatibel.
- Hasil peserta: skor per subtes, status tiap ambang batas, status akhir **LULUS / TIDAK LULUS**, total SKD,
  dan pembahasan (kunci TWK/TIU + rincian poin 1–5 tiap opsi TKP + jawaban peserta).

## Format Impor

**Excel** — kolom: `Jenis | Subtes | Pertanyaan | A | B | C | D | E | F | Kunci | Poin | Topik | Kesulitan | Pembahasan`
- `PG`: Kunci = huruf (`B`). `PG_TKP`: Kunci = bobot `A:5|B:4|C:3|D:2|E:1`. Subtes: `TWK`/`TIU`/`TKP` (opsional untuk non-CPNS).
- Kolom `Subtes` & `Pembahasan` opsional → templat lama SmartTest tetap terbaca.
- Poin kosong pada soal bersubtes → 5.

**Word / teks** — baris meta tambahan:
```
66. Atasan meminta Anda memakai aplikasi AI untuk merangkum laporan ...
A. Menolak karena ...
B. ...
C. ...
D. ...
E. ...
Subtes: TKP
Kunci: A:1|B:3|C:5|D:4|E:2      ← format bobot → otomatis PG_TKP
Topik: Adaptasi TIK
Pembahasan: Opsi C paling tepat karena ...
```
- `Pembahasan:` boleh multi-baris sampai soal berikutnya (baris bernomor).
- `<svg>…</svg>` boleh ada di pertanyaan, opsi, atau pembahasan (satu blok utuh, boleh multi-baris).

## Kisi-Kisi SKD CPNS 2026 (acuan AI, seeder, dan penulis soal)

Semua soal **HOTS** (analisis/evaluasi, studi kasus kontekstual), 5 opsi A–E, satu kunci (TWK/TIU) atau bobot 1–5
unik (TKP), **disertai pembahasan**. Hindari soal hafalan murni dan duplikasi.

**TWK — 30 soal**
- Nasionalisme · Integritas · Bela Negara
- **Empat Konsensus Kebangsaan**: Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika
- **Bahasa Indonesia**: penalaran bacaan, kalimat efektif, **EYD Edisi V**

**TIU — 35 soal**
- *Verbal*: Silogisme · **Penalaran Induktif** (pengganti analogi kata — **DILARANG** membuat soal analogi kata
  model lama "A : B = C : …") · Penalaran Analitis
- *Numerik*: Berhitung cepat · Deret angka · **Perbandingan Kuantitatif** (2 atau 3 variabel/data, opsi baku
  P>Q / P<Q / P=Q / tidak dapat ditentukan, atau versi 3 data) · Soal cerita
- *Figural*: Analogi gambar · Ketidaksamaan / serial gambar · **Penalaran Matriks 3×3** — gambar wajib
  `<svg>` inline yang akurat: `viewBox` wajib, tanpa `width/height` tetap, bentuk dasar (`rect`, `circle`,
  `polygon`, `line`, `path`, `g`), warna `currentColor`/hitam-putih agar terbaca di mode gelap,
  sel kosong ditandai "?". Pola harus bisa diverifikasi (rotasi, jumlah, arsiran, posisi).

**TKP — 45 soal** (bobot 1–5 per opsi, tiap nilai dipakai tepat sekali)
- Pelayanan Publik · Jejaring Kerja · Sosial Budaya · Profesionalisme · Anti Radikalisme
- **Adaptasi terhadap Perkembangan TIK**: pemanfaatan AI generatif di birokrasi (verifikasi keluaran, data
  pribadi), keamanan siber (phishing, kata sandi, kebocoran data), transformasi digital layanan (SPBE, layanan daring)
- Skor 5 = respons paling proaktif, berintegritas, solutif dan sesuai aturan; skor 1 = pasif/melanggar/menghindar.
  Jangan membuat opsi skor 5 selalu yang terpanjang atau selalu di posisi yang sama.

## AI Question Generator & Extractor

- Server Action di `src/app/(app)/bank-soal/ai/actions.ts`, provider di `src/lib/ai/` (Anthropic diutamakan bila
  `ANTHROPIC_API_KEY` ada, selain itu Gemini). Keluaran **structured JSON** sesuai skema zod yang sama dengan
  `ImportedQuestion` (+ `subtes`, `pembahasan`).
- Mode 1 *Ekstrak & Konversi*: teks mentah/contoh soal → diparafrase menjadi variasi HOTS baru (bukan salinan),
  melengkapi bobot TKP, pembahasan, dan `<svg>` untuk figural.
- Mode 2 *Generate dari Topik*: subtes + materi kisi-kisi + jumlah soal.
- Hasil **selalu** masuk layar Pratinjau Impor yang sama (`import-wizard`) → `revalidateImported` → simpan.
- Dibatasi fitur `bank-soal.ai` (registry), role pengelola soal, dan rate limit per pengguna.

## Seeder CPNS

`prisma/seeds/seed-twk.ts` (30) · `seed-tiu.ts` (35) · `seed-tkp.ts` (45) → `prisma/seed-cpns2026.ts` (orchestrator,
idempoten) membuat mata uji `SKD-CPNS`, soal bank bersubtes, dan ujian "Tryout SKD CPNS 2026 - Paket 1"
(110 soal berurutan, 100 menit, 1 soal/halaman, `scoringMode = SKD_CPNS`).

**Paket 2**: `prisma/seeds/paket2/` (struktur sama) → `npm run seed:cpns2026:p2`. Paket dipilih lewat argumen
(`tsx prisma/seed-cpns2026.ts 2`, daftar di `PACKAGES`). Pembangun SVG figural bersama ada di `prisma/seeds/svg.ts`.
Teks pertanyaan wajib unik di **semua** paket (soal bank dicocokkan lewat teks; dicek seeder & `tests/unit.mts`).

## Catatan penting

- `seed-tkp.ts` merotasi posisi opsi skor 5 (A→E) agar kunci tidak tertebak dari posisi; karena itu pembahasan TKP
  **tidak boleh menyebut huruf opsi** — tulis "Skor 5: …".
- Pencocokan teks HTML di uji e2e: React menyisipkan `<!-- -->` di antara potongan teks; buang dulu sebelum `includes`.
- `question-cache.ts` adalah satu-satunya jalur soal ke lembar ujian — kolom baru yang rahasia jangan ditambahkan ke `select`-nya.
- **Regulasi SKD** dapat diubah Super Admin/Admin (/admin/regulasi): dasar hukum, durasi, komposisi, dan formasi
  (ambang per subtes boleh null + skor total minimal). Kode harus membaca `getSkdRegulation()`, bukan konstanta
  `SKD_*` (itu hanya nilai bawaan). `computeSkd` menyimpan snapshot formasi/ambang/maks di `skdResult`; halaman hasil
  membaca snapshot itu. Formasi yang dipakai ujian tidak boleh dihapus.
- **API key AI** ditempel Super Admin di /admin/ai, dienkripsi dengan kunci turunan `AUTH_SECRET` (ganti AUTH_SECRET =
  kunci harus ditempel ulang). Prioritas: database → .env. Kunci utuh tidak pernah dikirim ke klien atau ditulis ke log.
- **Dua mode login**: (1) akun/Google — peserta daftar mandiri/Google `approvedAt = null` bila sakelar
  `requireApproval` (Kontrol Fitur → Akses publik) aktif; (2) kupon — satu kode = satu peserta, kode = kredensial,
  `User.accessUntil` = masa berlaku kupon. Status akses dicek `accountBlock()` di setiap login & di DAL.
  Kolom `approvedAt` berdefault now(): akun buatan admin/seeder otomatis terverifikasi.
- **Peserta tidak melihat menu Kelas** (CAT online); rute /kelas tetap ada untuk akses ujian via kelompok.
- Modul yang di-import komponen klien harus murni: daftar penyedia AI ada di `src/lib/ai/providers.ts`
  (bukan `config.ts` yang server-only).
- Tutorial: `docs/TUTORIAL-AI-API-KEY.md`, `docs/PANDUAN-LOGIN.md`.
