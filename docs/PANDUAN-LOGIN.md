# Panduan: Dua Mode Login Peserta

Halaman **Masuk** memiliki dua tab: **Akun** dan **Kode Kupon**. Keduanya dapat dibuka/ditutup Super Admin di
**Administrasi → Kontrol Fitur → Akses publik**.

## Mode 1 — Akun terdaftar / Google yang diverifikasi admin

| Sakelar (Kontrol Fitur → Akses publik) | Fungsi |
|---|---|
| Pendaftaran mandiri | Tamu boleh membuat akun di halaman **Daftar** (juga lewat Google bila email belum terdaftar). |
| Masuk dengan Google | Tombol Google di halaman Masuk (butuh `AUTH_GOOGLE_ID`/`AUTH_GOOGLE_SECRET`). |
| **Wajib verifikasi admin** (bawaan: aktif) | Akun peserta dari daftar mandiri/Google berstatus *Menunggu verifikasi* dan belum bisa masuk. |

Alur:
1. Peserta mendaftar (form Daftar atau Google) → muncul pesan *“Pendaftaran berhasil. Akun Anda akan aktif
   setelah diverifikasi admin.”*
2. Admin membuka **Administrasi → Pengguna**. Panel kuning **Menunggu verifikasi** menampilkan daftar akun:
   - **Setujui** / **Setujui semua** → akun bisa langsung masuk.
   - **Tolak** → akun dinonaktifkan (jejak tetap ada; dapat dihapus lewat hapus massal).
3. Akun yang dibuat Admin (tambah/impor/buat massal) langsung terverifikasi.

Bila sakelar verifikasi dimatikan, pendaftar langsung dapat masuk (perilaku lama).

## Mode 2 — Kode kupon dari admin

1. Admin membuka **Administrasi → Kupon Login → Buat kupon**, lalu memilih jenis kode:
   - **Kode acak** — dibuat sistem (format `XXXXX-XXXXX`, sulit ditebak); isi **Jumlah** (1–500),
   - **Kode sendiri (custom)** — ketik kode satu per baris, mis. `TRYOUTCPNS`, `ANDI2026`, `123456`.
     Boleh huruf saja, angka saja, atau campuran (4–40 karakter, boleh `-` dan `_`); huruf besar/kecil dianggap
     sama. Kode custom lebih mudah ditebak, jadi gunakan kode yang tidak umum dan isi masa berlaku.
   Lalu isi:
   - **Nama batch** (mis. *Tryout Gelombang 1*),
   - **Berlaku sampai** (opsional) — setelah itu kupon & akun pemakainya tidak bisa masuk,
   - **Kelompok peserta** (opsional) — pemakai otomatis masuk kelompok ini dan mendapat ujian kelompok tersebut.
     Tanpa kelompok, peserta kupon hanya melihat ujian *terbuka untuk semua peserta*.
2. **Ekspor Excel** → bagikan satu kode per peserta (kolom *Cara masuk* berisi alamat halaman masuk).
3. Peserta membuka halaman Masuk → tab **Kode Kupon** → isi kode (huruf besar/kecil & tanda hubung bebas) dan
   **nama lengkap** (wajib saat pertama kali) → **Masuk dengan kupon**.
4. Masuk berikutnya cukup dengan kode yang sama — kode berfungsi sebagai kata sandi, jadi minta peserta
   menyimpannya dan tidak membagikannya.

Pengelolaan:
- **Nonaktifkan** kupon → pemakainya langsung tidak bisa masuk (sesi berjalan ikut berhenti). **Aktifkan** untuk
  membuka kembali.
- **Hapus** hanya untuk kupon yang belum dipakai; kupon terpakai disimpan agar akun & hasil peserta tetap terlacak.
- Di menu Pengguna, akun kupon ditandai lencana kode kuponnya.

Keamanan: kode acak 10 karakter (tanpa 0/O/1/I/L), percobaan login kupon dibatasi 10 kali per 15 menit per
jaringan, dan setiap login tercatat di Log Aktivitas.
