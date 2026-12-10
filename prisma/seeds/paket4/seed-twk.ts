import type { SeedPG } from "../types"

/**
 * Paket 4 — 30 soal HOTS Tes Wawasan Kebangsaan (TWK), fokus Kebijakan Publik & Asta Cita
 * (ketahanan pangan & energi, hilirisasi, netralitas ASN, konflik kepentingan pengadaan, sinergi lintas instansi):
 * Nasionalisme (6) · Integritas (6) · Bela Negara (6) · Empat Konsensus Kebangsaan (6) · Bahasa Indonesia (6).
 * Skenario & angka berbeda dari Paket 1–3. Benar = 5, salah/kosong = 0; kunci tersebar 6 per huruf A–E.
 */
export const TWK_QUESTIONS: SeedPG[] = [
  // ---------------------------------------------------------------- Nasionalisme
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Saat harga beras impor sedang murah, sekelompok petani muda di sebuah kabupaten tetap mengembangkan sawah dengan benih unggul lokal, mesin tanam modern, dan penggilingan milik koperasi. Mereka juga menjual beras bermerek daerah secara daring. Sebagian orang menilai langkah itu \"tidak menguntungkan\".\n\nPenilaian yang paling tepat terhadap langkah para petani muda tersebut adalah ...",
    options: [
      "Tidak rasional, karena membeli beras impor yang murah lebih efisien bagi konsumen",
      "Bersifat sementara, karena usaha tani tidak lagi diminati generasi muda",
      "Hanya bermanfaat bagi kelompok tani itu sendiri",
      "Mencerminkan nasionalisme ekonomi, karena memperkuat kemandirian pangan dan nilai tambah produksi dalam negeri",
      "Mencerminkan nasionalisme hanya apabila beras tersebut diekspor",
    ],
    key: "D",
    pembahasan:
      "Kemandirian pangan adalah bagian dari kedaulatan bangsa. Para petani muda memperkuat produksi dalam negeri, menambah nilai melalui pengolahan dan merek lokal, serta menggerakkan ekonomi desa. Sikap ini mencerminkan nasionalisme ekonomi. Opsi A hanya melihat harga jangka pendek, B dan C mengecilkan dampaknya, sedangkan E keliru karena nasionalisme tidak bergantung pada ekspor.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sebuah sekolah di Maluku menyusun menu program makan bergizi dengan memadukan sagu, ikan, dan sayuran lokal, menggantikan sebagian roti berbahan gandum impor. Gizinya tetap memenuhi standar ahli gizi.\n\nNilai kebangsaan yang paling menonjol dari kebijakan tersebut adalah ...",
    options: [
      "Menolak semua bahan pangan yang berasal dari luar negeri",
      "Cinta tanah air melalui penganekaragaman pangan berbasis potensi lokal yang mendukung kemandirian pangan",
      "Menghemat anggaran sekolah karena bahan lokal selalu lebih murah",
      "Melestarikan budaya daerah tanpa memperhatikan kebutuhan gizi",
      "Mematuhi instruksi pemerintah daerah secara administratif",
    ],
    key: "B",
    pembahasan:
      "Penganekaragaman pangan berbasis potensi lokal mengurangi ketergantungan pada bahan impor, menguatkan petani dan nelayan setempat, dan tetap memenuhi gizi. Itulah wujud cinta tanah air dalam ketahanan pangan. Opsi A terlalu ekstrem, C belum tentu benar dan bukan nilai kebangsaan, D keliru karena gizi tetap diperhatikan, dan E hanya melihat sisi administratif.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Warga sebuah desa di pegunungan yang belum teraliri listrik PLN bergotong royong membangun pembangkit listrik tenaga mikrohidro dengan dukungan dana desa dan pendampingan perguruan tinggi. Sebelumnya, mereka bergantung pada genset berbahan bakar solar.\n\nSikap warga tersebut paling tepat mencerminkan ...",
    options: [
      "Ketidakpercayaan terhadap program elektrifikasi pemerintah",
      "Upaya menghindari pembayaran tagihan listrik",
      "Sikap kedaerahan yang menolak campur tangan pusat",
      "Pemborosan dana desa untuk proyek berisiko tinggi",
      "Kemandirian dan kepedulian membangun ketahanan energi bangsa dengan memanfaatkan potensi energi terbarukan setempat",
    ],
    key: "E",
    pembahasan:
      "Ketahanan energi menjadi salah satu prioritas pembangunan nasional. Warga memanfaatkan potensi air setempat secara gotong royong, mengurangi ketergantungan pada BBM, dan bermitra dengan perguruan tinggi. Ini mencerminkan kemandirian dan kepedulian kebangsaan. Opsi A, B, C, dan D menafsirkan inisiatif positif tersebut secara keliru.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Seorang pengusaha di Sulawesi selama ini mengekspor biji kakao mentah karena perputaran uangnya cepat. Ia kemudian membangun pabrik pengolahan kakao menjadi pasta dan bubuk cokelat di daerahnya, menyerap tenaga kerja lokal, dan bermitra dengan petani, walaupun keuntungannya baru terasa beberapa tahun kemudian.\n\nKeputusan tersebut paling tepat dinilai sebagai ...",
    options: [
      "Wujud nasionalisme ekonomi melalui hilirisasi yang meningkatkan nilai tambah komoditas di dalam negeri",
      "Keputusan bisnis murni yang tidak berkaitan dengan nilai kebangsaan",
      "Langkah yang merugikan petani karena harga biji kakao menjadi turun",
      "Upaya monopoli usaha pengolahan kakao di daerah tersebut",
      "Bentuk proteksionisme yang menghambat perdagangan bebas",
    ],
    key: "A",
    pembahasan:
      "Hilirisasi menjadikan nilai tambah komoditas dinikmati di dalam negeri: lapangan kerja, pendapatan daerah, dan kemitraan dengan petani. Memilih jalan yang manfaatnya lebih luas bagi bangsa, meskipun keuntungan pribadinya lebih lambat, mencerminkan nasionalisme ekonomi. Opsi C dan D tidak didukung informasi soal, sedangkan B dan E mengabaikan dimensi kebangsaannya.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sebuah video viral menyebut beras produksi petani di daerah tertentu \"mengandung bahan berbahaya\" tanpa menyebut sumber uji laboratorium. Video itu ditutup dengan ajakan beralih ke beras impor bermerek tertentu.\n\nSikap yang paling mencerminkan nasionalisme yang kritis adalah ...",
    options: [
      "Beralih ke beras impor sampai ada kejelasan",
      "Membagikan video itu agar petani segera memperbaiki kualitas berasnya",
      "Memeriksa klarifikasi dari otoritas keamanan pangan, tidak ikut menyebarkan, dan mendukung produk petani lokal yang terbukti aman",
      "Menyerang pembuat video dengan ujaran kebencian",
      "Menuntut pemerintah menutup seluruh impor beras",
    ],
    key: "C",
    pembahasan:
      "Nasionalisme yang kritis tidak mudah terprovokasi dan tetap berpijak pada fakta. Video tanpa sumber yang diakhiri promosi produk tertentu patut dicurigai sebagai disinformasi yang merugikan petani. Langkah tepat: cek klarifikasi otoritas berwenang, tidak menyebarkan, dan mendukung produk lokal yang aman. Opsi A dan B termakan disinformasi, D melanggar etika, dan E tidak proporsional.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Dalam proyek pembangunan pabrik pengolahan rumput laut di sebuah kabupaten pesisir, investor berencana mendatangkan hampir seluruh tenaga kerja dari luar negeri dengan alasan pekerja lokal belum terampil.\n\nSikap pemerintah daerah yang paling mencerminkan nasionalisme sekaligus tetap mendukung investasi adalah ...",
    options: [
      "Mewajibkan pengutamaan tenaga kerja lokal sesuai ketentuan, menyiapkan pelatihan bersama investor, dan mengizinkan tenaga ahli asing secara terbatas disertai alih keterampilan",
      "Menolak investasi tersebut sampai seluruh pekerja berasal dari daerah setempat",
      "Menyetujui rencana investor karena investasi lebih penting daripada tenaga kerja",
      "Meminta investor membayar kompensasi kepada warga sebagai pengganti lapangan kerja",
      "Menyerahkan urusan tenaga kerja sepenuhnya kepada mekanisme pasar",
    ],
    key: "A",
    pembahasan:
      "Nasionalisme dalam investasi berarti memastikan rakyat setempat ikut menikmati manfaatnya tanpa menutup diri. Pengutamaan tenaga kerja lokal, pelatihan, dan alih keterampilan dari tenaga ahli asing yang dibatasi adalah jalan tengah yang sesuai aturan ketenagakerjaan. Opsi B menutup investasi, C dan E mengabaikan kepentingan warga, dan D tidak menyelesaikan masalah keterampilan.",
  },

  // ---------------------------------------------------------------- Integritas
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Hendra ditunjuk sebagai pejabat pembuat komitmen (PPK) dalam pengadaan traktor untuk kelompok tani. Ia kemudian mengetahui bahwa perusahaan milik adik iparnya ikut serta sebagai calon penyedia.\n\nSikap Hendra yang paling mencerminkan integritas adalah ...",
    options: [
      "Tetap menjalankan tugas karena perusahaan adik iparnya memang berpengalaman",
      "Meminta adik iparnya mundur diam-diam dari pengadaan",
      "Menyatakan adanya konflik kepentingan kepada atasan secara tertulis dan meminta tidak dilibatkan dalam proses pengadaan tersebut",
      "Tetap bertugas, tetapi memberi nilai lebih rendah kepada perusahaan adik iparnya",
      "Merahasiakan hubungan keluarga agar proses pengadaan tidak tertunda",
    ],
    key: "C",
    pembahasan:
      "Etika pengadaan barang/jasa pemerintah mewajibkan para pihak menghindari dan mencegah pertentangan kepentingan. Integritas ditunjukkan dengan mengungkapkan konflik kepentingan secara terbuka dan menarik diri dari proses. Opsi A dan E menyembunyikan konflik, B tetap memakai pengaruh pribadi, dan D justru tidak adil terhadap peserta lain.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Seorang anggota kelompok kerja pemilihan pengadaan pompa irigasi dihubungi calon penyedia yang meminta \"sekadar gambaran\" nilai harga perkiraan sendiri (HPS) sebelum dokumen pengadaan diumumkan. Penyedia itu juga menawarkan \"uang transportasi\".\n\nTindakan yang paling tepat adalah ...",
    options: [
      "Memberikan gambaran kisaran saja tanpa angka pasti",
      "Menerima uang transportasi, tetapi tidak memberikan informasi apa pun",
      "Menyarankan penyedia menunggu pengumuman sambil tetap menjalin komunikasi",
      "Menolak memberi informasi dan menolak pemberian, mendokumentasikan kejadian, lalu melaporkannya kepada atasan atau unit pengendalian gratifikasi",
      "Memberikan informasi yang sama kepada semua calon penyedia agar adil",
    ],
    key: "D",
    pembahasan:
      "Membocorkan informasi pengadaan sebelum waktunya dan menerima pemberian dari calon penyedia mengarah pada persekongkolan dan korupsi. Integritas menuntut penolakan tegas, dokumentasi, dan pelaporan. Opsi A dan E tetap membocorkan informasi lebih awal, B menerima pemberian yang patut diduga gratifikasi, dan C membuka ruang komunikasi yang tidak semestinya.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Atasan meminta Rina menyusun spesifikasi teknis pengadaan panel surya untuk kantor desa dengan mencantumkan ukuran, warna bingkai, dan kode komponen yang hanya dimiliki satu merek tertentu. Padahal, beberapa merek lain mampu memenuhi kebutuhan daya yang sama.\n\nSikap Rina yang paling mencerminkan integritas adalah ...",
    options: [
      "Menyusun spesifikasi sesuai permintaan atasan karena itu perintah dinas",
      "Menambahkan nama merek lain dalam spesifikasi tanpa memberi tahu atasan",
      "Menolak menyusun spesifikasi dan meminta dipindahkan ke tugas lain",
      "Menyusun spesifikasi sesuai permintaan, tetapi menyimpan bukti untuk berjaga-jaga",
      "Menyusun spesifikasi berdasarkan kebutuhan fungsional yang dapat dipenuhi banyak penyedia, serta menyampaikan alasan dan ketentuannya kepada atasan secara santun",
    ],
    key: "E",
    pembahasan:
      "Spesifikasi yang mengarah ke satu merek tanpa alasan teknis yang sah membatasi persaingan dan berpotensi merugikan negara. Integritas berarti menyusun spesifikasi berbasis kebutuhan fungsional dan menjelaskannya kepada atasan secara santun. Opsi A dan D tetap terlibat dalam penyimpangan, B tidak transparan, dan C menghindari tanggung jawab tanpa memperbaiki keadaan.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Menjelang pemilihan kepala daerah, sepupu Arif maju sebagai calon bupati. Keluarga meminta Arif, seorang ASN, memasang foto bersama pasangan calon itu di status media sosialnya dan ikut menghadiri deklarasi pemenangan.\n\nSikap Arif yang paling tepat adalah ...",
    options: [
      "Memasang foto tanpa keterangan dukungan agar tidak melanggar aturan",
      "Menolak dengan santun karena ASN wajib menjaga netralitas, dan menyalurkan hak pilihnya secara rahasia di TPS",
      "Menghadiri deklarasi tanpa memakai atribut pasangan calon",
      "Mendukung secara diam-diam melalui akun media sosial anonim",
      "Mengambil cuti agar dapat ikut berkampanye untuk keluarga",
    ],
    key: "B",
    pembahasan:
      "ASN dilarang memberikan dukungan kepada peserta pemilihan, termasuk melalui unggahan media sosial dan kehadiran dalam kegiatan kampanye atau deklarasi, walaupun calonnya keluarga. Hak pilih tetap dijalankan secara rahasia. Opsi A, C, D, dan E tetap merupakan bentuk keberpihakan yang melanggar netralitas, sedangkan cuti tidak menghapus kewajiban tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Petugas penyalur pupuk bersubsidi diminta seorang pejabat kecamatan mengalokasikan sebagian kuota pupuk kepada kelompok tani milik kerabatnya. Kelompok tani tersebut tidak tercantum dalam daftar rencana kebutuhan resmi.\n\nTindakan petugas yang paling mencerminkan integritas adalah ...",
    options: [
      "Mengalokasikan sebagian kecil kuota agar tidak terlalu merugikan petani lain",
      "Mengalokasikan kuota setelah pejabat memberikan surat perintah tertulis",
      "Meminta kelompok tani tersebut membayar harga nonsubsidi secara diam-diam",
      "Menunda penyaluran kepada semua kelompok sampai ada kejelasan",
      "Menolak permintaan dan menyalurkan pupuk hanya kepada petani yang terdaftar sesuai data resmi",
    ],
    key: "E",
    pembahasan:
      "Pupuk bersubsidi adalah hak petani yang terdaftar dalam rencana kebutuhan resmi. Mengalihkannya atas permintaan pejabat merupakan penyalahgunaan wewenang yang merugikan petani berhak. Integritas berarti menolak dan menyalurkan sesuai data. Surat perintah (B) tidak mengesahkan pelanggaran, opsi A dan C tetap menyimpang, dan D merugikan semua petani.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang ASN ditugaskan mengawasi pembangunan pembangkit listrik tenaga surya di sebuah desa. Kontraktor menawarkan \"uang lelah\" agar ASN tersebut tidak mencatat kekurangan jumlah panel yang terpasang dalam berita acara.\n\nSikap yang paling mencerminkan integritas adalah ...",
    options: [
      "Menolak pemberian, mencatat kondisi sebenarnya dalam berita acara, dan melaporkan upaya suap kepada atasan atau aparat pengawas",
      "Menerima uang lelah, tetapi tetap mencatat kekurangan panel",
      "Tidak mencatat kekurangan panel asalkan kontraktor berjanji melengkapinya kemudian",
      "Menolak pemberian, tetapi tidak mencatat kekurangan panel agar tidak berkonflik",
      "Meminta kontraktor menyerahkan uang tersebut kepada kas desa",
    ],
    key: "A",
    pembahasan:
      "Integritas pengawas berarti melaporkan fakta apa adanya dan menolak segala bentuk suap. Melaporkan upaya suap juga mencegah kerugian negara berlanjut. Opsi B tetap menerima suap, C dan D memanipulasi berita acara, sedangkan E menyamarkan suap sebagai sumbangan.",
  },

  // ---------------------------------------------------------------- Bela Negara
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt: "Dalam konteks ketahanan pangan, tindakan berikut yang paling tepat sebagai contoh bela negara nonfisik oleh warga desa adalah ...",
    options: [
      "Mengikuti latihan baris-berbaris setiap Minggu pagi",
      "Menghidupkan kembali lumbung pangan desa dan memanfaatkan lahan tidur untuk tanaman pangan secara gotong royong",
      "Membeli beras dalam jumlah besar saat harga naik untuk persediaan keluarga",
      "Menolak semua bantuan benih dari pemerintah agar desa mandiri",
      "Menjual seluruh hasil panen ke luar daerah agar memperoleh harga tertinggi",
    ],
    key: "B",
    pembahasan:
      "Bela negara nonfisik mencakup upaya memperkuat ketahanan nasional sesuai peran masing-masing, termasuk ketahanan pangan. Menghidupkan lumbung desa dan memanfaatkan lahan tidur memperkuat cadangan pangan masyarakat. Opsi A bersifat fisik dan tidak terkait pangan, C memicu kelangkaan, D menolak dukungan tanpa alasan, dan E dapat melemahkan cadangan pangan lokal.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt: "Di antara peristiwa berikut, yang paling tepat dikategorikan sebagai ancaman nonmiliter berdimensi ekonomi terhadap ketahanan nasional adalah ...",
    options: [
      "Latihan militer gabungan negara sahabat di perairan internasional",
      "Perbedaan pendapat antarfraksi DPR dalam pembahasan anggaran",
      "Penimbunan bahan pokok secara terorganisasi yang menyebabkan kelangkaan dan lonjakan harga di berbagai daerah",
      "Kunjungan delegasi dagang negara lain ke Indonesia",
      "Penurunan jumlah wisatawan saat musim hujan",
    ],
    key: "C",
    pembahasan:
      "Ancaman nonmiliter dapat berdimensi ekonomi, misalnya penimbunan, penyelundupan, dan permainan harga bahan pokok yang mengganggu stabilitas dan kesejahteraan rakyat. Latihan militer negara sahabat di perairan internasional (A) bukan ancaman, perbedaan pendapat di DPR (B) bagian dari demokrasi, kunjungan dagang (D) wajar, dan penurunan wisatawan musiman (E) bukan ancaman yang terorganisasi.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 1,
    prompt:
      "Sebuah instansi menerapkan gerakan hemat energi: mematikan lampu dan pendingin ruangan saat tidak dipakai, beralih ke lampu hemat energi, dan memasang panel surya di atap kantor.\n\nGerakan tersebut paling tepat dipandang sebagai ...",
    options: [
      "Kebijakan penghematan anggaran yang tidak berkaitan dengan bela negara",
      "Upaya mengurangi kenyamanan kerja pegawai",
      "Kewajiban yang hanya berlaku bagi instansi di bidang energi",
      "Wujud bela negara nonfisik melalui kontribusi pada ketahanan energi nasional",
      "Program pencitraan instansi di media sosial",
    ],
    key: "D",
    pembahasan:
      "Ketahanan energi adalah bagian dari ketahanan nasional. Penggunaan energi secara hemat dan pemanfaatan energi terbarukan oleh instansi pemerintah merupakan kontribusi nyata yang termasuk bela negara nonfisik. Opsi A, B, C, dan E memandang gerakan tersebut secara sempit.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Kemarau panjang menyebabkan gagal panen di beberapa kecamatan. Dinas pertanian, BPBD, Bulog, Babinsa, dan relawan bekerja sama menyalurkan cadangan pangan dan membangun sumur bor untuk irigasi darurat.\n\nNilai bela negara yang paling menonjol dari kerja sama tersebut adalah ...",
    options: [
      "Kemampuan awal bela negara secara fisik",
      "Sadar berbangsa dan bernegara melalui kepatuhan pada perintah atasan",
      "Rela berkorban dan bersinergi untuk melindungi keselamatan serta kesejahteraan rakyat",
      "Setia kepada Pancasila melalui upacara bersama",
      "Cinta tanah air melalui promosi produk daerah",
    ],
    key: "C",
    pembahasan:
      "Kerja sama lintas instansi dan masyarakat dalam menghadapi krisis pangan menunjukkan kesediaan berkorban tenaga dan waktu demi keselamatan rakyat. Ini wujud nilai rela berkorban untuk bangsa dan negara yang dijalankan secara bersinergi. Opsi lain tidak menggambarkan inti peristiwa tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Warga sebuah kampung mendapati sekelompok orang memotong kabel jaringan listrik tegangan menengah untuk dijual sebagai besi tua. Akibatnya, puskesmas dan pompa air bersih di kampung itu sering padam.\n\nSikap warga yang paling tepat sebagai wujud bela negara adalah ...",
    options: [
      "Menangkap dan menghakimi pelaku secara beramai-ramai",
      "Membeli genset pribadi agar tidak terganggu pemadaman",
      "Mengabaikan karena pengamanan jaringan listrik adalah tugas PLN",
      "Ikut menjual kabel bekas yang tercecer agar tidak mubazir",
      "Melaporkan kejadian kepada PLN dan kepolisian serta mengaktifkan ronda untuk ikut menjaga infrastruktur publik",
    ],
    key: "E",
    pembahasan:
      "Menjaga infrastruktur publik, terutama yang menopang layanan dasar seperti kesehatan dan air bersih, adalah wujud bela negara warga. Caranya melalui pelaporan kepada pihak berwenang dan pengamanan swakarsa yang sah. Main hakim sendiri (A) melanggar hukum, B dan C bersikap individualis, dan D ikut merusak aset negara.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Seorang lulusan teknik pertanian menolak tawaran kerja bergaji tinggi di kota dan memilih menjadi penyuluh di daerah rawan pangan. Ia memperkenalkan teknik irigasi hemat air dan benih tahan kekeringan kepada petani setempat.\n\nNilai dasar bela negara yang paling menonjol dari sikapnya adalah ...",
    options: [
      "Rela berkorban untuk bangsa dan negara",
      "Kemampuan awal bela negara secara fisik",
      "Setia kepada Pancasila sebagai ideologi negara",
      "Sadar berbangsa dan bernegara melalui partisipasi dalam pemilu",
      "Kesetiaan kepada lembaga tempatnya bekerja",
    ],
    key: "A",
    pembahasan:
      "Mengorbankan kepentingan pribadi (gaji lebih tinggi dan kenyamanan kota) demi membantu petani di daerah rawan pangan adalah wujud nilai rela berkorban untuk bangsa dan negara. Opsi B berkaitan dengan kesiapan fisik, D dengan pemilu, dan E bukan nilai dasar bela negara. Setia kepada Pancasila (C) memang tercermin, tetapi bukan nilai yang paling menonjol dalam kasus ini.",
  },

  // ---------------------------------------------------------------- Empat Konsensus Kebangsaan
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 2,
    prompt:
      "Pemerintah mewajibkan pengolahan sejumlah komoditas sumber daya alam di dalam negeri agar nilai tambahnya dinikmati rakyat Indonesia.\n\nKetentuan UUD NRI Tahun 1945 yang paling tepat menjadi landasan kebijakan tersebut adalah ...",
    options: [
      "Pasal 27 ayat (2) tentang hak atas pekerjaan dan penghidupan yang layak",
      "Pasal 28H ayat (1) tentang hak hidup sejahtera lahir dan batin",
      "Pasal 23 ayat (1) tentang anggaran pendapatan dan belanja negara",
      "Pasal 33 ayat (3) tentang bumi, air, dan kekayaan alam yang dikuasai negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat",
      "Pasal 34 ayat (1) tentang fakir miskin dan anak terlantar yang dipelihara negara",
    ],
    key: "D",
    pembahasan:
      "Pasal 33 ayat (3) UUD NRI Tahun 1945 menyatakan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. Kebijakan hilirisasi berpijak pada amanat ini. Pasal-pasal lain mengatur hal yang berbeda.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 3,
    prompt:
      "Dalam sebuah seminar, muncul usulan agar seluruh jaringan transmisi listrik nasional diserahkan sepenuhnya kepada swasta tanpa kendali negara, dengan alasan efisiensi.\n\nUsulan tersebut paling tepat dinilai bertentangan dengan ketentuan UUD NRI Tahun 1945 yang menyatakan bahwa ...",
    options: [
      "Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan",
      "Cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara",
      "Setiap warga negara berhak atas pekerjaan dan penghidupan yang layak",
      "Negara mengembangkan sistem jaminan sosial bagi seluruh rakyat",
      "Pajak dan pungutan lain yang bersifat memaksa diatur dengan undang-undang",
    ],
    key: "B",
    pembahasan:
      "Pasal 33 ayat (2) UUD NRI Tahun 1945 menegaskan bahwa cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara. Ketenagalistrikan termasuk di dalamnya, sehingga penyerahan penuh tanpa kendali negara bertentangan dengan ketentuan ini. Opsi A (Pasal 33 ayat (1)) berkaitan, tetapi bukan ketentuan yang paling tepat; opsi lain mengatur hal berbeda.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Pancasila",
    difficulty: 2,
    prompt:
      "Pemerintah daerah berencana membuka kawasan sentra pangan baru di wilayah yang sebagian lahannya diklaim sebagai tanah ulayat masyarakat adat. Sebagian pejabat ingin langsung menetapkan lokasi demi mengejar target.\n\nPenerapan sila keempat Pancasila yang paling tepat dalam situasi ini adalah ...",
    options: [
      "Menetapkan lokasi berdasarkan suara terbanyak pejabat dalam rapat internal",
      "Bermusyawarah dengan masyarakat adat dan pemangku kepentingan untuk mencapai mufakat tentang lokasi dan pemanfaatan lahan",
      "Menunda program sampai masyarakat adat menyerahkan lahan secara sukarela",
      "Memindahkan masyarakat adat ke lokasi lain dengan ganti rugi yang ditetapkan sepihak",
      "Menyerahkan keputusan sepenuhnya kepada investor",
    ],
    key: "B",
    pembahasan:
      "Sila keempat menekankan pengambilan keputusan melalui musyawarah yang dipimpin oleh hikmat kebijaksanaan. Melibatkan masyarakat adat dan pemangku kepentingan untuk mencapai mufakat adalah penerapannya. Opsi A tidak melibatkan pihak terdampak, C pasif, D sepihak, dan E melepaskan tanggung jawab pemerintah.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — NKRI",
    difficulty: 3,
    prompt:
      "Dalam pembangunan bendungan untuk irigasi dan pembangkit listrik, sebagian area genangan berada di wilayah hukum adat sebuah komunitas. Komunitas tersebut menuntut agar keberadaan dan hak tradisionalnya diakui dalam proses pembangunan.\n\nKetentuan UUD NRI Tahun 1945 yang paling relevan dengan tuntutan komunitas tersebut adalah ...",
    options: [
      "Pasal 18 ayat (1) tentang pembagian daerah provinsi, kabupaten, dan kota",
      "Pasal 25A tentang wilayah NKRI sebagai negara kepulauan",
      "Pasal 18A ayat (2) tentang hubungan keuangan pusat dan daerah",
      "Pasal 18B ayat (2) tentang pengakuan dan penghormatan negara terhadap kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya",
      "Pasal 37 ayat (5) tentang bentuk NKRI yang tidak dapat diubah",
    ],
    key: "D",
    pembahasan:
      "Pasal 18B ayat (2) UUD NRI Tahun 1945 menyatakan bahwa negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai dengan perkembangan masyarakat serta prinsip NKRI, yang diatur dalam undang-undang. Ketentuan ini paling relevan dengan tuntutan komunitas. Pasal lain mengatur hal yang berbeda.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Bhinneka Tunggal Ika",
    difficulty: 2,
    prompt:
      "Di sebuah kawasan sentra pangan, warga pendatang dan warga asli berselisih tentang pembagian jadwal air irigasi. Perselisihan mulai dibumbui ejekan berbau suku di media sosial.\n\nLangkah yang paling sesuai dengan semangat Bhinneka Tunggal Ika adalah ...",
    options: [
      "Memprioritaskan jadwal air bagi warga asli karena mereka lebih dahulu tinggal di sana",
      "Memisahkan saluran irigasi warga pendatang dan warga asli",
      "Mempertemukan perwakilan kedua kelompok bersama perangkat desa untuk menyepakati jadwal air yang adil, sekaligus menghentikan ujaran berbau suku",
      "Menyerahkan pembagian air kepada kelompok yang paling banyak anggotanya",
      "Membiarkan kedua kelompok menyelesaikan sendiri perselisihannya",
    ],
    key: "C",
    pembahasan:
      "Bhinneka Tunggal Ika menuntut penyelesaian perbedaan secara adil tanpa membedakan asal-usul. Dialog yang difasilitasi perangkat desa, kesepakatan yang adil, dan penghentian ujaran berbau suku menjaga persatuan. Opsi A dan D diskriminatif, B mempertajam sekat, dan E membiarkan konflik membesar.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 2,
    prompt:
      "Program pemenuhan gizi bagi anak sekolah dan balita bertujuan mencegah tengkes (stunting) agar anak dapat tumbuh dan berkembang secara optimal.\n\nProgram tersebut paling tepat dipandang sebagai upaya negara memenuhi hak konstitusional yang tercantum dalam ...",
    options: [
      "Pasal 28B ayat (2) UUD NRI Tahun 1945 tentang hak setiap anak atas kelangsungan hidup, tumbuh, dan berkembang",
      "Pasal 28E ayat (1) UUD NRI Tahun 1945 tentang kebebasan memeluk agama",
      "Pasal 28F UUD NRI Tahun 1945 tentang hak berkomunikasi dan memperoleh informasi",
      "Pasal 30 ayat (1) UUD NRI Tahun 1945 tentang usaha pertahanan dan keamanan negara",
      "Pasal 31 ayat (4) UUD NRI Tahun 1945 tentang anggaran pendidikan",
    ],
    key: "A",
    pembahasan:
      "Pasal 28B ayat (2) UUD NRI Tahun 1945 menyatakan bahwa setiap anak berhak atas kelangsungan hidup, tumbuh, dan berkembang serta berhak atas perlindungan dari kekerasan dan diskriminasi. Pemenuhan gizi untuk mencegah tengkes adalah upaya memenuhi hak tersebut. Pasal 31 ayat (4) mengatur anggaran pendidikan, bukan hak tumbuh kembang anak.",
  },

  // ---------------------------------------------------------------- Bahasa Indonesia
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kata Baku",
    difficulty: 1,
    prompt: "Kalimat yang seluruh kata serapannya ditulis dalam bentuk baku adalah ...",
    options: [
      "Kwitansi pembelian benih disimpan sebagai bukti aktifitas program.",
      "Praktek penyaluran pupuk harus efisien dan transparan.",
      "Nasehat penyuluh membuat petani lebih efesien memakai air.",
      "Kuitansi pembelian benih disimpan sebagai bukti aktifitas program.",
      "Kuitansi pembelian benih disimpan sebagai bukti aktivitas program yang efisien.",
    ],
    key: "E",
    pembahasan:
      "Bentuk baku menurut KBBI: kuitansi (bukan kwitansi), aktivitas (bukan aktifitas), praktik (bukan praktek), nasihat (bukan nasehat), dan efisien (bukan efesien). Hanya opsi E yang seluruh kata serapannya baku.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 2,
    prompt:
      "Bacalah teks berikut.\n\n\"Selama ini, ketahanan pangan sering disamakan dengan ketersediaan beras. Padahal, Indonesia memiliki ragam sumber karbohidrat seperti jagung, sagu, ubi, dan sorgum yang cocok dengan kondisi tanah di berbagai daerah. Ketergantungan pada satu komoditas membuat pasokan rentan terhadap gagal panen dan gejolak harga. Karena itu, penganekaragaman pangan bukan sekadar pilihan menu, melainkan strategi menjaga ketahanan pangan nasional.\"\n\nGagasan utama teks tersebut adalah ...",
    options: [
      "Beras harus diganti sepenuhnya dengan sagu dan jagung",
      "Indonesia memiliki tanah yang subur untuk berbagai tanaman",
      "Gagal panen selalu menyebabkan gejolak harga beras",
      "Menu makanan masyarakat perlu disesuaikan dengan selera daerah",
      "Penganekaragaman pangan merupakan strategi penting untuk memperkuat ketahanan pangan nasional",
    ],
    key: "E",
    pembahasan:
      "Kalimat terakhir menegaskan simpulan teks: penganekaragaman pangan adalah strategi menjaga ketahanan pangan. Kalimat sebelumnya menjadi alasan pendukung. Opsi A berlebihan (tidak ada ajakan mengganti sepenuhnya), B dan C hanya rincian, dan D tidak dibahas.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 2,
    prompt: "Kalimat berikut yang penggunaan tanda komanya tepat sesuai EYD Edisi V adalah ...",
    options: [
      "Harga pupuk naik tetapi, produksi padi tetap stabil, sehingga stok beras aman.",
      "Harga pupuk naik, tetapi produksi padi tetap stabil, sehingga stok beras aman.",
      "Harga pupuk naik, tetapi produksi padi tetap stabil sehingga stok beras aman.",
      "Harga pupuk naik tetapi produksi padi tetap stabil, sehingga stok beras aman.",
      "Harga pupuk, naik tetapi produksi padi tetap stabil sehingga, stok beras aman.",
    ],
    key: "C",
    pembahasan:
      "Tanda koma dipakai sebelum kata penghubung tetapi dalam kalimat majemuk setara. Tanda koma tidak dipakai untuk memisahkan anak kalimat yang mengikuti induk kalimat, misalnya anak kalimat yang diawali sehingga. Hanya opsi C yang memenuhi kedua kaidah tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kalimat Efektif",
    difficulty: 2,
    prompt: "Kalimat yang memiliki struktur subjek dan predikat yang jelas sehingga efektif adalah ...",
    options: [
      "Pemerintah mendorong petani meningkatkan produksi dengan benih unggul dan irigasi hemat air.",
      "Dalam rapat koordinasi itu membahas stok pangan menjelang hari raya.",
      "Kepada para penerima bantuan diharapkan membawa kartu tanda penduduk.",
      "Bagi pelaku usaha yang ingin mendapat izin, harus melengkapi dokumen lingkungan.",
      "Dengan adanya pabrik pengolahan itu membuat harga rumput laut lebih stabil.",
    ],
    key: "A",
    pembahasan:
      "Opsi B, C, D, dan E kehilangan subjek karena diawali kata depan (dalam, kepada, bagi, dengan) yang membuat unsur awal menjadi keterangan. Opsi A memiliki subjek (pemerintah), predikat (mendorong), dan objek (petani) yang jelas.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Ragam Baku",
    difficulty: 2,
    prompt: "Kalimat berikut yang menggunakan kata penghubung secara tepat dalam ragam baku adalah ...",
    options: [
      "Program ini menyasar desa-desa di mana banyak warganya rawan pangan.",
      "Program ini menyasar desa-desa yang banyak warganya rawan pangan.",
      "Program ini menyasar desa-desa yang mana banyak warganya rawan pangan.",
      "Program ini menyasar desa-desa di mana warganya yang banyak rawan pangan.",
      "Program ini menyasar desa-desa, dimana banyak warganya rawan pangan.",
    ],
    key: "B",
    pembahasan:
      "Dalam ragam baku, \"di mana\" dan \"yang mana\" tidak dipakai sebagai penghubung anak kalimat keterangan (pengaruh terjemahan where/which). Penghubung yang tepat adalah \"yang\" atau \"tempat\". Opsi E juga salah karena \"dimana\" ditulis serangkai.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah argumen berikut.\n\n\"Sejak pasar tani daring diluncurkan pada bulan Maret, harga cabai di kota ini turun 30% dalam dua bulan. Jadi, pasar tani daring berhasil menurunkan harga cabai.\"\n\nAsumsi yang mendasari argumen tersebut adalah ...",
    options: [
      "Semua petani cabai di kota itu sudah bergabung dengan pasar tani daring",
      "Harga cabai di kota lain juga turun pada periode yang sama",
      "Konsumen lebih menyukai berbelanja secara daring",
      "Tidak ada faktor lain, seperti panen raya cabai, yang menyebabkan harga turun pada periode tersebut",
      "Pasar tani daring hanya menjual cabai",
    ],
    key: "D",
    pembahasan:
      "Argumen menyimpulkan hubungan sebab-akibat hanya dari urutan waktu. Agar simpulan itu sah, harus diasumsikan bahwa tidak ada faktor lain (misalnya panen raya atau perubahan pasokan) yang menurunkan harga. Opsi B justru melemahkan argumen, sedangkan A, C, dan E tidak diperlukan agar argumen berlaku.",
  },
]
