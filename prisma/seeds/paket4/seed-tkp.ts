import { balanceBestPosition } from "../seed-tkp"
import type { SeedTKP } from "../types"

/**
 * Paket 4 — 45 soal HOTS Tes Karakteristik Pribadi (TKP), fokus Kebijakan Publik & Asta Cita
 * (ketahanan pangan & energi, hilirisasi, netralitas ASN, konflik kepentingan pengadaan, sinergi lintas instansi):
 * Pelayanan Publik 8 · Jejaring Kerja 7 · Sosial Budaya 7 · Adaptasi TIK 8 · Profesionalisme 8 · Anti Radikalisme 7.
 * Bobot A–E bernilai 1–5, tiap nilai tepat satu kali; kosong = 0.
 * Pembahasan tidak menyebut huruf opsi karena posisi opsi skor 5 dirotasi.
 */
const RAW_TKP: SeedTKP[] = [
  // ======================================================= Pelayanan Publik
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Anda petugas dinas yang mengawasi program makan bergizi di sekolah. Seorang orang tua datang dengan marah karena anaknya mendapat lauk yang sudah basi kemarin. Sikap Anda adalah ...",
    options: [
      "Menjelaskan bahwa penyediaan makanan adalah tanggung jawab mitra dapur, bukan dinas",
      "Meminta maaf, mencatat keluhan secara rinci, segera memeriksa dapur penyedia bersama pihak sekolah, dan menginformasikan tindak lanjutnya kepada orang tua",
      "Meminta orang tua membuat laporan tertulis dan menunggu jawaban resmi",
      "Mengganti makanan anak tersebut dengan makanan lain hari itu",
      "Meragukan keluhan karena belum ada laporan dari sekolah lain",
    ],
    scores: [2, 5, 3, 4, 1],
    pembahasan:
      "Keamanan pangan anak adalah hal yang serius dan harus segera ditindaklanjuti. Skor 5: meminta maaf, mencatat, memeriksa sumber masalah, dan memberi kabar tindak lanjut. Skor 4: tanggap, tetapi hanya menyelesaikan kasus individual. Skor 3: prosedural dan lambat. Skor 2: melempar tanggung jawab. Skor 1: meremehkan keluhan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang petani datang ke kantor Anda karena namanya tidak muncul di sistem penebusan pupuk bersubsidi di kios, padahal ia sudah tergabung dalam kelompok tani. Musim tanam tinggal seminggu lagi. Tindakan Anda adalah ...",
    options: [
      "Menyarankan petani membeli pupuk nonsubsidi agar tidak terlambat menanam",
      "Meminta petani menanyakan langsung ke kios pupuk",
      "Memeriksa data petani di sistem, menelusuri penyebabnya bersama penyuluh dan ketua kelompok tani, lalu mengusulkan perbaikan data sesuai mekanisme dan memberi kepastian waktunya",
      "Mencatat nama petani untuk dimasukkan pada pendataan tahun depan",
      "Meminta ketua kelompok tani meminjamkan jatah pupuk anggota lain",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Pelayanan yang baik menelusuri akar masalah dan memberi kepastian. Skor 5: memeriksa data, menelusuri penyebab bersama pihak terkait, dan memperbaiki melalui mekanisme yang sah. Skor 4: ada tindak lanjut, tetapi terlambat untuk musim ini. Skor 3: solusi yang membebani petani. Skor 2: melempar urusan. Skor 1: menyalahi peruntukan pupuk subsidi.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang ibu pengusaha keripik singkong rumahan ingin mengurus izin edar pangan olahan, tetapi kebingungan dengan banyaknya persyaratan dan sistem perizinan daring. Sikap Anda adalah ...",
    options: [
      "Memberikan daftar persyaratan dan alamat situs perizinan",
      "Menyarankan ia menyewa jasa pengurusan izin",
      "Menjelaskan alur perizinan langkah demi langkah, mendampingi pengisian di sistem daring, dan menginformasikan program pendampingan atau pelatihan keamanan pangan yang tersedia",
      "Menyarankan ia menjual tanpa izin dulu sampai usahanya besar",
      "Mengisikan seluruh data atas namanya agar cepat selesai",
    ],
    scores: [3, 2, 5, 1, 4],
    pembahasan:
      "Pelaku usaha mikro membutuhkan pendampingan agar dapat naik kelas, sejalan dengan semangat hilirisasi pangan lokal. Skor 5: menjelaskan, mendampingi, dan menghubungkan dengan program pembinaan. Skor 4: membantu, tetapi pelaku usaha tidak belajar dan berisiko salah data. Skor 3: informatif, tetapi minim bantuan. Skor 2: membebani biaya. Skor 1: mendorong pelanggaran.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang peserta pelatihan pengolahan hasil perikanan meminta sertifikat pelatihan segera diterbitkan, padahal ia tidak mengikuti dua dari lima sesi praktik yang menjadi syarat kelulusan. Sikap Anda adalah ...",
    options: [
      "Menerbitkan sertifikat karena ia sudah hadir di sebagian besar sesi",
      "Menolak permintaan tanpa penjelasan",
      "Menjelaskan ketentuan kelulusan dengan santun dan menawarkan kesempatan mengikuti sesi praktik susulan pada angkatan berikutnya",
      "Meminta ia mengerjakan tugas tertulis sebagai pengganti sesi praktik",
      "Menyerahkan keputusan kepada atasan",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Pelayanan yang adil tetap berpegang pada standar, tetapi juga mencari jalan keluar. Skor 5: menjelaskan ketentuan dan memberi kesempatan memenuhi syarat. Skor 4: melibatkan atasan, tetapi tidak memberi kepastian. Skor 3: pengganti yang tidak setara dengan praktik. Skor 2: kaku tanpa penjelasan. Skor 1: melanggar standar kelulusan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Pembelian LPG 3 kg kini mensyaratkan pendataan NIK. Seorang pedagang gorengan lanjut usia ditolak di pangkalan karena belum terdata, padahal ia membutuhkan gas untuk berjualan hari itu. Anda petugas yang sedang memantau di lokasi. Tindakan Anda adalah ...",
    options: [
      "Membantu mendaftarkan pedagang tersebut di tempat sesuai prosedur sehingga ia dapat membeli hari itu, dan menginformasikan cara pendataan kepada warga lain yang mengantre",
      "Meminta pangkalan menjual tanpa pendataan khusus untuk pedagang itu",
      "Menyarankan pedagang membeli gas nonsubsidi",
      "Meminta pedagang datang besok setelah mendaftar di kantor kelurahan",
      "Mencatat kasus tersebut untuk laporan evaluasi program",
    ],
    scores: [5, 1, 3, 4, 2],
    pembahasan:
      "Kebijakan subsidi tepat sasaran perlu dijalankan tanpa menyulitkan warga yang berhak. Skor 5: membantu pendataan di tempat dan memperluas informasi. Skor 4: sesuai prosedur, tetapi warga kehilangan penghasilan hari itu. Skor 3: membebani warga yang mungkin berhak subsidi. Skor 2: pasif. Skor 1: melanggar ketentuan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Para nelayan mengadu bahwa solar bersubsidi di stasiun pengisian khusus nelayan sering habis sebelum mereka sempat membeli, sementara ada pembeli yang datang membawa banyak jeriken. Anda petugas dinas perikanan. Tindakan Anda adalah ...",
    options: [
      "Menyarankan nelayan datang lebih pagi",
      "Memeriksa data penyaluran dan rekomendasi pembelian, berkoordinasi dengan pengelola stasiun dan instansi terkait untuk menertibkan pembelian yang tidak sesuai, serta menyampaikan hasilnya kepada nelayan",
      "Melaporkan pengelola stasiun kepada polisi tanpa memeriksa data",
      "Meminta tambahan kuota solar tanpa memeriksa penyebab kelangkaan",
      "Mengumumkan bahwa kuota memang terbatas",
    ],
    scores: [2, 5, 3, 4, 1],
    pembahasan:
      "Subsidi energi harus sampai kepada yang berhak. Skor 5: memeriksa data, menertibkan bersama pihak terkait, dan melaporkan hasilnya kepada nelayan. Skor 4: berupaya menambah pasokan, tetapi kebocoran tetap terjadi. Skor 3: tegas, tetapi tanpa dasar data. Skor 2: membebani nelayan. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang mahasiswa mengajukan permohonan informasi data harga dan stok pangan bulanan yang dikelola unit Anda untuk penelitiannya. Data itu termasuk informasi publik, tetapi belum pernah diunggah. Sikap Anda adalah ...",
    options: [
      "Menolak karena data hanya untuk keperluan internal",
      "Meminta surat pengantar dari rektor sebelum memproses",
      "Memproses permohonan melalui PPID sesuai ketentuan dan jangka waktu, serta mengusulkan agar data tersebut dipublikasikan secara berkala",
      "Mengirim data secara pribadi melalui aplikasi pesan agar cepat",
      "Memberikan data setelah mahasiswa berjanji tidak mempublikasikannya",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Keterbukaan informasi publik menjadi bagian dari pelayanan dan akuntabilitas kebijakan. Skor 5: memproses sesuai mekanisme PPID dan mendorong publikasi berkala. Skor 4: cepat, tetapi di luar kanal resmi. Skor 3: syarat tambahan yang tidak diperlukan. Skor 2: syarat yang tidak sesuai sifat informasi publik. Skor 1: menutup informasi publik.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Bantuan benih padi untuk kelompok tani terlambat dua minggu karena kendala distribusi. Para petani mulai resah dan menelepon kantor Anda berkali-kali. Sikap Anda adalah ...",
    options: [
      "Tidak mengangkat telepon sampai benih tiba",
      "Menjawab bahwa keterlambatan di luar kewenangan kantor",
      "Memberikan informasi yang jujur tentang penyebab dan perkiraan waktu kedatangan, menyampaikan perkembangan secara berkala melalui penyuluh, dan menyiapkan alternatif bila waktu tanam terlalu mepet",
      "Menjanjikan benih tiba besok agar petani tenang",
      "Meminta petani menunggu informasi dari ketua kelompok",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Komunikasi yang jujur dan berkala menjaga kepercayaan masyarakat. Skor 5: transparan, berkala, dan menyiapkan alternatif. Skor 4: ada saluran informasi, tetapi pasif. Skor 3: jujur, tetapi melepas tanggung jawab. Skor 2: janji palsu. Skor 1: menghindar.",
  },

  // ======================================================= Jejaring Kerja
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Program perluasan lahan pangan yang Anda koordinasikan tertunda karena izin pemanfaatan kawasan dari instansi kehutanan dan pembangunan saluran irigasi dari instansi pekerjaan umum belum sinkron jadwalnya. Langkah Anda adalah ...",
    options: [
      "Menunggu kedua instansi menyelesaikan urusan masing-masing",
      "Melaporkan keterlambatan kedua instansi kepada kepala daerah",
      "Mengundang kedua instansi dalam rapat teknis bersama untuk menyusun jadwal terpadu, pembagian tugas, dan forum pemantauan berkala",
      "Memulai pembukaan lahan lebih dulu agar target tercapai",
      "Menghubungi kenalan di kedua instansi agar urusan program Anda didahulukan",
    ],
    scores: [2, 3, 5, 1, 4],
    pembahasan:
      "Program lintas sektor membutuhkan koordinasi terpadu. Skor 5: menyusun jadwal terpadu, pembagian tugas, dan pemantauan bersama. Skor 4: menjalin komunikasi, tetapi informal dan tidak menyelesaikan sinkronisasi. Skor 3: eskalasi tanpa upaya koordinasi. Skor 2: pasif. Skor 1: melanggar ketentuan perizinan.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Data luas lahan sawah yang dimiliki dinas pertanian, badan pertanahan, dan badan pusat statistik di daerah Anda berbeda-beda sehingga perencanaan bantuan sering diperdebatkan. Sikap Anda adalah ...",
    options: [
      "Memakai data instansi sendiri karena paling dipercaya",
      "Memakai data dengan angka terbesar agar anggaran bantuan lebih besar",
      "Mengusulkan forum Satu Data bersama ketiga instansi untuk menyepakati metode, sumber acuan, dan pemutakhiran data secara berkala",
      "Menyampaikan perbedaan data itu dalam rapat tanpa usulan penyelesaian",
      "Meminta atasan memilih salah satu data",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Kebijakan yang baik bertumpu pada data tunggal yang disepakati bersama. Skor 5: membangun mekanisme Satu Data lintas instansi. Skor 4: ada keputusan, tetapi tidak menyelesaikan akar perbedaan. Skor 3: ego sektoral. Skor 2: mengungkap masalah tanpa solusi. Skor 1: memanipulasi data demi anggaran.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Sebuah BUMN menawarkan dana tanggung jawab sosial untuk membangun pembangkit listrik tenaga surya di desa-desa binaan unit Anda. Lokasi yang mereka usulkan berbeda dengan desa prioritas hasil kajian unit Anda. Sikap Anda adalah ...",
    options: [
      "Menerima lokasi usulan BUMN agar dana tidak batal",
      "Menolak tawaran karena lokasinya tidak sesuai kajian",
      "Membahas bersama BUMN dengan memaparkan data kajian, lalu menyepakati lokasi yang memenuhi kepentingan kedua pihak",
      "Meminta BUMN menyerahkan dana kepada unit Anda untuk dikelola sendiri",
      "Menyerahkan keputusan sepenuhnya kepada kepala desa",
    ],
    scores: [3, 2, 5, 1, 4],
    pembahasan:
      "Kemitraan yang sehat menyelaraskan kepentingan para pihak berdasarkan data. Skor 5: berdialog dengan data dan menyepakati lokasi. Skor 4: melibatkan desa, tetapi tanpa arahan kajian. Skor 3: mengorbankan prioritas. Skor 2: menutup peluang kerja sama. Skor 1: permintaan yang tidak sesuai tata kelola dana CSR.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Program hilirisasi rumput laut yang dikerjakan bersama unit Anda dan dinas lain mendapat penghargaan. Dalam pemberitaan, kepala dinas lain itu menyebut program sebagai hasil kerja dinasnya sendiri. Sikap Anda adalah ...",
    options: [
      "Membuat klarifikasi di media sosial pribadi",
      "Menolak bekerja sama dengan dinas tersebut di program berikutnya",
      "Tetap menjaga hubungan baik, menyampaikan kepada atasan agar publikasi bersama berikutnya menyebutkan seluruh mitra, dan mengusulkan kesepakatan komunikasi publik dalam kerja sama",
      "Membiarkan saja karena yang penting program berhasil",
      "Menyampaikan keberatan secara langsung kepada kepala dinas tersebut",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Kerja sama lintas instansi perlu dijaga melampaui persoalan pengakuan, tetapi tata kelolanya perlu diperbaiki. Skor 5: menjaga hubungan sekaligus memperbaiki mekanisme komunikasi bersama. Skor 4: berjiwa besar, tetapi masalah bisa berulang. Skor 3: berpotensi menimbulkan gesekan karena melampaui jalur. Skor 2: memperuncing di ruang publik. Skor 1: merusak kerja sama.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Anda menyusun rapat perencanaan program ketahanan pangan tingkat kecamatan. Rekan menyarankan cukup mengundang pejabat dinas saja agar rapat cepat selesai. Sikap Anda adalah ...",
    options: [
      "Mengikuti saran rekan agar rapat efisien",
      "Mengundang semua pihak tanpa batasan agar tidak ada yang tersinggung",
      "Mengundang juga perwakilan kepala desa, penyuluh, dan kelompok tani, dengan agenda dan durasi yang jelas agar rapat tetap efektif",
      "Mengundang pejabat dinas, lalu meminta kepala desa mengirim masukan tertulis",
      "Menunda rapat sampai semua pihak sepakat tentang daftar undangan",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Perencanaan yang baik melibatkan pihak yang paling memahami kondisi lapangan. Skor 5: melibatkan pemangku kepentingan kunci dengan rapat yang terstruktur. Skor 4: melibatkan, tetapi terbatas. Skor 3: inklusif, tetapi tidak efektif. Skor 2: mengabaikan pelaku lapangan. Skor 1: menghambat kerja.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Tim peneliti perguruan tinggi menawarkan kerja sama uji coba varietas sorgum tahan kering di lahan percontohan yang dikelola unit Anda. Sikap Anda adalah ...",
    options: [
      "Menolak karena lahan percontohan sudah memiliki program sendiri",
      "Menerima dan menyerahkan seluruh lahan kepada tim peneliti",
      "Menyambut tawaran, menyusun perjanjian kerja sama yang mengatur pembagian lahan, peran, pemanfaatan hasil, dan keterlibatan petani setempat",
      "Menerima asalkan nama unit Anda dicantumkan dalam publikasi",
      "Meminta tim peneliti mengajukan izin ke kementerian",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Kolaborasi dengan perguruan tinggi mempercepat inovasi pangan bila diatur dengan jelas. Skor 5: menerima dengan perjanjian yang mengatur peran, hasil, dan keterlibatan petani. Skor 4: tertib, tetapi berlebihan dan menunda. Skor 3: berorientasi pada pengakuan. Skor 2: tanpa pengaturan. Skor 1: menutup peluang inovasi.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Dalam satuan tugas lintas instansi pengendalian harga pangan, dua anggota dari instansi berbeda berselisih tentang siapa yang harus melakukan operasi pasar lebih dulu, sementara harga cabai terus naik. Anda anggota satgas. Sikap Anda adalah ...",
    options: [
      "Membiarkan ketua satgas yang menyelesaikan",
      "Mendukung anggota dari instansi Anda",
      "Mengajak keduanya kembali pada tujuan bersama, mengusulkan pembagian lokasi dan waktu operasi pasar berdasarkan data harga, lalu menyampaikannya kepada ketua satgas untuk diputuskan",
      "Melakukan operasi pasar sendiri tanpa menunggu kesepakatan",
      "Melaporkan perselisihan kepada pimpinan masing-masing instansi",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Anggota tim yang baik membantu menyelesaikan perselisihan dengan berfokus pada tujuan bersama. Skor 5: menengahi dengan usulan berbasis data dan melalui ketua satgas. Skor 4: eskalasi melalui jalur resmi, tetapi lambat. Skor 3: pasif. Skor 2: bertindak sepihak. Skor 1: memperuncing ego sektoral.",
  },

  // ======================================================= Sosial Budaya
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Program penanaman tanaman pangan skala besar direncanakan di wilayah yang sebagian lahannya merupakan tanah ulayat. Masyarakat adat menolak karena lahan tersebut juga merupakan hutan sagu tempat mereka mencari pangan. Sikap Anda sebagai pendamping program adalah ...",
    options: [
      "Meyakinkan masyarakat bahwa program akan memberi keuntungan lebih besar",
      "Melaporkan penolakan kepada atasan dan menunggu keputusan",
      "Berdialog dengan tokoh adat untuk memahami pemanfaatan lahan, lalu mengusulkan penyesuaian lokasi atau pola tanam yang menghormati hak ulayat dan menjaga hutan sagu",
      "Melanjutkan program di bagian lahan yang tidak dijaga warga",
      "Meminta aparat mengamankan lokasi agar program berjalan",
    ],
    scores: [3, 4, 5, 2, 1],
    pembahasan:
      "Ketahanan pangan tidak boleh mengorbankan sumber pangan dan hak masyarakat adat. Skor 5: dialog dan penyesuaian program yang menghormati hak ulayat. Skor 4: melapor melalui jalur resmi, tetapi pasif. Skor 3: persuasi satu arah. Skor 2: mengabaikan hak masyarakat. Skor 1: pendekatan represif.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Petani-petani senior di desa binaan Anda menolak penyemprotan pestisida menggunakan pesawat nirawak (drone) karena dianggap merusak tradisi kerja bersama di sawah. Sikap Anda adalah ...",
    options: [
      "Menghentikan program drone di desa tersebut",
      "Menyelenggarakan demonstrasi di petak percontohan bersama petani senior, mendengarkan kekhawatiran mereka, dan menyepakati peran tradisi gotong royong dalam tahapan kerja yang lain",
      "Hanya melatih petani muda yang tertarik",
      "Meminta kepala desa mewajibkan penggunaan drone",
      "Menjelaskan secara tertulis keunggulan teknologi drone",
    ],
    scores: [2, 5, 4, 1, 3],
    pembahasan:
      "Inovasi pertanian lebih mudah diterima bila menghormati nilai sosial setempat. Skor 5: demonstrasi, mendengarkan, dan menjaga ruang tradisi. Skor 4: berjalan, tetapi meninggalkan petani senior. Skor 3: informatif, tetapi kurang menyentuh. Skor 2: menyerah. Skor 1: memaksa.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Menu makan bergizi yang disusun dinas memuat jenis ikan yang menurut adat sebagian masyarakat di sebuah kampung tidak boleh dikonsumsi anak-anak. Sikap Anda sebagai petugas gizi adalah ...",
    options: [
      "Tetap menyajikan menu karena sudah memenuhi standar gizi",
      "Mengganti menu dengan sumber protein lain yang setara gizinya setelah berdiskusi dengan tokoh masyarakat dan pihak sekolah",
      "Meminta orang tua yang keberatan membawakan bekal sendiri",
      "Menghapus lauk ikan tanpa pengganti",
      "Menunggu keluhan resmi dari orang tua",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Program gizi perlu peka terhadap budaya setempat tanpa mengurangi kualitas gizi. Skor 5: berdialog dan mengganti dengan sumber protein setara. Skor 4: responsif, tetapi menunggu masalah muncul. Skor 3: membebani orang tua. Skor 2: mengabaikan adat. Skor 1: mengurangi gizi anak.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Di kawasan transmigrasi binaan Anda, warga transmigran dan warga lokal saling curiga karena hasil panen warga transmigran lebih tinggi. Muncul isu bahwa bantuan pemerintah hanya diberikan kepada transmigran. Tindakan Anda adalah ...",
    options: [
      "Menjelaskan bahwa perbedaan panen disebabkan perbedaan kerja keras",
      "Membuka data penerima bantuan secara transparan, memfasilitasi pertemuan kedua kelompok, dan mendorong kelompok tani bersama untuk berbagi teknik budi daya",
      "Membagi bantuan berikutnya hanya untuk warga lokal agar adil",
      "Memisahkan kegiatan penyuluhan kedua kelompok agar tidak berkonflik",
      "Meminta tokoh masyarakat meredam isu tersebut",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Kecurigaan antarkelompok perlu dijawab dengan transparansi dan ruang bersama. Skor 5: membuka data, memfasilitasi dialog, dan membangun kerja sama. Skor 4: melibatkan tokoh, tetapi tanpa klarifikasi data. Skor 3: memisahkan dan mempertebal sekat. Skor 2: tidak adil. Skor 1: menyinggung dan memperuncing.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 1,
    prompt:
      "Dalam rapat, seorang rekan menirukan logat bicara rekan lain yang berasal dari Indonesia timur sehingga sebagian peserta tertawa. Rekan yang ditiru tampak tidak nyaman. Sikap Anda adalah ...",
    options: [
      "Ikut tertawa agar suasana tetap cair",
      "Diam saja karena hanya bercanda",
      "Mengalihkan pembicaraan kembali ke agenda rapat, lalu seusai rapat mengingatkan rekan yang meniru secara pribadi dan menyapa rekan yang ditiru",
      "Menegur rekan yang meniru dengan keras di depan peserta rapat",
      "Melaporkan kejadian kepada atasan tanpa berbicara dengan siapa pun",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Menghargai keberagaman berarti tidak menjadikan asal daerah sebagai bahan olok-olok. Skor 5: menghentikan situasi dengan halus, menegur secara pribadi, dan peduli kepada rekan yang terdampak. Skor 4: tegas, tetapi berpotensi mempermalukan. Skor 3: formal tanpa dialog. Skor 2: membiarkan. Skor 1: ikut merendahkan.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Anda baru ditugaskan di sebuah kabupaten dan diundang tetua adat menghadiri upacara syukuran panen. Anda belum memahami tata cara upacara tersebut. Sikap Anda adalah ...",
    options: [
      "Menolak undangan dengan alasan sibuk",
      "Hadir, tetapi hanya sebentar agar tidak salah bersikap",
      "Hadir setelah bertanya kepada warga setempat tentang tata cara dan busana yang pantas, lalu mengikuti acara dengan hormat",
      "Hadir dan mengikuti acara sesuai kebiasaan Anda sendiri",
      "Mengirim staf sebagai perwakilan",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Menghormati budaya lokal membangun kepercayaan, terutama bagi pegawai yang baru bertugas. Skor 5: mempelajari tata cara dan hadir dengan hormat. Skor 4: tetap menghargai, tetapi kurang membangun kedekatan. Skor 3: hadir setengah hati. Skor 2: berisiko menyinggung. Skor 1: menolak tanpa alasan kuat.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Warga di sekitar kawasan pengolahan mineral mengeluhkan debu dan khawatir pembangunan jalur angkut akan melewati makam leluhur mereka. Anda ditugaskan pemerintah daerah memfasilitasi masalah ini. Sikap Anda adalah ...",
    options: [
      "Menyampaikan kepada warga bahwa proyek strategis harus didahulukan",
      "Memfasilitasi pertemuan warga, perusahaan, dan instansi lingkungan hidup untuk membahas pengendalian debu dan alternatif jalur yang menghormati makam leluhur, serta memantau pelaksanaan kesepakatannya",
      "Meminta perusahaan memberikan kompensasi uang kepada warga",
      "Mencatat keluhan dan meneruskannya kepada perusahaan",
      "Menyarankan warga mengajukan gugatan ke pengadilan",
    ],
    scores: [1, 5, 3, 4, 2],
    pembahasan:
      "Hilirisasi harus berjalan seiring dengan pelindungan lingkungan dan penghormatan terhadap nilai budaya masyarakat. Skor 5: memfasilitasi dialog multipihak dan memantau kesepakatan. Skor 4: meneruskan keluhan, tetapi tanpa fasilitasi. Skor 3: kompensasi yang belum menyentuh inti masalah. Skor 2: melepas peran fasilitasi. Skor 1: mengabaikan hak warga.",
  },

  // ======================================================= Adaptasi TIK
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Instansi Anda mewajibkan seluruh pengadaan barang bernilai kecil dilakukan melalui katalog elektronik. Anda belum pernah menggunakannya, padahal harus segera membeli kebutuhan kegiatan. Sikap Anda adalah ...",
    options: [
      "Membeli langsung ke toko seperti biasa, lalu melaporkannya kemudian",
      "Meminta rekan yang sudah mahir melakukan pembelian untuk Anda",
      "Mempelajari panduan katalog elektronik, mengikuti pelatihan singkat atau bertanya kepada pengelola pengadaan, lalu melakukan pembelian sesuai prosedur",
      "Menunda kegiatan sampai ada pelatihan resmi",
      "Mencoba sendiri tanpa membaca panduan",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Adaptasi terhadap sistem pengadaan elektronik mendukung transparansi dan efisiensi. Skor 5: belajar aktif dan menjalankan sesuai prosedur. Skor 4: mau mencoba, tetapi berisiko keliru. Skor 3: bergantung pada orang lain. Skor 2: pasif. Skor 1: melanggar ketentuan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Dasbor harga pangan daerah yang dipakai pimpinan untuk mengambil keputusan sering menampilkan data terlambat karena petugas pasar masih mencatat di kertas lalu mengetik ulang di kantor. Anda pengelola dasbor. Tindakan Anda adalah ...",
    options: [
      "Membiarkan karena keterlambatan disebabkan petugas pasar",
      "Mengisi data yang terlambat dengan perkiraan agar dasbor terlihat lengkap",
      "Mengusulkan formulir isian daring sederhana yang dapat diisi lewat ponsel di pasar, melatih petugas pasar, dan memantau ketepatan waktu pengisian",
      "Meminta petugas pasar lembur mengetik data",
      "Menambahkan catatan di dasbor bahwa data mungkin terlambat",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Kualitas keputusan bergantung pada data yang tepat waktu. Skor 5: menyederhanakan alur pengumpulan data secara digital dan mendampingi pengguna. Skor 4: transparan, tetapi tidak menyelesaikan masalah. Skor 3: menambah beban tanpa perbaikan proses. Skor 2: pasif. Skor 1: memalsukan data.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Literasi Digital",
    difficulty: 3,
    prompt:
      "Anda diminta menyusun ringkasan kebijakan (policy brief) tentang cadangan pangan daerah dalam waktu singkat. Seorang rekan menyarankan memakai aplikasi kecerdasan artifisial (AI) dengan mengunggah seluruh dokumen internal yang belum dipublikasikan. Sikap Anda adalah ...",
    options: [
      "Mengunggah semua dokumen agar hasil ringkasan lengkap",
      "Tidak memakai AI sama sekali karena tidak dapat dipercaya",
      "Memanfaatkan AI sesuai kebijakan instansi hanya untuk bahan yang boleh dibagikan, memeriksa kembali keakuratan dan sumber setiap isinya, serta tidak mengunggah dokumen yang belum dipublikasikan",
      "Memakai hasil AI apa adanya karena waktu terbatas",
      "Meminta rekan tersebut yang menyusun ringkasan",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Teknologi AI dapat mempercepat pekerjaan bila dipakai secara bertanggung jawab. Skor 5: memakai sesuai kebijakan, menjaga kerahasiaan dokumen, dan memverifikasi hasil. Skor 4: menghindari risiko, tetapi melempar tugas. Skor 3: aman, tetapi menolak manfaat teknologi. Skor 2: tidak memverifikasi. Skor 1: membocorkan dokumen internal.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Unit Anda mulai memakai citra satelit untuk memperkirakan luas panen. Sebagian rekan meragukan hasilnya dan tetap ingin memakai laporan manual dari kecamatan saja. Sikap Anda adalah ...",
    options: [
      "Memakai data satelit saja karena lebih modern",
      "Mengikuti rekan yang memakai laporan manual",
      "Mengusulkan uji banding antara data satelit dan pengecekan lapangan, lalu memakai hasilnya untuk menyempurnakan metode secara bertahap",
      "Menyerahkan keputusan metode kepada atasan",
      "Menunggu instansi lain membuktikan keakuratan citra satelit",
    ],
    scores: [3, 1, 5, 4, 2],
    pembahasan:
      "Adaptasi teknologi yang baik disertai validasi agar hasilnya dipercaya. Skor 5: membandingkan dengan data lapangan dan menyempurnakan bertahap. Skor 4: melalui jalur pengambilan keputusan, tetapi tanpa usulan. Skor 3: antusias, tetapi tanpa validasi. Skor 2: menunggu. Skor 1: menolak inovasi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Anda menerima surel yang mengatasnamakan lembaga pengadaan pemerintah, meminta Anda memperbarui akun sistem pengadaan melalui tautan dalam surel. Alamat pengirim tampak mirip, tetapi domainnya berbeda dengan domain resmi. Tindakan Anda adalah ...",
    options: [
      "Mengklik tautan karena tampilannya meyakinkan",
      "Membalas surel untuk menanyakan kebenarannya",
      "Tidak mengklik tautan, memeriksa informasi langsung melalui situs resmi, dan melaporkan surel tersebut kepada tim keamanan TI",
      "Menghapus surel tanpa melapor",
      "Meneruskan surel ke rekan untuk meminta pendapat",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Domain yang berbeda adalah tanda khas phishing. Skor 5: tidak mengklik, memverifikasi lewat kanal resmi, dan melaporkan. Skor 4: aman bagi diri sendiri, tetapi tim lain tidak mendapat peringatan. Skor 3: menyebarkan surel berbahaya. Skor 2: berinteraksi dengan penipu. Skor 1: memberikan akses kepada penipu.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Literasi Digital",
    difficulty: 3,
    prompt:
      "Beredar video seorang menteri yang mengumumkan bahwa pupuk bersubsidi akan dihentikan bulan depan. Gerak bibirnya tampak tidak selaras dengan suara, dan video tidak diunggah di kanal resmi. Petani di desa binaan Anda mulai panik membeli pupuk. Tindakan Anda adalah ...",
    options: [
      "Membagikan video agar petani bersiap",
      "Menunggu klarifikasi dari pusat tanpa memberi tahu petani",
      "Memeriksa kanal resmi kementerian, menyampaikan klarifikasi kepada petani melalui penyuluh dan grup tani, serta melaporkan video sebagai konten palsu",
      "Menenangkan petani dengan mengatakan bahwa video itu pasti palsu tanpa memeriksa",
      "Menyarankan petani tetap membeli pupuk sebanyak mungkin untuk berjaga-jaga",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Video rekayasa (deepfake) dapat memicu kepanikan dan gangguan pasokan. Skor 5: verifikasi, klarifikasi kepada petani, dan pelaporan. Skor 4: menenangkan, tetapi tanpa verifikasi. Skor 3: pasif. Skor 2: memperparah kepanikan. Skor 1: ikut menyebarkan disinformasi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 1,
    prompt:
      "Kantor Anda menerapkan tata naskah dinas elektronik sehingga surat tidak lagi dicetak. Anda terbiasa membaca dan mencoret dokumen di kertas. Sikap Anda adalah ...",
    options: [
      "Tetap mencetak semua dokumen untuk dibaca",
      "Membiasakan diri memakai fitur anotasi dan tanda tangan elektronik, serta mencetak hanya bila benar-benar diperlukan",
      "Meminta staf mencetakkan surat untuk Anda",
      "Mengeluhkan kebijakan tersebut kepada rekan",
      "Memakai sistem elektronik hanya untuk surat penting",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Transformasi digital menuntut perubahan kebiasaan kerja. Skor 5: beradaptasi dengan fitur digital dan mencetak secara bijak. Skor 4: beradaptasi sebagian. Skor 3: membebani orang lain. Skor 2: menolak perubahan. Skor 1: menyebarkan sikap negatif.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Sensor muka air pada sistem irigasi pintar di daerah Anda berhenti mengirimkan data selama tiga hari, padahal petani mengandalkannya untuk jadwal pembukaan pintu air. Tindakan Anda adalah ...",
    options: [
      "Menunggu vendor memperbaiki sesuai jadwal pemeliharaan",
      "Memeriksa penyebab awal (daya, jaringan, atau perangkat) sesuai panduan, melaporkan kepada penyedia layanan, dan sementara itu mengatur jadwal pengukuran manual bersama petugas pintu air",
      "Memberi tahu petani agar mengatur air sesuai perkiraan sendiri",
      "Mematikan seluruh sistem irigasi pintar sampai diperbaiki",
      "Melaporkan kerusakan kepada atasan dan menunggu instruksi",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Pengelola teknologi perlu sigap menangani gangguan dan menjaga layanan tetap berjalan. Skor 5: diagnosis awal, pelaporan, dan solusi sementara. Skor 4: melapor, tetapi menunggu. Skor 3: melepas tanggung jawab kepada petani. Skor 2: pasif. Skor 1: menghentikan layanan.",
  },

  // ======================================================= Profesionalisme
  {
    subtes: "TKP",
    topic: "Profesionalisme — Netralitas ASN",
    difficulty: 2,
    prompt:
      "Menjelang pemilihan kepala daerah, rekan-rekan di kantor mengajak Anda menghadiri acara salah satu pasangan calon pada jam kerja dengan alasan \"hanya menonton\". Sikap Anda adalah ...",
    options: [
      "Ikut hadir tanpa memakai atribut pasangan calon",
      "Ikut hadir di luar jam kerja saja",
      "Menolak dengan santun, menjelaskan kewajiban netralitas ASN, dan tetap menyelesaikan pekerjaan",
      "Menolak, tetapi tidak menjelaskan alasannya",
      "Ikut hadir dan mengambil foto untuk dokumentasi",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "ASN wajib netral dan tidak menghadiri kegiatan kampanye yang menunjukkan keberpihakan, apalagi pada jam kerja. Skor 5: menolak sekaligus mengingatkan rekan. Skor 4: menolak, tetapi tanpa edukasi. Skor 3: tetap berisiko melanggar netralitas. Skor 2: melanggar pada jam kerja. Skor 1: pelanggaran yang terdokumentasi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme — Pengadaan",
    difficulty: 3,
    prompt:
      "Seorang teman lama yang memiliki toko alat pertanian menawarkan harga traktor lebih murah daripada katalog elektronik, asalkan unit Anda membeli langsung kepadanya. Anda pejabat pengadaan di unit tersebut. Sikap Anda adalah ...",
    options: [
      "Membeli dari teman karena harganya lebih hemat bagi negara",
      "Membeli dari teman, tetapi mencatatnya sebagai pembelian katalog",
      "Menolak dengan santun dan tetap mengikuti prosedur pengadaan, serta menyarankan teman mendaftarkan produknya di katalog elektronik bila memenuhi syarat",
      "Meminta teman menurunkan harga lebih jauh",
      "Menyerahkan keputusan kepada pejabat lain tanpa menjelaskan hubungan pertemanan",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Pengadaan harus mengikuti prosedur dan bebas dari konflik kepentingan. Skor 5: menolak, tetap pada prosedur, dan memberi jalan yang sah bagi penyedia. Skor 4: menghindar, tetapi tidak transparan. Skor 3: niat berhemat, tetapi melanggar prosedur dan berkonflik kepentingan. Skor 2: menawar di luar prosedur. Skor 1: memalsukan catatan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Menjelang evaluasi kinerja, atasan meminta Anda menaikkan angka realisasi program optimalisasi lahan dari 62% menjadi 80% dalam laporan dengan alasan \"sisanya pasti selesai bulan depan\". Sikap Anda adalah ...",
    options: [
      "Mengikuti permintaan karena realisasi memang akan tercapai",
      "Menuliskan 70% sebagai jalan tengah",
      "Melaporkan angka sebenarnya, menyertakan penjelasan kendala dan proyeksi penyelesaian, serta menyampaikan kepada atasan secara santun mengapa laporan harus sesuai fakta",
      "Menolak menyusun laporan",
      "Mengikuti permintaan, tetapi menyimpan data aslinya",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Laporan kinerja harus jujur karena menjadi dasar pengambilan kebijakan. Skor 5: melaporkan fakta dengan konteks dan proyeksi. Skor 4: menolak manipulasi, tetapi tanpa solusi. Skor 3: tetap memanipulasi, meskipun lebih sedikit. Skor 2: memanipulasi. Skor 1: memanipulasi secara sadar sambil menyiapkan perlindungan diri.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda mendapat dua tugas dari dua tim lintas instansi yang tenggatnya jatuh pada hari yang sama, dan keduanya tidak mungkin diselesaikan dengan baik sekaligus. Sikap Anda adalah ...",
    options: [
      "Mengerjakan keduanya seadanya agar tepat waktu",
      "Mengerjakan tugas yang lebih mudah lebih dulu",
      "Menyampaikan situasi kepada atasan dan kedua ketua tim, mengusulkan prioritas berdasarkan dampak, lalu menyepakati penyesuaian tenggat atau pembagian kerja",
      "Mengerjakan tugas dari tim yang ketuanya lebih senior",
      "Mengerjakan satu tugas dan diam-diam mengabaikan tugas lainnya",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Profesionalisme mencakup kemampuan mengelola prioritas dan berkomunikasi terbuka. Skor 5: menyampaikan kendala, mengusulkan prioritas, dan menyepakati solusi. Skor 4: memilih, tetapi berdasarkan senioritas. Skor 3: kualitas dikorbankan. Skor 2: prioritas tidak berdasar dampak. Skor 1: tidak bertanggung jawab.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Setelah daftar penerima bantuan alat mesin pertanian diumumkan, Anda menyadari ada kesalahan input yang membuat dua kelompok tani yang berhak tidak tercantum. Kesalahan itu berasal dari Anda. Tindakan Anda adalah ...",
    options: [
      "Diam saja karena belum ada yang mengeluh",
      "Memperbaiki data diam-diam tanpa pemberitahuan",
      "Segera melaporkan kesalahan kepada atasan, mengusulkan ralat pengumuman sesuai prosedur, dan memperbaiki cara verifikasi agar tidak terulang",
      "Menunggu kelompok tani yang dirugikan mengajukan keberatan",
      "Menyalahkan sistem aplikasi atas kesalahan tersebut",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Pegawai profesional bertanggung jawab atas kesalahannya. Skor 5: melapor, meralat sesuai prosedur, dan mencegah terulang. Skor 4: menunggu, tetapi tetap terbuka pada koreksi. Skor 3: memperbaiki, tetapi tidak transparan. Skor 2: melempar kesalahan. Skor 1: menutupi kesalahan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda ditugaskan selama enam bulan untuk mengawasi program lumbung pangan di kabupaten terpencil yang jauh dari keluarga dan fasilitasnya terbatas. Sikap Anda adalah ...",
    options: [
      "Menolak penugasan karena alasan keluarga",
      "Menerima, tetapi meminta segera dipindahkan setelah sebulan",
      "Menerima penugasan, mempersiapkan diri dengan mempelajari kondisi wilayah, dan mengatur komunikasi rutin dengan keluarga",
      "Menerima dan bekerja seadanya sampai masa tugas berakhir",
      "Meminta tunjangan tambahan sebelum bersedia berangkat",
    ],
    scores: [2, 3, 5, 1, 4],
    pembahasan:
      "ASN siap ditempatkan sesuai kebutuhan organisasi dan menjalankannya dengan sungguh-sungguh. Skor 5: menerima, bersiap, dan menjaga keseimbangan dengan keluarga. Skor 4: menerima, tetapi bersyarat. Skor 3: komitmen rendah. Skor 2: menolak tugas. Skor 1: menerima, tetapi tidak bersungguh-sungguh.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme — Gratifikasi",
    difficulty: 2,
    prompt:
      "Menjelang hari raya, sebuah perusahaan penyedia benih yang sedang menjadi mitra program unit Anda mengirimkan parsel berisi barang mewah ke rumah Anda. Sikap Anda adalah ...",
    options: [
      "Menerima karena parsel hari raya adalah tradisi",
      "Membagikan isi parsel kepada tetangga",
      "Menolak atau mengembalikan parsel, dan bila tidak dapat dikembalikan, melaporkannya sebagai gratifikasi sesuai ketentuan",
      "Menerima, lalu mengirim parsel balasan dengan nilai yang sama",
      "Menyimpan parsel tanpa membukanya",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Pemberian dari pihak yang berkaitan dengan jabatan patut diduga gratifikasi. Skor 5: menolak atau mengembalikan, dan melapor bila tidak dapat dikembalikan. Skor 4: tidak memanfaatkan, tetapi belum menyelesaikan status pemberian. Skor 3: tetap membangun hubungan timbal balik. Skor 2: menikmati secara tidak langsung. Skor 1: menerima gratifikasi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Seorang wartawan menghubungi Anda untuk meminta tanggapan tentang dugaan kebocoran anggaran program energi di instansi Anda. Anda bukan juru bicara resmi instansi. Sikap Anda adalah ...",
    options: [
      "Memberikan tanggapan pribadi berdasarkan kabar yang Anda dengar",
      "Menolak berbicara dan menutup telepon",
      "Menyampaikan dengan santun bahwa Anda bukan pejabat yang berwenang memberi keterangan, lalu mengarahkan wartawan kepada humas atau juru bicara resmi",
      "Memberikan keterangan secara anonim",
      "Membantah semua dugaan agar nama instansi terjaga",
    ],
    scores: [1, 4, 5, 2, 3],
    pembahasan:
      "Profesionalisme berarti memahami batas kewenangan, termasuk dalam komunikasi publik. Skor 5: santun dan mengarahkan ke kanal resmi. Skor 4: tidak melampaui kewenangan, tetapi kurang santun. Skor 3: memberi keterangan tanpa dasar. Skor 2: berbicara tanpa wewenang secara tersembunyi. Skor 1: menyebarkan kabar yang belum terverifikasi.",
  },

  // ======================================================= Anti Radikalisme
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Di desa binaan Anda, sekelompok orang mengajak petani menolak semua program pemerintah karena pemerintah dianggap tidak sah menurut paham mereka, sambil mengajak bergabung dalam pengajian tertutup. Sikap Anda adalah ...",
    options: [
      "Menghentikan semua program di desa tersebut",
      "Berdebat langsung dengan kelompok tersebut di depan warga",
      "Memperkuat komunikasi dengan tokoh agama dan tokoh masyarakat setempat untuk memberikan pemahaman kebangsaan kepada petani, serta melaporkan aktivitas kelompok tersebut kepada pihak berwenang",
      "Membiarkan karena urusan keyakinan bukan tugas Anda",
      "Meminta petani yang ikut pengajian dikeluarkan dari kelompok tani",
    ],
    scores: [2, 3, 5, 1, 4],
    pembahasan:
      "Narasi yang menolak keabsahan negara merupakan ciri paham radikal. Skor 5: melibatkan tokoh setempat untuk narasi tandingan dan melapor kepada pihak berwenang. Skor 4: tegas, tetapi berisiko diskriminatif dan menjauhkan warga. Skor 3: konfrontatif. Skor 2: menyerah dan merugikan petani. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Seorang rekan ASN menulis di media sosialnya bahwa Pancasila \"tidak perlu dihormati karena hanya buatan manusia\" dan mengajak menggantinya dengan sistem lain. Sikap Anda adalah ...",
    options: [
      "Mengabaikan karena itu akun pribadi",
      "Membalas unggahan dengan kata-kata kasar",
      "Mengingatkan rekan secara pribadi tentang kewajiban ASN setia kepada Pancasila, dan melaporkan kepada atasan atau unit kepegawaian bila unggahan tidak dihapus",
      "Menyebarkan tangkapan layar unggahan itu ke grup lain",
      "Menyukai unggahan agar tidak bermusuhan",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "ASN wajib setia kepada Pancasila dan UUD 1945. Skor 5: mengingatkan dan melapor sesuai jalur. Skor 4: bertindak, tetapi dengan cara yang memperluas sebaran konten. Skor 3: menanggapi secara tidak santun. Skor 2: abai. Skor 1: mendukung.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda menjadi panitia kajian rutin di masjid kantor. Seorang anggota panitia mengusulkan penceramah yang dikenal sering menyebut sistem negara Indonesia sebagai sistem kafir. Sikap Anda adalah ...",
    options: [
      "Menyetujui karena penceramah itu populer",
      "Menyetujui, tetapi meminta penceramah tidak membahas negara",
      "Menyampaikan keberatan dengan alasan yang jelas dan mengusulkan penceramah yang moderat serta menguatkan nilai kebangsaan, sesuai pedoman kegiatan keagamaan di instansi",
      "Mengundurkan diri dari kepanitiaan",
      "Menyerahkan keputusan sepenuhnya kepada ketua panitia",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Kegiatan keagamaan di instansi pemerintah harus menyejukkan dan meneguhkan komitmen kebangsaan. Skor 5: menyampaikan keberatan dan memberi alternatif sesuai pedoman. Skor 4: melalui mekanisme panitia, tetapi pasif. Skor 3: tetap memberi panggung. Skor 2: menghindar. Skor 1: memberi ruang bagi paham anti-NKRI.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Beredar ajakan donasi untuk \"korban bencana\" melalui rekening pribadi. Setelah Anda telusuri, akun penggalang dana itu juga sering mengunggah ajakan berperang dan pujian terhadap pelaku teror. Sikap Anda adalah ...",
    options: [
      "Tetap berdonasi karena tujuannya membantu korban bencana",
      "Tidak berdonasi dan tidak melakukan apa pun",
      "Tidak berdonasi, mengingatkan kenalan agar menyalurkan bantuan melalui lembaga resmi, dan melaporkan akun tersebut kepada platform dan pihak berwenang",
      "Mengomentari unggahan untuk memperingatkan pengikutnya",
      "Menyebarkan informasi bahwa penggalang dana itu teroris",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Penggalangan dana berkedok kemanusiaan dapat menjadi saluran pendanaan terorisme. Skor 5: tidak berdonasi, mengarahkan ke lembaga resmi, dan melapor. Skor 4: memperingatkan, tetapi tanpa pelaporan. Skor 3: aman bagi diri sendiri. Skor 2: tuduhan tanpa proses. Skor 1: berpotensi mendanai terorisme.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Anak tetangga Anda yang baru lulus SMA mulai menjauhi keluarganya, menyebut orang tuanya sesat, dan sering menonton video ceramah yang mengajak \"hijrah\" ke daerah konflik. Orang tuanya meminta saran Anda. Saran Anda adalah ...",
    options: [
      "Memarahi anak agar berhenti menonton video tersebut",
      "Membiarkan karena itu proses pencarian jati diri",
      "Menyarankan orang tua tetap merangkul anak, mengajak berdialog dengan tokoh agama moderat yang dipercaya, dan menghubungi pihak berwenang atau layanan pencegahan bila ada tanda rencana keberangkatan",
      "Menyarankan orang tua menyita ponsel anak",
      "Menyarankan anak dikirim ke luar kota agar terpisah dari lingkungannya",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Anak yang terpapar paham radikal perlu dirangkul, bukan dimusuhi. Skor 5: merangkul, menghadirkan tokoh moderat, dan melibatkan pihak berwenang bila ada tanda bahaya. Skor 4: memutus akses, tetapi tidak menyentuh pemikiran. Skor 3: memindahkan masalah. Skor 2: menjauhkan anak. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda bertugas di daerah perbatasan. Sekelompok orang menyebarkan selebaran yang mengajak warga memboikot program pembangunan dan menyebut warga yang ikut program sebagai \"pengkhianat bangsa sendiri\" demi kemerdekaan wilayah tersebut. Sikap Anda adalah ...",
    options: [
      "Menghentikan program agar tidak memicu konflik",
      "Menyobek selebaran dan memarahi warga yang membacanya",
      "Tetap menjalankan program dengan pendekatan dialog bersama tokoh adat, agama, dan pemuda, menunjukkan manfaat nyata program, serta melaporkan penyebaran selebaran kepada aparat berwenang",
      "Melaporkan selebaran kepada aparat dan menunggu instruksi",
      "Meminta warga yang ikut program merahasiakan keikutsertaannya",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Ajakan separatis dan intimidasi terhadap warga perlu dihadapi dengan pendekatan kesejahteraan dan dialog, disertai pelaporan. Skor 5: melanjutkan program, melibatkan tokoh setempat, dan melapor. Skor 4: melapor, tetapi pasif. Skor 3: menghindari intimidasi tanpa menyelesaikannya. Skor 2: menyerah pada intimidasi. Skor 1: represif kepada warga.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Saat harga beras naik, beredar pesan berantai yang menuduh pedagang dari suku tertentu sebagai biang kenaikan harga dan mengajak menjarah toko mereka. Sikap Anda adalah ...",
    options: [
      "Ikut membagikan pesan agar warga waspada",
      "Membiarkan karena harga memang sedang naik",
      "Menyampaikan informasi resmi tentang penyebab kenaikan harga, mengingatkan bahwa ajakan menjarah adalah tindakan pidana yang memecah belah, dan melaporkan penyebar pesan kepada pihak berwenang",
      "Menyarankan pedagang tersebut menutup tokonya sementara",
      "Menghapus pesan dari grup tanpa penjelasan",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Mengkambinghitamkan suku tertentu dan mengajak kekerasan adalah bentuk intoleransi yang dapat berkembang menjadi radikalisme. Skor 5: meluruskan dengan informasi resmi, menolak ajakan kekerasan, dan melapor. Skor 4: melindungi korban, tetapi membiarkan provokasi. Skor 3: menghentikan penyebaran tanpa edukasi. Skor 2: abai. Skor 1: ikut menyebarkan provokasi.",
  },
]

export const TKP_QUESTIONS: SeedTKP[] = balanceBestPosition(RAW_TKP)
