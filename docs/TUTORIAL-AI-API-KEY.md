# Tutorial: Menghubungkan AI ke SmartCAT

AI Generator (menu **Bank Soal → AI Generator**) membutuhkan **API key** dari salah satu penyedia AI.
API key ditempel **Super Admin** di **Administrasi → Pengaturan AI** — tidak perlu mengedit file `.env`
atau me-restart server.

> **Langganan chat ≠ API.** Langganan bulanan Claude Pro/Max, ChatGPT Plus, atau Gemini Advanced hanya untuk
> memakai chatbot-nya secara langsung. Aplikasi seperti SmartCAT memerlukan **API key** yang dibuat di konsol
> pengembang penyedia dan ditagih terpisah (per pemakaian), kecuali Gemini yang memiliki kuota gratis.

---

## A. Gemini — Google AI Studio (disarankan untuk mulai, ada kuota gratis)

1. Buka **https://aistudio.google.com** dan masuk dengan akun Google.
2. Setujui ketentuan penggunaan bila diminta.
3. Klik **Get API key** (menu kiri) → **Create API key** → pilih project Google Cloud yang ada atau
   biarkan dibuatkan otomatis.
4. **Salin** kunci yang muncul (diawali `AQ.…` untuk format baru, atau `AIza…` untuk format lama). Simpan di tempat aman; jangan dibagikan (termasuk di chat/grup).
5. Di SmartCAT, masuk sebagai **Super Admin** → **Administrasi → Pengaturan AI**.
6. Pada kartu **Gemini (Google AI Studio)**:
   - tempel kunci di kolom **Tempel API key**,
   - kolom **Model** boleh dikosongkan (bawaan `gemini-2.5-flash`), atau isi model lain dari daftar
     model di AI Studio,
   - klik **Uji koneksi** → harus muncul pesan *“Terhubung ke Gemini — model … tersedia.”*
7. Pada **Penyedia yang dipakai**, pilih **Otomatis** atau **Selalu Gemini**, lalu klik **Simpan pengaturan AI**.
8. Buka **Bank Soal → AI Generator** — label *“Penyedia: Gemini (Google)”* menandakan AI siap dipakai.

**Catatan kuota gratis:** ada batas permintaan per menit & per hari. Bila muncul pesan *“Batas pemakaian API
Gemini tercapai”*, tunggu beberapa saat atau aktifkan billing di Google Cloud untuk kuota lebih besar.

---

## B. Claude — Anthropic

1. Buka **https://console.anthropic.com** dan daftar/masuk (boleh email yang sama dengan langganan Claude —
   saldo & tagihannya tetap terpisah).
2. **Settings → Billing** → isi saldo (kartu kredit/debit internasional).
3. **Settings → API Keys → Create Key** → beri nama, mis. `smartcat`.
4. Salin kunci (diawali `sk-ant-…`, **hanya ditampilkan sekali**).
5. Di SmartCAT: **Pengaturan AI → Claude (Anthropic)** → tempel kunci → **Uji koneksi** → **Simpan**.
   Model bawaan `claude-opus-5-5` (kualitas soal HOTS & SVG figural terbaik).

Perkiraan biaya: ±US$0,3–0,6 per permintaan 10 soal (lebih besar untuk soal figural ber-SVG).

---

## C. API lain yang kompatibel OpenAI

Satu kartu **API lain (kompatibel OpenAI)** dapat dipakai untuk banyak penyedia. Pilih **Preset penyedia**
agar **Base URL** terisi otomatis:

| Penyedia | Base URL | Halaman API key |
|---|---|---|
| OpenAI (ChatGPT) | `https://api.openai.com/v1` | platform.openai.com/api-keys |
| DeepSeek | `https://api.deepseek.com/v1` | platform.deepseek.com/api_keys |
| Groq | `https://api.groq.com/openai/v1` | console.groq.com/keys |
| OpenRouter | `https://openrouter.ai/api/v1` | openrouter.ai/keys |
| Mistral | `https://api.mistral.ai/v1` | console.mistral.ai/api-keys |
| Together AI | `https://api.together.xyz/v1` | api.together.xyz/settings/api-keys |
| Ollama (lokal) | `http://localhost:11434/v1` | tanpa API key (model di server sendiri) |

Langkah:
1. Buat API key di halaman penyedia (lihat tabel), lalu salin.
2. **Pengaturan AI → API lain** → pilih **Preset** → tempel **API key**.
3. Isi **Model** persis seperti nama di daftar model penyedia (mis. dari dokumentasi/halaman *Models*).
   Untuk OpenRouter, nama model berbentuk `penyedia/nama-model`.
4. **Uji koneksi** memeriksa kunci sekaligus apakah nama model tersedia → **Simpan**.
5. Pilih **Selalu API lain** pada *Penyedia yang dipakai* bila ingin memakai penyedia ini walau kunci lain ada.

> Kualitas soal sangat bergantung pada model. Soal figural (SVG matriks 3×3) dan bobot TKP membutuhkan model
> yang kuat; model kecil sering menghasilkan JSON yang tidak valid atau soal yang ditolak validasi.

---

## Memakai AI Generator

1. **Bank Soal → AI Generator** (Admin/Pengajar).
2. Pilih mode:
   - **Generate dari Topik**: subtes → materi kisi-kisi 2026 → jumlah (1–20) → tingkat kesulitan.
   - **Ekstrak & Konversi**: tempel teks/contoh soal; AI memparafrase menjadi variasi HOTS baru.
3. Tunggu 1–5 menit → hasil masuk **Pratinjau Impor**. Periksa fakta, kunci, bobot TKP, dan gambar;
   buang soal yang kurang tepat (ikon tempat sampah).
4. Pilih mata uji (mis. `SKD-CPNS`) → **Simpan**.

Batas: 10 permintaan AI per jam per pengguna. Super Admin dapat mematikan fitur lewat
**Kontrol Fitur → AI Question Generator & Extractor**.

---

## Pemecahan masalah

| Pesan | Penyebab & solusi |
|---|---|
| *AI belum dikonfigurasi* | Belum ada API key tersimpan untuk penyedia yang dipilih. Ikuti langkah di atas. |
| *API key … ditolak / tidak valid* | Kunci salah ketik, dicabut, atau (Claude) saldo belum diisi. Buat kunci baru. |
| *Model … tidak ditemukan* | Nama model salah. Salin persis dari daftar model penyedia, lalu Uji koneksi. |
| *Batas pemakaian … tercapai* | Kuota per menit/hari habis. Tunggu, kurangi jumlah soal, atau tambah kuota/billing. |
| *Keluaran AI terpotong* | Kurangi jumlah soal per permintaan (mis. 5–10). |
| *Keluaran AI tidak sesuai format/skema* | Model terlalu kecil. Coba lagi atau pilih model yang lebih kuat. |
| *API key tersimpan tidak dapat dibuka* | `AUTH_SECRET` server diganti. Tempel ulang API key. |

## Validasi API key

- Aplikasi **tidak** mengikat pola awalan kunci tertentu (`sk-ant-…`, `AIza…`, `AQ.…`, dll.), karena penyedia dapat
  mengubah formatnya. Yang ditolak hanya kesalahan salin yang pasti: kosong/terlalu pendek, ada spasi/baris baru,
  atau karakter tak terlihat.
- Saat **Simpan**, kunci baru langsung diuji ke penyedianya. Bila penyedia **menolak** (kunci salah/dicabut, model
  salah), kunci tidak disimpan dan pesan muncul di kolomnya. Bila penyedia **tidak dapat dihubungi** (jaringan/kuota),
  kunci tetap disimpan dengan catatan — uji ulang nanti dengan **Uji koneksi**.

## Keamanan

- API key dienkripsi **AES-256-GCM** (kunci turunan `AUTH_SECRET`) sebelum disimpan; isi database saja tidak
  cukup untuk membacanya.
- Kunci tidak pernah dikirim utuh ke browser (hanya tersamar, mis. `AIza…k3Xq`) dan tidak ditulis ke Log Aktivitas.
- Hanya **Super Admin** yang dapat membuka Pengaturan AI. Setiap perubahan tercatat di Log Aktivitas.
- Bila kunci bocor: hapus/cabut di konsol penyedia, buat kunci baru, tempel ulang di SmartCAT.
