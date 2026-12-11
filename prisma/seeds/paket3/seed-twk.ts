import type { SeedPG } from "../types"

/**
 * Paket 3 — 30 soal HOTS Tes Wawasan Kebangsaan (TWK), fokus Layanan & Birokrasi Digital
 * (SPBE, pelayanan di daerah 3T, keamanan data ASN, disinformasi media sosial):
 * Nasionalisme (6) · Integritas (6) · Bela Negara (6) · Empat Konsensus Kebangsaan (6) · Bahasa Indonesia (6).
 * Skenario & angka berbeda dari Paket 1–2. Benar = 5, salah/kosong = 0; kunci tersebar 6 per huruf A–E.
 */
export const TWK_QUESTIONS: SeedPG[] = [
  // ---------------------------------------------------------------- Nasionalisme
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sekelompok pemuda di sebuah kabupaten kepulauan mengembangkan aplikasi layanan administrasi desa berbahasa Indonesia dan bahasa daerah setempat. Sebuah perusahaan asing menawarkan akuisisi dengan syarat seluruh data warga dipindahkan ke server di luar negeri. Para pemuda menolak dan memilih bermitra dengan pemerintah daerah meskipun nilai kontraknya jauh lebih kecil.\n\nSikap para pemuda tersebut paling tepat dinilai sebagai ...",
    options: [
      "Kurang rasional, karena nilai akuisisi yang besar dapat dipakai untuk membangun desa",
      "Proteksionis, karena menghambat masuknya investasi asing di bidang teknologi",
      "Mencerminkan nasionalisme, karena mereka mengutamakan kedaulatan data warga dan kepentingan bangsa di atas keuntungan pribadi",
      "Netral, karena pengelolaan data merupakan urusan bisnis semata",
      "Mencerminkan nasionalisme sempit, karena menolak kerja sama dengan pihak asing",
    ],
    key: "C",
    pembahasan:
      "Nasionalisme di era digital mencakup kesadaran menjaga kedaulatan data warga negara. Para pemuda memilih kepentingan bangsa (data tetap dikelola di dalam negeri bersama pemerintah daerah) walaupun keuntungannya lebih kecil. Mereka tidak menolak kerja sama asing secara mutlak, melainkan menolak syarat yang merugikan kedaulatan data, sehingga bukan nasionalisme sempit (E). Opsi A dan D mengabaikan aspek kedaulatan, sedangkan B keliru karena yang ditolak adalah syaratnya, bukan investasinya.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sebuah video beredar luas di media sosial dengan narasi bahwa salah satu pulau terluar Indonesia \"sudah dijual\" kepada negara lain. Banyak warganet membagikannya disertai kecaman terhadap pemerintah tanpa memeriksa kebenarannya.\n\nSikap warga negara yang paling mencerminkan nasionalisme dalam situasi ini adalah ...",
    options: [
      "Memeriksa informasi ke sumber resmi, tidak ikut menyebarkan, melaporkan konten bila terbukti hoaks, dan membagikan klarifikasi resmi",
      "Ikut membagikan video tersebut agar pemerintah segera bertindak",
      "Menuntut pemutusan hubungan diplomatik dengan negara yang disebut dalam video",
      "Mengabaikan video tersebut karena urusan wilayah adalah tugas TNI",
      "Membuat video tandingan yang menyerang warganet yang menyebarkan hoaks",
    ],
    key: "A",
    pembahasan:
      "Cinta tanah air di ruang digital diwujudkan dengan menjaga kebenaran informasi tentang kedaulatan wilayah. Verifikasi ke sumber resmi, tidak menyebarkan, melaporkan konten hoaks, dan membagikan klarifikasi menekan kepanikan. Membagikan tanpa verifikasi (B) justru memperluas disinformasi, tuntutan diplomatik (C) tidak berdasar fakta, bersikap abai (D) tidak menunjukkan kepedulian, dan menyerang balik (E) memperkeruh suasana.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Panitia pengadaan perangkat komputer di sebuah dinas menemukan dua pilihan di katalog elektronik: produk dalam negeri dengan nilai Tingkat Komponen Dalam Negeri (TKDN) memadai dan spesifikasi sesuai kebutuhan, serta produk impor yang harganya 6% lebih murah. Sebagian anggota panitia menyarankan memilih produk impor demi penghematan.\n\nKeputusan yang paling mencerminkan nasionalisme sekaligus sesuai kebijakan pengadaan pemerintah adalah ...",
    options: [
      "Memilih produk impor karena penghematan anggaran selalu menjadi prioritas utama",
      "Membagi pembelian secara seimbang antara produk impor dan produk dalam negeri",
      "Menunda pengadaan sampai tersedia produk dalam negeri yang lebih murah daripada produk impor",
      "Menyerahkan keputusan kepada penyedia yang menawarkan pengiriman tercepat",
      "Memprioritaskan produk dalam negeri yang memenuhi spesifikasi, sesuai kebijakan Peningkatan Penggunaan Produk Dalam Negeri (P3DN)",
    ],
    key: "E",
    pembahasan:
      "Kebijakan P3DN mewajibkan instansi pemerintah memprioritaskan produk dalam negeri yang telah memenuhi nilai TKDN dan spesifikasi kebutuhan. Langkah ini menggerakkan industri nasional sehingga mencerminkan nasionalisme ekonomi. Selisih harga kecil tidak menjadi alasan mengabaikan kewajiban tersebut (A). Pembagian seimbang (B) tidak berdasar aturan, penundaan (C) menghambat layanan, dan kecepatan pengiriman (D) bukan dasar utama keputusan.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sebuah kementerian meluncurkan aplikasi layanan publik nasional yang seluruh menu, notifikasi, dan panduannya hanya tersedia dalam bahasa Inggris dengan alasan \"agar terlihat modern dan siap bersaing global\".\n\nTanggapan yang paling tepat berdasarkan sikap nasionalisme dan ketentuan UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan adalah ...",
    options: [
      "Tepat, karena bahasa Inggris lebih mudah dipahami generasi muda",
      "Kurang tepat, karena informasi pelayanan umum wajib menggunakan bahasa Indonesia; bahasa asing dapat disertakan sebagai pendamping",
      "Tepat, asalkan aplikasi tersebut juga dapat diakses oleh warga negara asing",
      "Kurang tepat, karena aplikasi pemerintah wajib memakai bahasa daerah masing-masing pengguna",
      "Tepat, karena undang-undang hanya mewajibkan bahasa Indonesia dalam dokumen resmi tertulis",
    ],
    key: "B",
    pembahasan:
      "UU Nomor 24 Tahun 2009 mewajibkan penggunaan bahasa Indonesia dalam informasi yang merupakan pelayanan umum, dan bahasa asing boleh digunakan berdampingan bila diperlukan. Mengutamakan bahasa Indonesia dalam layanan publik juga menunjukkan kebanggaan nasional dan menjamin semua warga dapat memahami layanan. Opsi A, C, dan E membenarkan pelanggaran ketentuan, sedangkan D keliru karena bahasa daerah tidak menggantikan kewajiban berbahasa Indonesia.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Di sebuah kecamatan perbatasan darat, sebagian besar pedagang pasar lebih sering menerima mata uang negara tetangga karena pembelinya banyak berasal dari seberang batas dan penukaran uang di wilayah itu sulit. Seorang camat ingin menertibkan keadaan tersebut tanpa mematikan perekonomian warga.\n\nLangkah yang paling sesuai dengan semangat nasionalisme dan UU Nomor 7 Tahun 2011 tentang Mata Uang adalah ...",
    options: [
      "Melarang seluruh pembeli dari negara tetangga berbelanja di pasar tersebut",
      "Membiarkan kebiasaan tersebut karena sudah berlangsung turun-temurun",
      "Menetapkan nilai tukar sendiri di tingkat kecamatan agar transaksi lebih adil",
      "Mendorong penggunaan rupiah dalam transaksi dengan memperluas layanan penukaran dan pembayaran digital rupiah, disertai sosialisasi kepada pedagang",
      "Menyita mata uang asing yang beredar di pasar agar pedagang jera",
    ],
    key: "D",
    pembahasan:
      "UU Mata Uang mewajibkan penggunaan rupiah dalam transaksi di wilayah NKRI. Rupiah adalah simbol kedaulatan, sehingga penggunaannya di wilayah perbatasan menjadi wujud nasionalisme. Penegakan yang bijak dilakukan dengan memudahkan akses rupiah (penukaran dan pembayaran digital) serta sosialisasi, bukan dengan tindakan yang mematikan ekonomi (A, E) atau membiarkan pelanggaran (B). Kecamatan juga tidak berwenang menetapkan kurs (C).",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Seorang warganet menulis, \"Lebih baik jadi warga negara lain saja, mengurus dokumen di sana cuma lima menit, di sini berhari-hari.\" Unggahan itu memicu perdebatan panjang.\n\nSikap yang paling mencerminkan nasionalisme yang dewasa terhadap kritik tersebut adalah ...",
    options: [
      "Melaporkan pengunggah ke polisi karena dianggap menghina negara",
      "Menyampaikan bahwa kritik terhadap layanan sah dilakukan, lalu mendorong penyampaian keluhan melalui kanal resmi seperti SP4N-LAPOR! dan ikut mengawal perbaikan layanan",
      "Membenarkan unggahan tersebut dan ikut mengajak warga lain pindah kewarganegaraan",
      "Membalas dengan menyebut pengunggah tidak tahu berterima kasih kepada negara",
      "Menganggap kritik itu tidak relevan karena setiap negara memiliki kekurangan",
    ],
    key: "B",
    pembahasan:
      "Nasionalisme yang dewasa tidak anti-kritik. Cinta tanah air diwujudkan dengan ikut memperbaiki kekurangan bangsa melalui jalur yang konstruktif, misalnya menyampaikan aduan lewat SP4N-LAPOR! dan mengawal tindak lanjutnya. Mempidanakan kritik (A) dan menyerang personal (D) tidak proporsional, mengajak pindah kewarganegaraan (C) melemahkan rasa kebangsaan, sedangkan menganggap kritik tidak relevan (E) menutup peluang perbaikan.",
  },

  // ---------------------------------------------------------------- Integritas
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Dimas adalah operator sistem informasi kepegawaian. Seorang sahabatnya meminta Dimas mencarikan alamat rumah dan nomor telepon mantan istrinya, yang juga ASN, dengan alasan ingin \"menyelesaikan urusan keluarga secara baik-baik\".\n\nSikap Dimas yang paling mencerminkan integritas adalah ...",
    options: [
      "Memberikan alamatnya saja, karena alamat bukan data yang terlalu rahasia",
      "Memberikan data tersebut karena tujuannya baik dan untuk urusan keluarga",
      "Meminta sahabatnya mengajukan permohonan tertulis kepada kepala bagian kepegawaian",
      "Menolak dengan tegas karena data pribadi pegawai hanya boleh diakses dan digunakan untuk kepentingan kedinasan",
      "Menanyakan terlebih dahulu kepada mantan istri sahabatnya secara diam-diam",
    ],
    key: "D",
    pembahasan:
      "Integritas menuntut ASN menggunakan kewenangan akses data hanya untuk tujuan kedinasan. UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi juga melarang pengungkapan data pribadi tanpa dasar yang sah. Memberikan sebagian atau seluruh data (A, B) melanggar hukum dan etika, mengarahkan ke atasan (C) tetap membuka jalan penyalahgunaan data untuk kepentingan pribadi, sedangkan menghubungi diam-diam (E) juga memakai akses jabatan untuk urusan pribadi.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Menjelang evaluasi Sistem Pemerintahan Berbasis Elektronik (SPBE), atasan meminta Anda mengunggah tangkapan layar aplikasi layanan yang \"sedang dikembangkan\" sebagai bukti bahwa layanan tersebut sudah beroperasi. Faktanya, aplikasi itu baru berupa rancangan tampilan.\n\nSikap yang paling mencerminkan integritas adalah ...",
    options: [
      "Mengisi bukti dukung sesuai kondisi sebenarnya, menyampaikan alasan kepada atasan, dan melampirkan rencana tindak lanjut pengembangan aplikasi",
      "Mengunggah tangkapan layar tersebut karena aplikasinya memang akan selesai dalam waktu dekat",
      "Mengunggah tangkapan layar, tetapi menambahkan keterangan kecil yang sulit terbaca",
      "Menyerahkan pengisian kepada rekan lain agar Anda tidak terlibat",
      "Menolak mengisi seluruh bukti dukung evaluasi SPBE sebagai bentuk protes",
    ],
    key: "A",
    pembahasan:
      "Integritas berarti jujur dalam pelaporan walaupun ada tekanan untuk memperoleh nilai baik. Bukti dukung yang tidak sesuai fakta termasuk manipulasi data kinerja. Sikap terbaik adalah melaporkan kondisi sebenarnya, berkomunikasi dengan atasan secara santun, dan menunjukkan rencana perbaikan. Opsi B dan C tetap memanipulasi, D menghindari tanggung jawab, dan E menghambat tugas organisasi.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Rahmat dijadwalkan melakukan perjalanan dinas ke sebuah pulau terluar untuk verifikasi data penerima bantuan. Perjalanan batal karena kapal tidak berangkat akibat cuaca buruk. Bendahara mengatakan uang harian tetap dapat dicairkan asalkan Rahmat menandatangani dokumen perjalanan seolah-olah ia sudah berangkat.\n\nTindakan Rahmat yang paling tepat adalah ...",
    options: [
      "Menandatangani dokumen karena pembatalan bukan kesalahannya",
      "Mencairkan separuh uang harian sebagai pengganti biaya transportasi ke pelabuhan",
      "Menandatangani dokumen, lalu menyumbangkan uangnya untuk warga pulau tersebut",
      "Meminta rekan lain yang menandatangani dokumen perjalanan tersebut",
      "Tidak menandatangani dokumen fiktif, melaporkan pembatalan sesuai prosedur, dan hanya mengajukan biaya riil yang benar-benar dikeluarkan sesuai ketentuan",
    ],
    key: "E",
    pembahasan:
      "Menandatangani dokumen perjalanan yang tidak dilakukan termasuk perjalanan dinas fiktif yang merugikan keuangan negara. Integritas menuntut Rahmat menolak, melaporkan pembatalan, dan hanya mempertanggungjawabkan biaya riil sesuai ketentuan. Niat baik menyumbangkan uang (C) tidak menghapus pelanggaran, pencairan sebagian (B) tetap tanpa dasar, dan melibatkan rekan (D) memperluas pelanggaran.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Seusai menjadi narasumber sosialisasi aplikasi layanan, Laras menerima voucer belanja bernilai cukup besar dari panitia sebuah perusahaan penyedia jaringan internet yang sedang menjajaki kerja sama dengan instansinya. Karena sibuk, ia baru teringat soal voucer itu pada hari kerja ke-20 setelah menerimanya.\n\nTindakan Laras yang paling tepat sesuai ketentuan pemberantasan tindak pidana korupsi adalah ...",
    options: [
      "Menyimpan voucer karena sudah lewat batas waktu pelaporan",
      "Membagikan voucer kepada rekan satu tim agar tidak dianggap memperkaya diri sendiri",
      "Segera melaporkan penerimaan voucer tersebut kepada KPK atau unit pengendalian gratifikasi karena masih dalam batas 30 hari kerja",
      "Mengembalikan voucer secara diam-diam tanpa perlu melapor",
      "Menggunakan voucer untuk membeli perlengkapan kantor",
    ],
    key: "C",
    pembahasan:
      "Gratifikasi yang berhubungan dengan jabatan wajib dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima. Laporan dapat disampaikan melalui unit pengendalian gratifikasi di instansinya. Pada hari ke-20 Laras masih dalam tenggat sehingga ia harus segera melapor. Opsi A keliru karena batas waktu belum lewat, B dan E tetap memanfaatkan gratifikasi, sedangkan D menghilangkan jejak pertanggungjawaban yang diatur undang-undang.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Di sebuah kantor kecamatan, operator aplikasi data bantuan sosial biasa memakai akun milik kepala seksi untuk menyetujui data, karena kata sandi akun tersebut sudah \"dibagikan agar pekerjaan cepat selesai\". Anda adalah operator baru yang diminta melakukan hal yang sama.\n\nSikap yang paling mencerminkan integritas adalah ...",
    options: [
      "Mengikuti kebiasaan tersebut karena sudah disetujui kepala seksi",
      "Memakai akun tersebut hanya pada saat kepala seksi sedang cuti",
      "Mengganti kata sandi akun kepala seksi agar hanya Anda yang mengetahuinya",
      "Memakai akun tersebut, tetapi mencatat setiap data yang Anda setujui",
      "Menolak memakai akun orang lain, menjelaskan risikonya, dan mengusulkan pemberian hak akses sesuai kewenangan masing-masing",
    ],
    key: "E",
    pembahasan:
      "Akun aplikasi pemerintah melekat pada kewenangan dan tanggung jawab pemiliknya. Memakai akun orang lain mengaburkan akuntabilitas dan membuka peluang manipulasi data bantuan sosial. Integritas ditunjukkan dengan menolak, menjelaskan risiko, dan mengusulkan pengaturan hak akses yang benar. Opsi A, B, dan D tetap melanggar prinsip akuntabilitas, sedangkan C bahkan mengambil alih akun pejabat lain tanpa wewenang.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang ASN yang memiliki banyak pengikut di media sosial menerima tawaran promosi berbayar dari sebuah merek. Ia berencana membuat konten tersebut di ruang kerjanya pada jam dinas agar tampak \"profesional\", menggunakan kamera milik kantor.\n\nPenilaian yang paling tepat terhadap rencana tersebut adalah ...",
    options: [
      "Tidak masalah, karena konten tersebut sekaligus mempromosikan instansinya",
      "Tidak masalah, asalkan sebagian honor promosi diserahkan kepada kantor",
      "Bertentangan dengan integritas, karena memakai jam kerja dan fasilitas negara untuk kepentingan bisnis pribadi",
      "Tidak masalah, asalkan atasannya ikut tampil dalam konten",
      "Bertentangan dengan integritas hanya jika merek tersebut milik perusahaan asing",
    ],
    key: "C",
    pembahasan:
      "Integritas ASN mencakup pemisahan tegas antara kepentingan pribadi dan kedinasan. Jam kerja dan fasilitas kantor adalah milik negara untuk pelaksanaan tugas, bukan untuk kegiatan komersial pribadi. Menyerahkan sebagian honor (B) atau melibatkan atasan (D) tidak menghapus penyalahgunaan, klaim promosi instansi (A) hanya pembenaran, dan asal merek (E) tidak relevan.",
  },

  // ---------------------------------------------------------------- Bela Negara
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Saat menelusuri internet, seorang ASN menemukan berkas berisi nama, NIK, dan riwayat jabatan ribuan pegawai instansinya yang diperjualbelikan di sebuah forum gelap.\n\nTindakan yang paling mencerminkan sikap bela negara di ranah siber adalah ...",
    options: [
      "Mengunduh berkas tersebut untuk memastikan datanya sendiri ikut bocor",
      "Segera melaporkan temuan kepada tim tanggap insiden siber (CSIRT) instansi atau BSSN tanpa mengunduh maupun menyebarkan berkas tersebut",
      "Membagikan tautan forum tersebut ke grup pegawai agar semua waspada",
      "Menghubungi penjual data untuk menegosiasikan penghapusan berkas",
      "Mengunggah tangkapan layar ke media sosial agar instansi segera bertindak",
    ],
    key: "B",
    pembahasan:
      "Ancaman terhadap kedaulatan dan keamanan negara kini juga berbentuk serangan siber dan kebocoran data. Wujud bela negara yang tepat adalah melapor kepada pihak berwenang (CSIRT instansi atau BSSN) agar insiden ditangani, tanpa memperluas penyebaran data. Mengunduh, membagikan tautan, atau mengunggah tangkapan layar (A, C, E) justru memperluas kebocoran, sedangkan bernegosiasi dengan pelaku (D) berisiko dan bukan kewenangannya.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara merumuskan nilai dasar bela negara.\n\nYang BUKAN termasuk nilai dasar bela negara menurut undang-undang tersebut adalah ...",
    options: [
      "Cinta tanah air",
      "Sadar berbangsa dan bernegara",
      "Setia kepada Pancasila sebagai ideologi negara",
      "Kewajiban mengikuti pendidikan militer bagi setiap warga negara",
      "Rela berkorban untuk bangsa dan negara",
    ],
    key: "D",
    pembahasan:
      "Nilai dasar bela negara dalam UU Nomor 23 Tahun 2019 meliputi cinta tanah air, sadar berbangsa dan bernegara, setia kepada Pancasila sebagai ideologi negara, rela berkorban untuk bangsa dan negara, serta kemampuan awal bela negara. Undang-undang tersebut tidak mewajibkan pendidikan militer bagi setiap warga negara; keikutsertaan dalam Komponen Cadangan bersifat sukarela.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 1,
    prompt:
      "Seorang guru bertahan mengajar di sekolah satu atap di desa terpencil yang hanya terhubung internet satelit pada jam tertentu. Ia menyusun materi luring, melatih guru lain memakai platform belajar daring, dan menolak tawaran pindah ke kota.\n\nPerilaku guru tersebut paling tepat dikategorikan sebagai ...",
    options: [
      "Bela negara nonfisik melalui pengabdian sesuai profesi untuk memajukan pendidikan di daerah tertinggal",
      "Bela negara fisik karena ia bertugas di wilayah yang dekat dengan perbatasan",
      "Pelaksanaan kewajiban administratif sebagai guru, bukan bela negara",
      "Bela negara hanya apabila guru tersebut berstatus ASN",
      "Kegiatan sosial pribadi yang tidak berkaitan dengan pertahanan negara",
    ],
    key: "A",
    pembahasan:
      "Bela negara tidak terbatas pada kegiatan militer. Pengabdian sesuai profesi demi kemajuan bangsa, seperti meningkatkan mutu pendidikan di daerah 3T, merupakan bela negara nonfisik. Opsi B keliru karena tidak ada kegiatan fisik pertahanan, C dan E mengecilkan makna bela negara, dan D keliru karena bela negara adalah hak dan kewajiban setiap warga negara, bukan hanya ASN.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Peneliti keamanan siber menemukan jaringan ratusan akun bot yang serentak menyebarkan narasi pemisahan sebuah provinsi dari Indonesia, lengkap dengan video lama yang dipotong dan diberi keterangan palsu. Akun-akun itu dikendalikan dari luar negeri.\n\nRespons warga negara yang paling tepat sebagai wujud bela negara menghadapi ancaman nonmiliter tersebut adalah ...",
    options: [
      "Membalas setiap unggahan akun bot dengan kata-kata kasar",
      "Menyebarkan video tandingan yang juga dipotong agar narasi seimbang",
      "Menutup akun media sosial pribadi supaya tidak terpapar konten tersebut",
      "Meningkatkan literasi digital, memverifikasi informasi sebelum berbagi, serta melaporkan akun dan konten tersebut kepada platform dan kanal aduan konten pemerintah",
      "Menuntut pemerintah memblokir seluruh platform media sosial asing",
    ],
    key: "D",
    pembahasan:
      "Operasi pengaruh melalui disinformasi termasuk ancaman nonmiliter terhadap persatuan bangsa. Bela negara di ranah digital diwujudkan dengan literasi, verifikasi, dan pelaporan agar konten ditindak tanpa memperluas penyebarannya. Membalas dengan kasar (A) meningkatkan interaksi yang menguntungkan algoritma, konten tandingan yang manipulatif (B) sama-sama disinformasi, menutup akun (C) bersifat pasif, dan pemblokiran total (E) tidak proporsional.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Pasal 30 ayat (2) UUD NRI Tahun 1945 menyatakan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta.\n\nBerdasarkan pasal tersebut, kedudukan rakyat dalam sistem pertahanan dan keamanan rakyat semesta adalah sebagai ...",
    options: [
      "Kekuatan utama bersama TNI",
      "Kekuatan pendukung, dengan TNI dan Polri sebagai kekuatan utama",
      "Kekuatan cadangan yang hanya dimobilisasi saat perang",
      "Pengawas pelaksanaan tugas TNI dan Polri",
      "Kekuatan utama di bidang keamanan, sedangkan TNI di bidang pertahanan",
    ],
    key: "B",
    pembahasan:
      "Pasal 30 ayat (2) UUD NRI Tahun 1945 menegaskan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung. Opsi lain tidak sesuai dengan rumusan pasal tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Sistem informasi kependudukan sebuah desa terkena serangan ransomware. Seluruh data terkunci, dan pelaku meminta tebusan dalam bentuk aset kripto. Kepala desa mempertimbangkan membayar tebusan dari dana desa agar layanan cepat pulih.\n\nLangkah yang paling tepat sebagai wujud bela negara dan sesuai tata kelola keamanan informasi adalah ...",
    options: [
      "Membayar tebusan karena pemulihan layanan warga adalah prioritas utama",
      "Mematikan sistem selamanya dan kembali sepenuhnya ke pencatatan manual",
      "Tidak membayar tebusan, mengisolasi sistem yang terdampak, melaporkan insiden kepada CSIRT pemerintah daerah atau BSSN, dan memulihkan data dari cadangan",
      "Menunggu pelaku menurunkan nilai tebusan sebelum memutuskan",
      "Menyembunyikan insiden dari warga agar tidak terjadi kepanikan",
    ],
    key: "C",
    pembahasan:
      "Membayar tebusan memakai keuangan negara mendanai kejahatan siber dan tidak menjamin data kembali. Bela negara di ranah siber diwujudkan dengan penanganan insiden yang benar: isolasi sistem, pelaporan kepada CSIRT atau BSSN, dan pemulihan dari cadangan. Opsi A dan D menuruti pelaku, B berlebihan dan menghambat layanan, sedangkan E bertentangan dengan prinsip transparansi.",
  },

  // ---------------------------------------------------------------- Empat Konsensus Kebangsaan
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Pancasila",
    difficulty: 2,
    prompt:
      "Sebuah pemerintah kabupaten berencana menutup semua loket layanan tatap muka dan mewajibkan seluruh layanan melalui aplikasi. Padahal, sepertiga desa di wilayah itu belum terjangkau sinyal internet yang stabil.\n\nSila Pancasila yang paling relevan dijadikan dasar untuk tetap mempertahankan layanan tatap muka di wilayah tersebut adalah ...",
    options: [
      "Sila kelima, karena setiap warga berhak memperoleh pelayanan yang adil tanpa terhalang kondisi geografis dan infrastruktur",
      "Sila kedua, karena aplikasi digital tidak mencerminkan nilai kemanusiaan",
      "Sila ketiga, karena layanan tatap muka memperkuat persatuan warga desa",
      "Sila keempat, karena penutupan loket tidak dimusyawarahkan dengan DPRD",
      "Sila pertama, karena layanan publik harus menghormati kepercayaan warga",
    ],
    key: "A",
    pembahasan:
      "Sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia, menuntut pemerataan akses layanan publik. Transformasi digital tidak boleh meninggalkan warga yang belum terjangkau infrastruktur, sehingga layanan tatap muka tetap dibutuhkan sebagai alternatif. Opsi B keliru karena digitalisasi tidak bertentangan dengan kemanusiaan, sedangkan C, D, dan E kurang tepat menggambarkan inti persoalan, yaitu ketimpangan akses.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 2,
    prompt:
      "Pemerintah membangun menara pemancar sinyal (BTS) di desa-desa terpencil agar warga dapat mengakses informasi dan layanan publik secara daring.\n\nKebijakan tersebut merupakan upaya memenuhi hak konstitusional warga negara yang dijamin dalam UUD NRI Tahun 1945, yaitu hak ...",
    options: [
      "Atas pekerjaan dan penghidupan yang layak bagi kemanusiaan (Pasal 27 ayat (2))",
      "Untuk memajukan diri dalam memperjuangkan haknya secara kolektif (Pasal 28C ayat (2))",
      "Atas jaminan sosial (Pasal 28H ayat (3))",
      "Untuk hidup serta mempertahankan hidup dan kehidupannya (Pasal 28A)",
      "Untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya (Pasal 28F)",
    ],
    key: "E",
    pembahasan:
      "Pasal 28F UUD NRI Tahun 1945 menjamin hak setiap orang untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya, serta hak mencari, memperoleh, memiliki, menyimpan, mengolah, dan menyampaikan informasi dengan segala jenis saluran yang tersedia. Pembangunan BTS di daerah terpencil adalah upaya negara memenuhi hak tersebut. Pasal-pasal lain mengatur hak yang berbeda.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 3,
    prompt:
      "Sebelum UU Pelindungan Data Pribadi disahkan, para pakar hukum sering merujuk satu ketentuan UUD NRI Tahun 1945 sebagai dasar konstitusional bahwa negara wajib melindungi data pribadi warganya. Ketentuan itu menjamin hak atas perlindungan diri pribadi, keluarga, kehormatan, martabat, dan harta benda yang di bawah kekuasaannya.\n\nKetentuan yang dimaksud adalah ...",
    options: [
      "Pasal 28G ayat (1)",
      "Pasal 28D ayat (1)",
      "Pasal 28E ayat (3)",
      "Pasal 28I ayat (2)",
      "Pasal 28J ayat (2)",
    ],
    key: "A",
    pembahasan:
      "Pasal 28G ayat (1) UUD NRI Tahun 1945 menjamin hak setiap orang atas perlindungan diri pribadi, keluarga, kehormatan, martabat, dan harta benda yang di bawah kekuasaannya, serta rasa aman. Ketentuan ini menjadi dasar konstitusional pelindungan data pribadi. Pasal 28D ayat (1) mengatur kepastian hukum yang adil, 28E ayat (3) kebebasan berserikat dan berpendapat, 28I ayat (2) bebas dari perlakuan diskriminatif, dan 28J ayat (2) pembatasan hak asasi oleh undang-undang.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — NKRI",
    difficulty: 3,
    prompt:
      "Sebuah pemerintah provinsi menolak menghubungkan aplikasi layanannya dengan platform layanan digital nasional dan Satu Data Indonesia. Alasannya, \"otonomi daerah memberi kebebasan penuh untuk mengatur sistem sendiri.\" Akibatnya, warga harus mendaftar ulang di setiap aplikasi.\n\nPenilaian yang paling tepat berdasarkan prinsip Negara Kesatuan Republik Indonesia adalah ...",
    options: [
      "Tepat, karena otonomi daerah dijalankan seluas-luasnya tanpa batas",
      "Tepat, asalkan aplikasi daerah lebih baik daripada aplikasi nasional",
      "Kurang tepat, karena seluruh urusan pemerintahan daerah telah ditarik ke pusat",
      "Tepat, karena pemerintah pusat tidak berwenang mengatur sistem elektronik daerah",
      "Kurang tepat, karena otonomi daerah dijalankan dalam kerangka NKRI sehingga daerah tetap terikat pada norma, standar, dan kebijakan nasional, termasuk keterpaduan SPBE",
    ],
    key: "E",
    pembahasan:
      "Pasal 18 UUD NRI Tahun 1945 memberikan otonomi seluas-luasnya kepada daerah, tetapi dalam kerangka Negara Kesatuan. Daerah tetap terikat pada norma, standar, prosedur, dan kriteria yang ditetapkan pemerintah pusat, termasuk arsitektur dan keterpaduan SPBE. Otonomi bukan kebebasan tanpa batas (A, D), kualitas aplikasi (B) tidak menghapus kewajiban keterpaduan, dan opsi C keliru karena urusan daerah tidak ditarik seluruhnya ke pusat.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Bhinneka Tunggal Ika",
    difficulty: 2,
    prompt:
      "Video lama tentang bentrokan antarwarga di daerah lain diunggah ulang dengan keterangan seolah-olah peristiwa itu terjadi kemarin di kota Anda. Unggahan itu disertai ajakan \"membalas\" terhadap kelompok etnis tertentu yang tinggal di kota tersebut.\n\nSikap yang paling sesuai dengan nilai Bhinneka Tunggal Ika adalah ...",
    options: [
      "Ikut waspada dengan menghindari tempat tinggal kelompok etnis yang disebut dalam unggahan",
      "Membagikan video tersebut ke grup keluarga agar mereka berhati-hati",
      "Menunggu siapa yang benar sebelum menentukan sikap terhadap kelompok tersebut",
      "Memeriksa fakta, tidak menyebarkan, melaporkan unggahan provokatif, dan menyampaikan informasi yang benar untuk menjaga kerukunan warga",
      "Membalas unggahan dengan menyudutkan kelompok etnis pengunggah",
    ],
    key: "D",
    pembahasan:
      "Bhinneka Tunggal Ika menuntut kita menjaga persatuan di tengah keberagaman, termasuk menolak provokasi berbasis suku. Video daur ulang dengan keterangan palsu adalah disinformasi yang dapat memicu konflik horizontal. Langkah terbaik adalah verifikasi, tidak menyebarkan, melapor, dan menenangkan dengan informasi yang benar. Opsi A dan C sudah termakan prasangka, B memperluas penyebaran, dan E membalas dengan prasangka serupa.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Pancasila",
    difficulty: 2,
    prompt:
      "Pancasila sering disebut sebagai ideologi terbuka sehingga dapat menjadi pedoman dalam menghadapi perkembangan teknologi seperti kecerdasan artifisial dan layanan digital.\n\nMakna Pancasila sebagai ideologi terbuka yang paling tepat adalah ...",
    options: [
      "Nilai-nilai Pancasila dapat diganti dengan ideologi lain yang lebih modern",
      "Pancasila hanya berlaku bagi penyelenggara negara, tidak bagi warga",
      "Nilai dasar Pancasila tetap, sedangkan nilai instrumental dan nilai praktisnya dapat dikembangkan sesuai dinamika zaman",
      "Setiap kelompok masyarakat bebas menafsirkan sila-sila Pancasila sesuai kepentingannya",
      "Pancasila terbuka untuk diubah rumusannya melalui amendemen UUD",
    ],
    key: "C",
    pembahasan:
      "Pancasila sebagai ideologi terbuka berarti nilai dasarnya tetap dan tidak berubah, sedangkan penjabarannya dalam kebijakan (nilai instrumental) dan pelaksanaannya (nilai praktis) dapat menyesuaikan perkembangan zaman, termasuk perkembangan teknologi. Opsi A, D, dan E bertentangan dengan kedudukan Pancasila sebagai dasar negara, sedangkan B keliru karena Pancasila berlaku bagi seluruh warga negara.",
  },

  // ---------------------------------------------------------------- Bahasa Indonesia
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kata Baku",
    difficulty: 1,
    prompt: "Kalimat berikut yang seluruh katanya baku adalah ...",
    options: [
      "Petugas melakukan standarisasi format data agar analisa lebih mudah.",
      "Petugas melakukan standardisasi format data agar analisis lebih mudah.",
      "Petugas melakukan standardisasi format data agar analisa lebih mudah.",
      "Petugas melakukan standarisasi format data agar analisis lebih mudah.",
      "Petugas melaksanakan standarisasi format data supaya analisis lebih mudah.",
    ],
    key: "B",
    pembahasan:
      "Bentuk baku menurut KBBI adalah \"standardisasi\" (bukan standarisasi) dan \"analisis\" (bukan analisa). Hanya opsi B yang memakai kedua bentuk baku tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 2,
    prompt:
      "Bacalah teks berikut.\n\n\"Banyak daerah berlomba membuat aplikasi layanan publik. Akibatnya, satu kabupaten bisa memiliki puluhan aplikasi yang tidak saling terhubung, dan warga harus mengisi data yang sama berulang kali. Integrasi layanan baru akan memangkas waktu warga jika setiap instansi memakai standar data dan kode referensi yang sama. Tanpa itu, integrasi hanya memindahkan antrean dari loket ke layar.\"\n\nSimpulan yang paling tepat berdasarkan teks tersebut adalah ...",
    options: [
      "Pembuatan aplikasi layanan publik oleh daerah sebaiknya dihentikan",
      "Integrasi layanan bermanfaat bagi warga apabila didukung keseragaman standar data antarinstansi",
      "Warga lebih menyukai layanan di loket daripada layanan melalui aplikasi",
      "Jumlah aplikasi di setiap kabupaten perlu dibatasi paling banyak sepuluh",
      "Antrean di loket layanan akan hilang setelah semua layanan diintegrasikan",
    ],
    key: "B",
    pembahasan:
      "Gagasan utama teks adalah bahwa integrasi layanan baru efektif jika instansi memakai standar data dan kode referensi yang sama. Opsi A dan D tidak dinyatakan dalam teks, C tidak didukung data, dan E bertentangan dengan kalimat terakhir yang menyebut integrasi tanpa standar hanya memindahkan antrean.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 2,
    prompt: "Kalimat berikut yang penulisan kata \"pun\"-nya sesuai dengan EYD Edisi V adalah ...",
    options: [
      "Apa pun alasannya, kata sandi tidak boleh dibagikan kepada siapa pun, termasuk rekan satu tim.",
      "Apapun alasannya, kata sandi tidak boleh dibagikan kepada siapapun, termasuk rekan satu tim.",
      "Apa pun alasannya, kata sandi tidak boleh dibagikan kepada siapapun, termasuk rekan satu tim.",
      "Apapun alasannya, kata sandi tidak boleh dibagikan kepada siapa pun, termasuk rekan satu tim.",
      "Apa-pun alasannya, kata sandi tidak boleh dibagikan kepada siapa-pun, termasuk rekan satu tim.",
    ],
    key: "A",
    pembahasan:
      "Partikel \"pun\" ditulis terpisah dari kata yang mendahuluinya, sehingga yang benar \"apa pun\" dan \"siapa pun\". Partikel ini ditulis serangkai hanya pada kata penghubung yang sudah padu, seperti adapun, meskipun, walaupun, dan sekalipun (bermakna 'walaupun'). Opsi E keliru karena memakai tanda hubung.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kalimat Efektif",
    difficulty: 2,
    prompt: "Pesan berikut akan dikirim ke seluruh pegawai melalui aplikasi persuratan. Kalimat yang paling efektif dan bebas pemborosan kata adalah ...",
    options: [
      "Para pegawai-pegawai yang belum mengaktifkan autentikasi dua faktor diminta segera melakukannya.",
      "Agar supaya akun aman, pegawai diminta mengaktifkan autentikasi dua faktor.",
      "Demi untuk keamanan akun, autentikasi dua faktor harus diaktifkan oleh para pegawai.",
      "Bagi pegawai yang belum mengaktifkan autentikasi dua faktor, maka diminta segera melakukannya.",
      "Pegawai yang belum mengaktifkan autentikasi dua faktor diminta segera melakukannya.",
    ],
    key: "E",
    pembahasan:
      "Kalimat efektif tidak mengandung pemborosan kata dan memiliki subjek yang jelas. Opsi A mengandung bentuk jamak ganda (para dan pengulangan kata), B dan C mengandung kata bersinonim yang dipakai bersamaan (agar supaya, demi untuk), sedangkan D kehilangan subjek karena diawali kata depan \"bagi\" dan diikuti \"maka\". Opsi E ringkas, logis, dan bersubjek jelas.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 2,
    prompt: "Kalimat berikut yang penulisan kata depan dan imbuhan di-nya tepat adalah ...",
    options: [
      "Berkas yang di unggah diaplikasi itu tersimpan diserver pusat.",
      "Berkas yang diunggah diaplikasi itu tersimpan di server pusat.",
      "Berkas yang di unggah di aplikasi itu tersimpan di server pusat.",
      "Berkas yang diunggah di aplikasi itu tersimpan di server pusat, bukan di komputer kantor.",
      "Berkas yang diunggah di aplikasi itu tersimpan diserver pusat, bukan dikomputer kantor.",
    ],
    key: "D",
    pembahasan:
      "Imbuhan di- yang membentuk kata kerja pasif ditulis serangkai (diunggah), sedangkan kata depan di yang menunjukkan tempat ditulis terpisah (di aplikasi, di server, di komputer). Hanya opsi D yang menerapkan kedua aturan itu dengan benar.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah argumen berikut.\n\n\"Setelah aplikasi pengaduan warga diperbarui tiga bulan lalu, jumlah aduan yang masuk turun 60%. Ini membuktikan bahwa masyarakat makin puas terhadap layanan pemerintah kota.\"\n\nPernyataan yang paling melemahkan argumen tersebut adalah ...",
    options: [
      "Jumlah penduduk kota tidak berubah dalam tiga bulan terakhir",
      "Pemerintah kota juga memperbaiki beberapa ruas jalan dalam periode yang sama",
      "Survei warga menunjukkan banyak pengguna gagal masuk ke aplikasi versi baru karena proses pendaftaran menjadi jauh lebih rumit",
      "Aplikasi versi baru memiliki tampilan yang lebih menarik daripada versi lama",
      "Kota lain mengalami penurunan jumlah aduan pada periode yang sama",
    ],
    key: "C",
    pembahasan:
      "Argumen mengasumsikan penurunan jumlah aduan disebabkan meningkatnya kepuasan warga. Opsi C menunjukkan penjelasan lain: aduan turun karena warga kesulitan memakai aplikasi baru, bukan karena puas, sehingga paling melemahkan. Opsi A dan D cenderung netral atau menguatkan, B tidak berkaitan langsung, dan E tanpa penjelasan penyebab tidak cukup melemahkan.",
  },
]
