import type { SeedPG } from "./types"

/**
 * 30 soal HOTS Tes Wawasan Kebangsaan (TWK) — kisi-kisi SKD CPNS 2026:
 * Nasionalisme (4) · Integritas (4) · Bela Negara (4) · Pancasila (3) · UUD 1945 (4)
 * · NKRI (3) · Bhinneka Tunggal Ika (3) · Bahasa Indonesia (5).
 * Benar = 5, salah/kosong = 0.
 */
export const TWK_QUESTIONS: SeedPG[] = [
  // ---------------------------------------------------------------- Nasionalisme
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Lokapasar daring dibanjiri produk impor berharga sangat murah sehingga banyak UMKM lokal kehilangan pembeli. Sebuah komunitas warganet kemudian mengajak masyarakat memboikot seluruh produk asing dan menyebut pembeli produk impor sebagai \"pengkhianat bangsa\".\n\nSikap yang paling mencerminkan nasionalisme Indonesia dalam menanggapi situasi tersebut adalah ...",
    options: [
      "Mendukung boikot total karena cinta tanah air menuntut penolakan terhadap semua produk bangsa lain",
      "Mengutamakan produk dalam negeri yang berkualitas sambil mendorong peningkatan daya saingnya, tanpa memusuhi bangsa lain maupun sesama warga",
      "Membeli produk lokal hanya apabila harganya lebih murah daripada produk impor",
      "Meyakini bahwa produk bangsa sendiri selalu lebih unggul dalam segala hal dibanding produk asing",
      "Menyerahkan sepenuhnya pada mekanisme pasar karena nasionalisme tidak berkaitan dengan ekonomi",
    ],
    key: "B",
    pembahasan:
      "Nasionalisme Indonesia bersifat terbuka dan berlandaskan Pancasila: mencintai dan mengutamakan produk bangsa sendiri, namun tetap menghargai bangsa lain dan tidak menebar permusuhan. Opsi A dan D mengarah ke chauvinisme (menganggap bangsa sendiri paling unggul dan memusuhi bangsa lain), opsi C bersifat pragmatis semata, dan opsi E menafikan dimensi ekonomi nasionalisme. Opsi B memadukan keberpihakan pada produk dalam negeri dengan upaya konstruktif meningkatkan daya saing.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Seorang pemengaruh (influencer) menulis di media sosial bahwa bangsa Indonesia ditakdirkan lebih mulia daripada bangsa lain sehingga bangsa lain pantas direndahkan. Unggahan itu disukai ribuan orang dengan alasan \"demi menumbuhkan rasa nasionalisme\".\n\nAnalisis yang paling tepat terhadap pandangan tersebut adalah ...",
    options: [
      "Pandangan itu sah karena nasionalisme memang menuntut kebanggaan berlebih terhadap bangsa sendiri",
      "Pandangan itu tepat selama disampaikan tanpa ujaran kebencian yang menyebut nama negara tertentu",
      "Pandangan itu hanya keliru apabila disampaikan oleh pejabat negara",
      "Pandangan itu bertentangan dengan nasionalisme Pancasila karena cinta tanah air harus berakar pada perikemanusiaan dan penghormatan terhadap bangsa lain",
      "Pandangan itu wajar karena setiap bangsa berhak menganggap dirinya paling unggul",
    ],
    key: "D",
    pembahasan:
      "Nasionalisme Pancasila dijiwai sila kedua (Kemanusiaan yang Adil dan Beradab). Soekarno menegaskan bahwa nasionalisme Indonesia tidak boleh menjadi chauvinisme; ia hidup berdampingan dengan internasionalisme/perikemanusiaan. Merendahkan bangsa lain adalah ciri chauvinisme, sehingga bertentangan dengan nasionalisme Pancasila, siapa pun yang menyampaikannya.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Menjelang pemilihan umum, media sosial dipenuhi konten yang memecah warga berdasarkan asal daerah dan pilihan politik. Sebuah kampus ingin mengangkat nilai historis untuk meredam polarisasi tersebut.\n\nNilai Sumpah Pemuda 1928 yang paling relevan untuk tujuan itu adalah ...",
    options: [
      "Kesadaran untuk menempatkan persatuan sebagai bangsa di atas sentimen kedaerahan dan kelompok",
      "Kewajiban seluruh warga menggunakan bahasa Indonesia dalam setiap percakapan di media sosial",
      "Larangan terhadap organisasi kepemudaan yang bersifat kedaerahan",
      "Penegasan bahwa perbedaan pilihan politik harus dihapuskan",
      "Kewajiban pemuda menjadi anggota partai politik untuk menjaga persatuan",
    ],
    key: "A",
    pembahasan:
      "Sumpah Pemuda adalah momentum ketika para pemuda dari berbagai organisasi kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Celebes, dan lain-lain) mengikrarkan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan. Nilai utamanya adalah mendahulukan persatuan bangsa di atas identitas kedaerahan/kelompok — tanpa menghapus perbedaan (opsi D) dan tanpa melarang identitas daerah (opsi C).",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Seorang pengembang menamai kompleks apartemen barunya hanya dengan nama berbahasa Inggris, \"Royal Garden Residence\", dengan alasan agar terlihat modern dan menarik pembeli. Nama tersebut tidak memiliki nilai sejarah, budaya, adat istiadat, maupun keagamaan.\n\nBerdasarkan Undang-Undang Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan, penilaian yang tepat adalah ...",
    options: [
      "Diperbolehkan karena penamaan bangunan merupakan hak penuh pemilik usaha",
      "Diperbolehkan selama brosur pemasarannya ditulis dalam bahasa Indonesia",
      "Tidak sesuai karena nama apartemen/permukiman wajib menggunakan bahasa Indonesia; bahasa asing hanya dimungkinkan bila memiliki nilai sejarah, budaya, adat istiadat, atau keagamaan",
      "Tidak sesuai karena bahasa asing sama sekali dilarang digunakan di wilayah Indonesia",
      "Diperbolehkan karena undang-undang hanya mengatur nama gedung milik pemerintah",
    ],
    key: "C",
    pembahasan:
      "Pasal 36 ayat (3) UU 24/2009 mewajibkan bahasa Indonesia digunakan untuk nama bangunan/gedung, jalan, apartemen atau permukiman, perkantoran, kompleks perdagangan, merek dagang, dan lembaga usaha milik WNI atau badan hukum Indonesia. Ayat (4) memberi pengecualian penggunaan bahasa daerah/asing bila memiliki nilai sejarah, budaya, adat istiadat, dan/atau keagamaan. Bahasa asing tidak dilarang total (opsi D keliru).",
  },
  // ---------------------------------------------------------------- Integritas
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang ASN di bagian pengadaan menerima parsel bernilai cukup besar dari rekanan yang sedang mengikuti tender di instansinya. Parsel itu dikirim ke rumah saat ia sedang dinas luar sehingga tidak dapat ditolak secara langsung.\n\nTindakan yang paling tepat dan sesuai ketentuan pemberantasan korupsi adalah ...",
    options: [
      "Menyimpan parsel tersebut karena penerimaan terjadi tanpa sepengetahuannya",
      "Membagikan isi parsel kepada rekan kerja agar tidak dinikmati sendiri",
      "Mengembalikan parsel setelah tender selesai agar tidak mengganggu proses",
      "Menyerahkan parsel kepada atasan langsung untuk dimanfaatkan kantor",
      "Melaporkan penerimaan gratifikasi tersebut kepada KPK (melalui UPG instansi) paling lambat 30 hari kerja sejak diterima",
    ],
    key: "E",
    pembahasan:
      "Gratifikasi kepada pegawai negeri yang berhubungan dengan jabatan dianggap suap, kecuali dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima (Pasal 12B dan 12C UU 31/1999 jo. UU 20/2001). Membagikan, menyimpan, atau menyerahkan ke kantor tanpa pelaporan tidak menghapus status gratifikasi.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Rina ditunjuk sebagai anggota tim penilai beasiswa daerah. Saat membuka berkas, ia mendapati keponakannya termasuk salah satu pendaftar yang memenuhi syarat administrasi.\n\nSikap yang paling menunjukkan integritas adalah ...",
    options: [
      "Mengungkapkan adanya konflik kepentingan kepada ketua tim dan tidak ikut menilai berkas keponakannya",
      "Tetap menilai berkas keponakannya dengan objektif tanpa memberi tahu siapa pun",
      "Memberi nilai lebih rendah kepada keponakannya agar tidak dituduh nepotisme",
      "Meminta keponakannya mencabut pendaftaran agar tidak menimbulkan masalah",
      "Mengundurkan diri dari seluruh tugas penilaian tanpa menjelaskan alasannya",
    ],
    key: "A",
    pembahasan:
      "Integritas menuntut transparansi atas konflik kepentingan. Langkah yang tepat adalah mendeklarasikannya dan menarik diri dari penilaian pihak terkait, sehingga proses tetap adil bagi semua pendaftar. Menilai diam-diam (B) tetap mengandung konflik kepentingan, sedangkan C dan D merugikan hak keponakan yang memenuhi syarat.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 1,
    prompt:
      "Integritas dimaknai sebagai konsistensi antara nilai, ucapan, dan tindakan, termasuk ketika tidak ada yang mengawasi.\n\nTindakan berikut yang paling kuat mencerminkan makna tersebut adalah ...",
    options: [
      "Datang tepat waktu ketika pimpinan melakukan inspeksi mendadak",
      "Mengunggah foto kegiatan kerja setiap hari ke media sosial",
      "Melaporkan dan mengembalikan kelebihan pembayaran tunjangan yang masuk ke rekeningnya walaupun tidak ada pihak lain yang mengetahuinya",
      "Menolak suap hanya apabila ada saksi yang melihat",
      "Mematuhi aturan hanya pada saat penilaian kinerja tahunan",
    ],
    key: "C",
    pembahasan:
      "Kunci makna integritas adalah perilaku jujur tetap konsisten tanpa pengawasan. Opsi A, D, dan E bergantung pada pengawasan, sedangkan B berkaitan dengan citra. Mengembalikan kelebihan pembayaran yang tidak diketahui orang lain menunjukkan kejujuran yang lahir dari nilai pribadi.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang ASN menggunakan mobil dinas untuk mudik Lebaran bersama keluarganya ke luar provinsi dengan alasan \"mobil kantor juga menganggur selama libur\".\n\nDalam nilai dasar ASN BerAKHLAK, perbuatan tersebut paling jelas melanggar nilai ...",
    options: [
      "Harmonis",
      "Akuntabel",
      "Adaptif",
      "Kolaboratif",
      "Kompeten",
    ],
    key: "B",
    pembahasan:
      "Nilai Akuntabel memuat perilaku menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien, serta tidak menyalahgunakan kewenangan jabatan. Memakai kendaraan dinas untuk kepentingan pribadi adalah penyalahgunaan barang milik negara.",
  },
  // ---------------------------------------------------------------- Bela Negara
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "UUD NRI Tahun 1945 memuat dua ketentuan terkait pertahanan: Pasal 27 ayat (3) dan Pasal 30 ayat (1).\n\nPernyataan yang paling tepat mengenai perbedaan kedua pasal tersebut adalah ...",
    options: [
      "Pasal 27 ayat (3) hanya mengatur kewajiban TNI, sedangkan Pasal 30 ayat (1) mengatur kewajiban warga sipil",
      "Kedua pasal mengatur hal yang sama persis sehingga salah satunya berlebihan",
      "Pasal 27 ayat (3) mengatur hak, sedangkan Pasal 30 ayat (1) hanya mengatur kewajiban",
      "Pasal 27 ayat (3) mengatur hak dan kewajiban ikut serta dalam upaya pembelaan negara yang bersifat luas (fisik dan nonfisik), sedangkan Pasal 30 ayat (1) mengatur hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara",
      "Pasal 30 ayat (1) hanya berlaku dalam keadaan perang, sedangkan Pasal 27 ayat (3) berlaku dalam keadaan damai",
    ],
    key: "D",
    pembahasan:
      "Pasal 27 ayat (3): \"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara\" — cakupannya luas, termasuk bela negara nonfisik di bidang profesi masing-masing. Pasal 30 ayat (1): \"Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara\" — lebih spesifik pada sistem pertahanan dan keamanan. Keduanya memuat hak sekaligus kewajiban.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Seorang pengembang perangkat lunak menemukan celah keamanan serius pada sistem layanan kependudukan daring. Sebuah forum gelap menawarkan bayaran besar untuk informasi celah itu.\n\nTindakan yang paling mencerminkan bela negara nonfisik di era digital adalah ...",
    options: [
      "Menjual informasi celah tersebut karena ia yang menemukannya",
      "Mengumumkan celah tersebut secara terbuka di media sosial agar pemerintah malu",
      "Mendiamkannya karena bukan tanggung jawabnya",
      "Menguji celah lebih jauh dengan mengunduh data penduduk sebagai bukti",
      "Melaporkan celah secara bertanggung jawab kepada pengelola sistem atau BSSN tanpa menyebarkannya ke publik",
    ],
    key: "E",
    pembahasan:
      "Bela negara nonfisik diwujudkan melalui profesi, termasuk menjaga keamanan siber nasional. Pengungkapan yang bertanggung jawab (responsible disclosure) kepada pengelola/BSSN melindungi data warga. Menjual (A), mengumbar (B), dan mengunduh data (D) justru membahayakan keamanan nasional dan dapat melanggar hukum.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Dalam sebuah diskusi, seseorang berpendapat bahwa setelah berlakunya UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, setiap warga negara dewasa wajib menjadi anggota Komponen Cadangan.\n\nTanggapan yang paling tepat adalah ...",
    options: [
      "Pendapat itu keliru karena pendaftaran Komponen Cadangan dari warga negara bersifat sukarela",
      "Pendapat itu benar untuk semua warga negara berusia 18–35 tahun",
      "Pendapat itu benar khusus bagi ASN dan pegawai BUMN",
      "Pendapat itu keliru karena Komponen Cadangan hanya diisi oleh purnawirawan TNI",
      "Pendapat itu benar karena bela negara adalah kewajiban konstitusional",
    ],
    key: "A",
    pembahasan:
      "UU 23/2019 menegaskan bahwa warga negara dapat ikut serta dalam Komponen Cadangan dengan mendaftar secara sukarela dan memenuhi persyaratan. Bela negara memang hak dan kewajiban konstitusional, tetapi bentuknya beragam; keanggotaan Komponen Cadangan bukan kewajiban bagi seluruh warga.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 1,
    prompt:
      "Seorang perawat muda memilih bertugas di puskesmas pulau terluar selama tiga tahun. Ia meninggalkan tawaran kerja bergaji tinggi di kota besar karena ingin memastikan warga perbatasan tetap mendapat layanan kesehatan.\n\nNilai dasar bela negara yang paling menonjol dari sikap perawat tersebut adalah ...",
    options: [
      "Setia pada Pancasila sebagai ideologi negara",
      "Kemampuan awal bela negara",
      "Rela berkorban untuk bangsa dan negara",
      "Sadar berbangsa dan bernegara melalui kegiatan politik",
      "Cinta tanah air dalam bentuk kebanggaan terhadap produk lokal",
    ],
    key: "C",
    pembahasan:
      "Nilai dasar bela negara (UU 23/2019) meliputi cinta tanah air; sadar berbangsa dan bernegara; setia pada Pancasila; rela berkorban untuk bangsa dan negara; serta kemampuan awal bela negara. Mengorbankan kenyamanan dan penghasilan pribadi demi pelayanan di daerah terluar paling tepat menggambarkan nilai rela berkorban.",
  },
  // ---------------------------------------------------------------- Pancasila
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 2,
    prompt:
      "Warga sebuah desa berbeda pendapat tentang penggunaan dana desa: sebagian ingin membangun jalan usaha tani, sebagian lain ingin membangun posyandu. Kepala desa mengusulkan agar keputusan langsung diambil lewat pemungutan suara tanpa diskusi supaya cepat.\n\nProses pengambilan keputusan yang paling sesuai dengan sila keempat Pancasila adalah ...",
    options: [
      "Kepala desa memutuskan sendiri karena memiliki kewenangan",
      "Mengutamakan musyawarah untuk mufakat dengan mempertimbangkan kepentingan bersama; pemungutan suara ditempuh bila mufakat tidak tercapai, dan hasilnya diterima dengan tanggung jawab",
      "Langsung melakukan pemungutan suara agar keputusan diambil secepatnya",
      "Menunda keputusan sampai seluruh warga memiliki pendapat yang sama",
      "Menyerahkan keputusan kepada kelompok warga yang paling banyak membayar pajak",
    ],
    key: "B",
    pembahasan:
      "Sila keempat menekankan musyawarah untuk mencapai mufakat yang diliputi semangat kekeluargaan, dengan keputusan yang dapat dipertanggungjawabkan. Pemungutan suara tetap sah sebagai jalan terakhir. Opsi A otoriter, C mengabaikan musyawarah, D tidak realistis, dan E diskriminatif.",
  },
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 3,
    prompt:
      "Pemerintah menyusun regulasi pemanfaatan kecerdasan artifisial (AI) dalam layanan publik. Sebagian pihak khawatir Pancasila tidak lagi relevan karena dirumuskan jauh sebelum teknologi tersebut ada.\n\nPandangan yang paling tepat berdasarkan konsep Pancasila sebagai ideologi terbuka adalah ...",
    options: [
      "Pancasila perlu dirumuskan ulang setiap kali muncul teknologi baru",
      "Regulasi AI cukup mengikuti standar internasional tanpa perlu merujuk Pancasila",
      "Pancasila hanya relevan untuk urusan politik, bukan teknologi",
      "Nilai Pancasila bersifat tertutup sehingga tidak dapat diterapkan pada persoalan baru",
      "Nilai dasar Pancasila tetap, sedangkan nilai instrumental dan praksisnya — seperti regulasi AI yang menjamin keadilan dan kemanusiaan — dapat dikembangkan sesuai perkembangan zaman",
    ],
    key: "E",
    pembahasan:
      "Sebagai ideologi terbuka, Pancasila memiliki tiga tingkatan nilai: nilai dasar (tetap, tidak berubah), nilai instrumental (penjabaran dalam kebijakan/regulasi), dan nilai praksis (pelaksanaan nyata). Regulasi AI adalah wujud nilai instrumental yang dikembangkan tanpa mengubah nilai dasarnya.",
  },
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 2,
    prompt:
      "Pada 18 Agustus 1945, rumusan sila pertama dalam Piagam Jakarta diubah menjadi \"Ketuhanan Yang Maha Esa\" setelah adanya keberatan dari wakil-wakil Indonesia bagian timur, dan para tokoh Islam menerima perubahan tersebut.\n\nNilai utama yang dapat diteladani dari peristiwa tersebut adalah ...",
    options: [
      "Kemenangan suara mayoritas dalam pengambilan keputusan",
      "Penolakan terhadap peran agama dalam kehidupan bernegara",
      "Kepatuhan para tokoh terhadap perintah pemerintah pendudukan",
      "Kebesaran jiwa untuk mengutamakan persatuan dan keutuhan bangsa di atas kepentingan golongan",
      "Keinginan untuk menunda pengesahan dasar negara",
    ],
    key: "D",
    pembahasan:
      "Perubahan rumusan sila pertama menunjukkan sikap kenegarawanan dan toleransi: para tokoh rela berkompromi demi menjaga persatuan bangsa yang baru merdeka. Peristiwa itu bukan penolakan peran agama (B), dan keputusan diambil melalui musyawarah, bukan semata suara mayoritas (A).",
  },
  // ---------------------------------------------------------------- UUD 1945
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 3,
    prompt:
      "Berdasarkan Pasal 7B UUD NRI Tahun 1945, urutan yang benar dalam proses pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatannya adalah ...",
    options: [
      "DPR mengajukan permintaan kepada MK → MK memeriksa, mengadili, dan memutus pendapat DPR → DPR menyelenggarakan sidang paripurna untuk meneruskan usul kepada MPR → MPR memutuskan usul tersebut",
      "MPR mengajukan usul kepada MK → MK memutus → DPR menetapkan pemberhentian",
      "DPR langsung mengajukan usul pemberhentian kepada MPR → MPR meminta pertimbangan MA → MPR memutuskan",
      "MK menerima laporan masyarakat → MK memutus → MPR mengesahkan pemberhentian",
      "DPD mengajukan usul kepada DPR → DPR memutus → MK menetapkan pemberhentian",
    ],
    key: "A",
    pembahasan:
      "Pasal 7B: usul pemberhentian diajukan DPR kepada MPR hanya dengan terlebih dahulu mengajukan permintaan kepada MK untuk memeriksa, mengadili, dan memutus pendapat DPR. Jika MK membenarkan, DPR menyelenggarakan sidang paripurna untuk meneruskan usul kepada MPR, lalu MPR wajib bersidang dan memutuskan usul tersebut setelah Presiden/Wakil Presiden diberi kesempatan menyampaikan penjelasan.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 2,
    prompt:
      "Sebuah partai politik terbukti menjalankan kegiatan yang bertentangan dengan Pancasila dan UUD NRI Tahun 1945. Pemerintah bermaksud membubarkan partai tersebut.\n\nSesuai UUD NRI Tahun 1945, lembaga yang berwenang memutus pembubaran partai politik adalah ...",
    options: [
      "Mahkamah Agung",
      "Komisi Pemilihan Umum",
      "Mahkamah Konstitusi",
      "Dewan Perwakilan Rakyat",
      "Kementerian Hukum",
    ],
    key: "C",
    pembahasan:
      "Pasal 24C ayat (1) UUD NRI 1945: MK berwenang mengadili pada tingkat pertama dan terakhir yang putusannya final untuk menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 3,
    prompt:
      "Saat terjadi wabah penyakit menular, pemerintah membatasi kegiatan berkumpul dan beribadah berjamaah dalam jumlah besar. Sebagian warga menilai kebijakan itu melanggar hak asasi manusia.\n\nBerdasarkan Pasal 28J ayat (2) UUD NRI Tahun 1945, pembatasan tersebut dapat dibenarkan apabila ...",
    options: [
      "Disetujui oleh mayoritas warga melalui survei daring",
      "Ditetapkan dengan undang-undang dengan maksud menjamin pengakuan serta penghormatan atas hak orang lain dan memenuhi tuntutan yang adil sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum",
      "Diumumkan oleh kepala daerah tanpa perlu dasar hukum",
      "Diberlakukan untuk selamanya agar wabah tidak terulang",
      "Hanya berlaku bagi warga yang tidak memiliki surat keterangan sehat",
    ],
    key: "B",
    pembahasan:
      "Pasal 28J ayat (2) menyatakan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang dengan maksud semata-mata untuk menjamin pengakuan serta penghormatan atas hak dan kebebasan orang lain dan untuk memenuhi tuntutan yang adil sesuai dengan pertimbangan moral, nilai-nilai agama, keamanan, dan ketertiban umum dalam suatu masyarakat demokratis.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 2,
    prompt:
      "Dalam sebuah seminar, muncul wacana amendemen kelima UUD NRI Tahun 1945 untuk mengubah bentuk negara kesatuan menjadi negara federal demi mempercepat pembangunan daerah.\n\nBerdasarkan ketentuan perubahan UUD NRI Tahun 1945, wacana tersebut ...",
    options: [
      "Dapat dilakukan bila diusulkan sekurang-kurangnya 1/3 anggota MPR",
      "Dapat dilakukan melalui referendum nasional",
      "Dapat dilakukan bila disetujui seluruh gubernur",
      "Dapat dilakukan bila DPR dan Presiden menyetujuinya",
      "Tidak dapat dilakukan karena khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan",
    ],
    key: "E",
    pembahasan:
      "Pasal 37 ayat (5) UUD NRI 1945: \"Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.\" Syarat usul 1/3 anggota MPR (Pasal 37 ayat 1) berlaku untuk perubahan pasal-pasal lain, bukan bentuk NKRI.",
  },
  // ---------------------------------------------------------------- NKRI
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 3,
    prompt:
      "Kapal ikan asing tertangkap menangkap ikan di laut di antara Pulau Kalimantan dan Pulau Sulawesi. Nakhoda berdalih perairan itu adalah laut bebas karena jaraknya lebih dari 3 mil dari pantai.\n\nDasar yang paling tepat untuk membantah dalih tersebut adalah ...",
    options: [
      "Ordonansi Hindia Belanda 1939 (TZMKO) yang menetapkan laut teritorial 3 mil",
      "Perjanjian Linggarjati yang mengakui wilayah Republik Indonesia",
      "Konferensi Meja Bundar yang menetapkan batas wilayah Indonesia",
      "Deklarasi Djuanda 1957 yang menyatakan laut di antara pulau-pulau Indonesia sebagai bagian wilayah kedaulatan, dan diakui dalam UNCLOS 1982 melalui konsep negara kepulauan",
      "Dekret Presiden 5 Juli 1959 yang memberlakukan kembali UUD 1945",
    ],
    key: "D",
    pembahasan:
      "Deklarasi Djuanda (13 Desember 1957) menegaskan bahwa laut di sekitar, di antara, dan di dalam kepulauan Indonesia merupakan satu kesatuan wilayah NKRI, menggantikan ketentuan TZMKO 1939 yang justru menjadi dasar dalih nakhoda. Konsep negara kepulauan ini diakui secara internasional dalam UNCLOS 1982.",
  },
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 2,
    prompt:
      "Pemerintah sebuah provinsi berencana menerbitkan mata uang lokal sendiri dan menjalin kerja sama pertahanan langsung dengan negara tetangga dengan alasan melaksanakan otonomi daerah.\n\nPenilaian yang paling tepat terhadap rencana tersebut adalah ...",
    options: [
      "Sah karena otonomi daerah memberikan kewenangan seluas-luasnya kepada daerah",
      "Tidak dapat dibenarkan karena moneter dan fiskal nasional serta pertahanan merupakan urusan pemerintahan absolut yang menjadi kewenangan pemerintah pusat",
      "Sah bila mendapat persetujuan DPRD provinsi",
      "Sah bila mata uang lokal hanya berlaku di provinsi tersebut",
      "Tidak dapat dibenarkan hanya karena provinsi belum memiliki bank daerah",
    ],
    key: "B",
    pembahasan:
      "Otonomi daerah dijalankan dalam kerangka NKRI (Pasal 18 UUD NRI 1945). UU 23/2014 menetapkan urusan pemerintahan absolut — politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama — sepenuhnya menjadi kewenangan pemerintah pusat.",
  },
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 2,
    prompt:
      "Pemerintah menerapkan kebijakan BBM satu harga sehingga harga bahan bakar di daerah pedalaman Papua sama dengan harga di Pulau Jawa, walaupun biaya distribusinya jauh lebih mahal.\n\nKebijakan tersebut paling tepat dipandang sebagai perwujudan ...",
    options: [
      "Kepulauan Nusantara sebagai satu kesatuan ekonomi dalam Wawasan Nusantara",
      "Kepulauan Nusantara sebagai satu kesatuan pertahanan dan keamanan",
      "Prinsip pasar bebas dalam perekonomian nasional",
      "Pelaksanaan desentralisasi fiskal kepada daerah",
      "Upaya meningkatkan penerimaan negara dari sektor energi",
    ],
    key: "A",
    pembahasan:
      "Wawasan Nusantara memandang Kepulauan Nusantara sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan. Dalam kesatuan ekonomi, kekayaan wilayah adalah milik bersama bangsa dan tingkat perkembangan ekonomi harus serasi dan seimbang di seluruh daerah — tercermin dalam pemerataan harga BBM.",
  },
  // ---------------------------------------------------------------- Bhinneka Tunggal Ika
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 3,
    prompt:
      "Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit, yang lengkapnya berbunyi \"Bhinneka tunggal ika tan hana dharma mangrwa\" dan lahir dalam konteks kerukunan umat Buddha dan Siwa.\n\nRelevansi latar historis tersebut bagi kehidupan berbangsa saat ini adalah ...",
    options: [
      "Bangsa Indonesia harus kembali menganut sistem kerajaan seperti Majapahit",
      "Keberagaman agama harus dilebur menjadi satu ajaran bersama",
      "Kerukunan dalam perbedaan merupakan nilai yang telah berakar lama dalam sejarah Nusantara sehingga layak menjadi landasan persatuan",
      "Semboyan tersebut hanya berlaku bagi pemeluk agama Buddha dan Hindu",
      "Persatuan hanya dapat dicapai apabila masyarakat memiliki satu kepercayaan",
    ],
    key: "C",
    pembahasan:
      "Kitab Sutasoma mengajarkan bahwa perbedaan keyakinan dapat hidup rukun dalam satu kesatuan. Nilai ini menunjukkan bahwa toleransi telah menjadi bagian dari sejarah Nusantara. Semboyan ini tidak berarti peleburan ajaran (B, E) dan berlaku bagi seluruh warga bangsa (D keliru).",
  },
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 1,
    prompt:
      "Sebuah perumahan dihuni warga dari berbagai suku dan agama. Balai warga sering diperebutkan untuk kegiatan keagamaan dan adat yang jadwalnya kerap bersamaan.\n\nKebijakan pengurus RT yang paling sejalan dengan semangat Bhinneka Tunggal Ika adalah ...",
    options: [
      "Mendahulukan kegiatan kelompok yang jumlah anggotanya paling banyak",
      "Melarang seluruh kegiatan keagamaan dan adat di balai warga",
      "Mengizinkan hanya kegiatan yang dihadiri seluruh warga",
      "Menyerahkan penggunaan balai kepada siapa yang lebih dulu datang tanpa pengaturan",
      "Menyusun jadwal penggunaan yang adil bersama perwakilan semua kelompok dan mendorong warga saling menghormati kegiatan kelompok lain",
    ],
    key: "E",
    pembahasan:
      "Bhinneka Tunggal Ika menuntut pengakuan dan penghormatan terhadap keberagaman secara adil. Penjadwalan yang disepakati bersama memberi ruang setara bagi setiap kelompok. Opsi A mengabaikan minoritas, B menghapus ekspresi keberagaman, dan D berpotensi memicu konflik.",
  },
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 2,
    prompt:
      "Sebuah sekolah mewajibkan seluruh siswa memakai pakaian adat dari satu suku tertentu setiap hari Jumat dengan alasan \"memperkuat persatuan\".\n\nAnalisis yang paling tepat terhadap kebijakan tersebut adalah ...",
    options: [
      "Tepat, karena persatuan berarti menyeragamkan identitas budaya",
      "Tepat, selama suku tersebut merupakan suku mayoritas di daerah itu",
      "Kurang tepat, karena seharusnya siswa dilarang memakai pakaian adat apa pun",
      "Kurang tepat, karena persatuan dalam Bhinneka Tunggal Ika tidak berarti penyeragaman; siswa dapat diberi kesempatan menampilkan ragam budaya Nusantara",
      "Tepat, karena sekolah berwenang menetapkan seragam apa pun",
    ],
    key: "D",
    pembahasan:
      "Bhinneka Tunggal Ika bermakna berbeda-beda tetapi tetap satu: persatuan dibangun dengan menghargai keberagaman, bukan dengan penyeragaman identitas satu kelompok. Kebijakan yang inklusif memberi ruang bagi beragam budaya.",
  },
  // ---------------------------------------------------------------- Bahasa Indonesia
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah teks berikut.\n\n\"Pemanfaatan kecerdasan artifisial di instansi pemerintah mampu memangkas waktu penyusunan laporan rutin hingga separuhnya. Namun, survei terhadap 40 instansi menunjukkan bahwa instansi yang tidak melatih pegawainya justru mencatat kenaikan kesalahan data. Sebaliknya, instansi yang menyertakan pelatihan verifikasi keluaran AI mencatat penurunan kesalahan sekaligus penghematan waktu.\"\n\nSimpulan yang paling tepat berdasarkan teks tersebut adalah ...",
    options: [
      "Kecerdasan artifisial selalu menurunkan kesalahan data di instansi pemerintah",
      "Manfaat AI di instansi pemerintah paling optimal apabila disertai pelatihan pegawai untuk memverifikasi keluarannya",
      "Instansi pemerintah sebaiknya tidak menggunakan AI karena meningkatkan kesalahan data",
      "Pelatihan pegawai lebih penting daripada penghematan waktu penyusunan laporan",
      "Seluruh instansi pemerintah di Indonesia telah menggunakan AI",
    ],
    key: "B",
    pembahasan:
      "Teks membandingkan dua kelompok instansi: tanpa pelatihan (kesalahan naik) dan dengan pelatihan verifikasi (kesalahan turun dan waktu hemat). Simpulan yang didukung data adalah manfaat AI optimal bila disertai pelatihan. Opsi A dan C terlalu digeneralisasi, D tidak dibandingkan dalam teks, dan E tidak didukung data (hanya 40 instansi).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah teks berikut.\n\n\"Pemerintah kota memindahkan seluruh layanan perizinan ke aplikasi daring dan menutup loket tatap muka. Wali kota menyatakan langkah ini akan membuat layanan lebih merata bagi seluruh warga karena dapat diakses dari mana saja.\"\n\nAsumsi yang mendasari pernyataan wali kota tersebut adalah ...",
    options: [
      "Seluruh warga kota memiliki akses perangkat, jaringan internet, dan kecakapan digital yang memadai",
      "Loket tatap muka memerlukan biaya operasional yang tinggi",
      "Aplikasi daring lebih aman daripada layanan tatap muka",
      "Warga lebih menyukai layanan tatap muka",
      "Jumlah permohonan izin akan menurun setelah layanan daring diterapkan",
    ],
    key: "A",
    pembahasan:
      "Klaim \"lebih merata bagi seluruh warga\" hanya berlaku jika semua warga dapat mengakses layanan daring. Itulah asumsi tersirat yang menghubungkan premis (layanan daring dapat diakses dari mana saja) dengan simpulan (layanan merata). Opsi B dan C bisa benar tetapi bukan asumsi yang diperlukan untuk klaim pemerataan.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kalimat Efektif",
    difficulty: 2,
    prompt: "Kalimat berikut yang paling efektif adalah ...",
    options: [
      "Bagi peserta yang belum melengkapi berkas diharapkan segera menghubungi panitia.",
      "Para hadirin dimohon untuk berdiri sejenak.",
      "Peserta yang belum melengkapi berkas diharapkan segera menghubungi panitia.",
      "Rapat itu membahas tentang anggaran tahun depan.",
      "Kita harus saling bantu-membantu dalam bekerja.",
    ],
    key: "C",
    pembahasan:
      "Opsi C memiliki subjek yang jelas (peserta) dan tidak berlebihan. Opsi A kehilangan subjek karena diawali preposisi \"bagi\"; B pleonasme (\"para\" + \"hadirin\" yang sudah jamak); D salah karena verba transitif \"membahas\" tidak memerlukan \"tentang\"; E pleonasme (\"saling\" + \"bantu-membantu\").",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kalimat Efektif",
    difficulty: 2,
    prompt:
      "Perhatikan kalimat berikut.\n\n\"Sejak dari awal tahun, kantor itu sangat ramai sekali dikunjungi oleh warga yang mana ingin mengurus dokumen kependudukan.\"\n\nPerbaikan kalimat tersebut agar menjadi kalimat efektif adalah ...",
    options: [
      "Sejak dari awal tahun, kantor itu sangat ramai dikunjungi oleh warga yang mana ingin mengurus dokumen kependudukan.",
      "Sejak awal tahun, kantor itu sangat ramai sekali dikunjungi warga yang ingin mengurus dokumen kependudukan.",
      "Dari awal tahun, kantor itu ramai sekali dikunjungi oleh warga yang mana ingin mengurus dokumen kependudukan.",
      "Sejak dari awal tahun, kantor itu ramai dikunjungi warga yang ingin mengurus dokumen kependudukan.",
      "Sejak awal tahun, kantor itu sangat ramai dikunjungi warga yang ingin mengurus dokumen kependudukan.",
    ],
    key: "E",
    pembahasan:
      "Kesalahan kalimat asal: \"sejak dari\" (pleonasme), \"sangat … sekali\" (pleonasme), dan \"yang mana\" (pengaruh bahasa asing, cukup \"yang\"). Hanya opsi E yang memperbaiki ketiganya.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 2,
    prompt: "Kalimat berikut yang penulisannya sesuai dengan Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V adalah ...",
    options: [
      "Kerja sama antar negara di bidang siber perlu di tingkatkan.",
      "Siapapun yang hadir wajib mengisi daftar hadir di meja depan.",
      "Program non formal itu diikuti peserta dari berbagai daerah.",
      "Kerja sama antarnegara di bidang siber perlu ditingkatkan, meskipun tantangannya tidak sedikit.",
      "Walaupun hujan, rapat tetap di laksanakan di aula.",
    ],
    key: "D",
    pembahasan:
      "Opsi D tepat: \"antar\" adalah bentuk terikat sehingga ditulis serangkai (antarnegara), \"di\" sebagai prefiks ditulis serangkai (ditingkatkan), \"di\" sebagai preposisi ditulis terpisah (di bidang), dan \"meskipun\" ditulis serangkai. Opsi A salah pada \"antar negara\" dan \"di tingkatkan\"; B seharusnya \"siapa pun\"; C seharusnya \"nonformal\"; E seharusnya \"dilaksanakan\".",
  },
]
