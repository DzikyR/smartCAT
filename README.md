# SmartCAT

**Platform Simulasi CAT SKD CPNS 2026** — tryout Seleksi Kompetensi Dasar (TWK, TIU, TKP) dengan tampilan CAT, penilaian Nilai Ambang Batas, pembahasan lengkap, bank soal, impor Word/Excel, dan AI Question Generator. Dibangun di atas mesin CBT **SmartTest** (kelas, tugas, sesi publik, pengamanan ujian tetap tersedia).

## Fitur SKD CPNS 2026

**Aturan ujian** (bawaan: KepmenPANRB No. 674 Tahun 2026 — Formasi Umum). Dapat diubah Super Admin/Admin di **Administrasi → Regulasi SKD**: dasar hukum, durasi, komposisi soal, dan daftar formasi dengan ambang batas masing-masing (mis. Cumlaude, Disabilitas; ambang boleh dikosongkan, opsional skor total minimal). Setiap ujian SKD memilih formasinya; hasil yang sudah dinilai menyimpan aturannya sendiri sehingga tidak berubah bila regulasi diganti.

| Subtes | No. soal | Jumlah | Skor maks | Nilai Ambang Batas |
|---|---|---|---|---|
| TWK — Tes Wawasan Kebangsaan | 1–30 | 30 | 150 | ≥ 65 |
| TIU — Tes Intelegensia Umum | 31–65 | 35 | 175 | ≥ 80 |
| TKP — Tes Karakteristik Pribadi | 66–110 | 45 | 225 | ≥ 166 |

- 100 menit, 1 soal per layar, kumpul otomatis saat waktu habis. Lulus = ketiga ambang batas terpenuhi.
- TWK/TIU: benar 5, salah/kosong 0. TKP: setiap pilihan bernilai 1–5 (jenis soal **PG_TKP**).
- Mode penilaian **SKD CPNS 2026** pada ujian: urutan blok TWK → TIU → TKP tetap; pengacakan hanya di dalam blok.

**Lembar ujian CAT** — panel nomor soal per blok subtes (terjawab / ragu-ragu / kosong), ragu-ragu, ukuran huruf, timer, simpan otomatis (server + perangkat), dan gambar **SVG** untuk soal figural/matriks 3×3 (disanitasi dengan allowlist).

**Hasil & pembahasan** (`/hasil/[id]`) — skor per subtes, status tiap ambang batas, status akhir LULUS / TIDAK LULUS, lalu pembahasan lengkap: kunci TWK/TIU, poin 1–5 setiap opsi TKP, dan jawaban peserta. Pembahasan dibuka per ujian lewat opsi *Tampilkan pembahasan ke peserta*.

**Preset "Tryout SKD CPNS 2026"** — di *Kelola Ujian → Buat Ujian → Gunakan preset*; setelah disimpan, tombol *Isi 110 soal SKD dari bank* mengambil soal acak sesuai komposisi 30/35/45.

**Bank soal** — subtes & pembahasan per soal, filter subtes, form PG berbobot TKP, editor soal massal, impor Excel/Word, dan **AI Question Generator & Extractor** (*Bank Soal → AI Generator*):
1. *Generate dari Topik*: pilih subtes, materi kisi-kisi 2026, jumlah & tingkat kesulitan.
2. *Ekstrak & Konversi*: tempel teks/contoh soal → diparafrase menjadi variasi HOTS baru, lengkap dengan bobot TKP, pembahasan, dan SVG figural.

Hasil AI **selalu** masuk Pratinjau Impor (dapat dibuang per soal) dan divalidasi ulang di server sebelum disimpan. Penyedia: Claude (model bawaan `claude-opus-5-5`) atau Gemini. API key ditempel Super Admin di **Administrasi → Pengaturan AI** (dienkripsi AES-256-GCM, dapat diuji koneksinya) atau lewat `.env` (`ANTHROPIC_API_KEY` / `GEMINI_API_KEY`). Dibatasi 10 permintaan/jam per pengguna dan dapat dimatikan di *Kontrol Fitur* (`bank-soal.ai`).

**Paket soal bawaan** — 110 soal HOTS kisi-kisi 2026 beserta pembahasan (`prisma/seeds/`): TWK 30, TIU 35 (termasuk penalaran induktif, perbandingan kuantitatif 3 data, 9 soal figural & matriks 3×3 SVG), TKP 45 (termasuk 8 soal Adaptasi TIK/AI).

**Dua mode login peserta** (panduan: `docs/PANDUAN-LOGIN.md`)
1. *Akun terdaftar / Google* — pendaftar baru menunggu **verifikasi admin** (Administrasi → Pengguna → Menunggu verifikasi).
2. *Kode kupon* — Admin membuat kupon massal di **Administrasi → Kupon Login** (batch, masa berlaku, kelompok), ekspor Excel, peserta masuk lewat tab **Kode Kupon**.

**Pengaturan AI** (Super Admin): tempel API key Gemini, Claude, atau API lain yang kompatibel OpenAI (OpenAI, DeepSeek, Groq, OpenRouter, Mistral, Together, Ollama). Tutorial: `docs/TUTORIAL-AI-API-KEY.md`.

## Fitur bawaan SmartTest

- **Peran**: Super Admin, Admin, Pengajar (Dosen), Peserta. Mata uji, kelas & kode kelas, tugas, materi, sesi ujian publik dengan ruang tunggu.
- **Ujian**: jadwal, durasi, token, kesempatan, acak soal/pilihan, kelompok peserta, tata tertib, pengawasan langsung (tambah waktu, reset perangkat, akhiri paksa), koreksi esai, statistik & analisis butir, ekspor Excel (kolom TWK/TIU/TKP/Lulus NAB untuk tryout SKD).
- **Pengamanan**: layar penuh, blokir salin-tempel, satu perangkat, batas pelanggaran, batas IP, Safe Exam Browser; login dengan kunci akun, rate limit, CSP, log aktivitas.

## Teknologi
Next.js 16 (App Router, Server Actions, Cache Components) · React 19 · Prisma 7 + PostgreSQL · NextAuth v5 · Tailwind CSS 4 · ExcelJS · Mammoth · docx · sanitize-html · Anthropic SDK

## Instalasi

### 1. Prasyarat

| Perangkat | Versi | Catatan |
|---|---|---|
| Node.js | 20.9 atau lebih baru (disarankan 22 LTS) | Cek: `node -v`. Laragon menyediakan Node di `C:\laragon\bin\nodejs`. |
| PostgreSQL | 14 atau lebih baru | Server lokal atau terkelola. SmartCAT **tidak** memakai MySQL Laragon. |
| Git | terbaru | Untuk mengunduh kode. |

### 2. Unduh kode & pasang dependensi

```bash
git clone https://github.com/DzikyR/smartCAT.git
cd smartCAT
npm install                 # juga menjalankan prisma generate
```

### 3. Buat database & berkas `.env`

1. Buat database kosong di PostgreSQL, mis. lewat psql/pgAdmin/HeidiSQL:
   ```sql
   CREATE DATABASE smartcat;
   ```
   Gunakan database **terpisah** dari aplikasi lain (mis. jangan memakai database `smarttest`).
2. Salin contoh konfigurasi:
   ```bash
   cp .env.example .env        # Windows CMD: copy .env.example .env
   ```
3. Isi `.env`:

| Variabel | Isi |
|---|---|
| `DATABASE_URL` | `postgresql://USER:PASSWORD@localhost:5432/smartcat?schema=public` |
| `AUTH_SECRET` | String acak panjang — buat dengan `npx auth secret` atau `openssl rand -base64 32`. **Jangan diganti** setelah ada API key AI tersimpan (kunci terenkripsi dengannya). |
| `AUTH_URL` | Alamat yang dipakai membuka aplikasi, mis. `http://localhost:3000` (produksi: `https://domain-anda`). |
| `DEV_ALLOWED_ORIGINS` | Hanya mode dev: IP/hostname lain untuk membuka aplikasi, mis. `192.168.1.10` (lihat *Membuka dari IP/komputer lain*). |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | Opsional — login dengan Google. |
| `SMTP_*` | Opsional — email lupa password. |
| `ANTHROPIC_API_KEY` / `GEMINI_API_KEY` | Opsional — API key AI lebih mudah ditempel lewat menu **Pengaturan AI** (lihat langkah 6). |

### 4. Buat tabel & isi data awal

```bash
npx prisma migrate deploy   # membuat semua tabel
npm run db:seed             # akun demo + data contoh; password dicetak & disimpan di .akun-demo.txt
npm run seed:cpns2026       # 110 soal SKD + ujian "Tryout SKD CPNS 2026 - Paket 1"
```

Akun demo (password acak, lihat `.akun-demo.txt` — berkas ini tidak ikut ke git):

| Role | Login |
|---|---|
| Super Admin | `superadmin` |
| Admin | `admin` |
| Pengajar | `dosen.rina`, `dosen.budi` |
| Peserta | `2401001` … `2401008` |

### 5. Jalankan

```bash
npm run dev                 # mode pengembangan → http://localhost:3000
```

Masuk sebagai `superadmin`, lalu segera ganti password lewat **Profil & Password**.

### 6. Pengaturan awal (sebagai Super Admin)

1. **Administrasi → Pengaturan AI** — tempel API key Gemini/Claude/API lain (tutorial: `docs/TUTORIAL-AI-API-KEY.md`).
2. **Administrasi → Regulasi SKD** — periksa dasar hukum, komposisi soal, durasi, dan ambang batas per formasi.
3. **Administrasi → Kontrol Fitur → Akses publik** — atur pendaftaran mandiri, login Google, wajib verifikasi
   admin, dan login kupon (panduan: `docs/PANDUAN-LOGIN.md`).
4. **Administrasi → Kupon Login** — buat kupon untuk peserta bila memakai login kupon.
5. **Administrasi → Tampilan Situs** — logo, warna, dan teks halaman masuk.

### Membuka dari IP/komputer lain (LAN, VirtualBox)

Mode dev Next.js 16 hanya mengizinkan `localhost`. Bila aplikasi dibuka lewat IP (mis. `http://192.168.56.1:3000`),
halaman tetap tampil tetapi **tombol interaktif tidak berfungsi** (menu akun, tab, dialog). Solusi:

1. Tambahkan IP tersebut di `.env`: `DEV_ALLOWED_ORIGINS="192.168.1.10"` (beberapa alamat dipisah koma;
   `192.168.56.1` sudah diizinkan bawaan).
2. Samakan `AUTH_URL` dengan alamat yang dipakai, mis. `AUTH_URL="http://192.168.1.10:3000"`, agar
   pengalihan setelah masuk/keluar tetap di alamat yang sama.
3. Hentikan `npm run dev` (Ctrl+C) lalu jalankan lagi.

Untuk dipakai banyak peserta, gunakan mode produksi (di bawah) — batasan ini tidak berlaku di produksi.

### Produksi

```bash
npm run build
npm start                   # port 3000; ubah dengan: npm start -- -p 8080
```

- Jalankan di belakang reverse proxy HTTPS (nginx/Apache/Cloudflare); atur `AUTH_URL="https://domain-anda"` dan
  `TRUSTED_PROXY_COUNT` sesuai jumlah proxy.
- Setelah memperbarui kode: `git pull && npm install && npx prisma migrate deploy && npm run build`, lalu
  mulai ulang server.
- Backup rutin: database PostgreSQL **dan** folder `uploads/` (berkas jawaban tugas & lampiran).

### Memperbarui ke versi terbaru

```bash
git pull
npm install
npx prisma migrate deploy   # menerapkan migrasi baru (data lama aman)
npm run dev                 # atau: npm run build && npm start
```

### Masalah umum

| Gejala | Solusi |
|---|---|
| Tombol/menu tidak bisa diklik saat dibuka lewat IP | Lihat *Membuka dari IP/komputer lain* di atas. |
| `Can't reach database server` | PostgreSQL belum berjalan atau `DATABASE_URL` salah. |
| `The table ... does not exist` | Jalankan `npx prisma migrate deploy`. |
| Lupa password akun demo | Lihat `.akun-demo.txt`, atau `npm run db:seed` hanya membuat akun yang belum ada. |
| AI: *API key tersimpan tidak dapat dibuka* | `AUTH_SECRET` berubah — tempel ulang API key di Pengaturan AI. |
| Build gagal *Failed to fetch … Google Fonts* | Koneksi internet saat build terputus — ulangi `npm run build`. |

## Format impor soal

**Excel** — satu baris satu soal: `Jenis | Subtes | Pertanyaan | A | B | C | D | E | F | Kunci | Poin | Topik | Kesulitan | Pembahasan`
- Jenis `PG` (kunci huruf, mis. `B`), `PG_TKP` (kunci bobot `A:5|B:4|C:3|D:2|E:1` — nilai 1–5, masing-masing tepat sekali), `BS`, `Isian`, `Esai`.
- Subtes `TWK` / `TIU` / `TKP` (opsional). Poin kosong = 5 untuk soal bersubtes. Kolom Subtes & Pembahasan opsional — templat SmartTest lama tetap terbaca.

**Word / teks** — soal bernomor (nomor diketik manual):
```
66. Atasan meminta Anda memakai AI untuk merangkum aduan warga ...
A. ...
B. ...
C. ...
D. ...
E. ...
Subtes: TKP
Kunci: A:1|B:3|C:5|D:4|E:2
Topik: Adaptasi TIK
Pembahasan: Opsi terbaik melindungi data pribadi dan memverifikasi keluaran AI.
```
Tanda `*` di depan pilihan atau `Kunci: B` untuk PG biasa. `Pembahasan:` boleh beberapa paragraf. Gambar figural: tempel blok `<svg viewBox="…">…</svg>` di pertanyaan, pilihan, atau pembahasan.

Templat Excel & Word tersedia di **Bank Soal → Impor**.

## Safe Exam Browser
1. Buat berkas `.seb` di *SEB Config Tool*: Start URL `<AUTH_URL>/login`, izinkan domain SmartCAT di URL Filter, aktifkan *Send Config Key*, Quit URL `<AUTH_URL>/ujian/selesai`.
2. Salin **Config Key** ke `SEB_CONFIG_KEYS` (atau per ujian di pengaturan ujian).
3. Opsional: unggah berkas `.seb` dan isi `SEB_CONFIG_URL`.

## Pengujian

| Perintah | Isi |
|---|---|
| `npm run test:unit` | Parser impor, validasi Excel, PG_TKP & bobot, penilaian SKD & ambang batas, tata letak per subtes, sanitizer SVG, validasi 110 soal seeder |
| `npx tsx --conditions=react-server tests/office.test.mts` | Templat Excel/Word dibuat lalu dibaca kembali |
| `node tests/e2e-skd.test.cjs` | Alur tryout SKD lewat HTTP: mulai, kunci tidak bocor, kumpul, skor subtes & NAB, halaman pembahasan, isolasi antarpeserta |
| `node tests/e2e.test.cjs` | Alur SmartTest lengkap (RBAC, ujian, impor, kelas, sesi, reset password) |

Uji HTTP membutuhkan server berjalan: `npm run build && MAIL_TRANSPORT=file npm start -- -p 3123`, database berisi `db:seed` dan `seed:cpns2026`. Data uji dibuat dan dihapus sendiri. Secara bawaan API key AI diverifikasi ke penyedia saat disimpan (kunci palsu ditolak); jalankan server dengan `AI_SKIP_KEY_CHECK=1` untuk juga menguji penyimpanan & enkripsi kunci tanpa kunci asli.
