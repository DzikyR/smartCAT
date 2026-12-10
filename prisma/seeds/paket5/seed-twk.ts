import type { SeedPG } from "../types"

/**
 * Paket 5 — Prediksi Ujian Akhir: 30 soal TWK tingkat kesulitan maksimal (HOTS, bacaan lebih panjang, opsi pengecoh berdekatan):
 * Nasionalisme (6) · Integritas (6) · Bela Negara (6) · Empat Konsensus Kebangsaan (6) · Bahasa Indonesia (6).
 * Skenario & angka berbeda dari Paket 1–4. Benar = 5, salah/kosong = 0; kunci tersebar 6 per huruf A–E.
 */
export const TWK_QUESTIONS: SeedPG[] = [
  // ---------------------------------------------------------------- Nasionalisme
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Dr. Laras, peneliti semikonduktor asal Indonesia, bekerja di sebuah laboratorium di Jepang. Ia menolak tawaran pindah kewarganegaraan meskipun ditawari fasilitas lebih baik. Selama lima tahun terakhir, ia membimbing mahasiswa doktoral dari Indonesia, membuka kolaborasi riset dengan tiga kampus dalam negeri, dan membantu penyusunan peta jalan industri cip nasional. Sebagian warganet menilainya \"tidak nasionalis karena tidak pulang\".\n\nPenilaian yang paling tepat terhadap sikap Dr. Laras adalah ...",
    options: [
      "Penilaian warganet benar, karena nasionalisme menuntut seseorang tinggal di tanah air",
      "Nasionalisme tidak ditentukan oleh tempat tinggal, tetapi oleh komitmen dan kontribusi nyata bagi kemajuan bangsa",
      "Sikapnya oportunis karena mengambil keuntungan dari dua negara",
      "Nasionalisme cukup diukur dari status kewarganegaraan yang dipertahankannya",
      "Kolaborasi riset tidak berkaitan dengan nasionalisme karena bersifat akademik",
    ],
    key: "B",
    pembahasan:
      "Nasionalisme diwujudkan melalui komitmen dan kontribusi bagi bangsa, yang dapat dilakukan dari mana saja. Dr. Laras mempertahankan kewarganegaraan dan aktif berkontribusi pada pengembangan SDM serta industri nasional. Opsi D pengecoh terdekat: status WNI memang bagian dari komitmennya, tetapi nasionalisme tidak cukup diukur dari status semata. Kontribusi nyatanya yang membuat penilaian B paling tepat.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Pemerintah sebuah kota berencana melarang semua kedai kopi bermerek asing dengan alasan \"melindungi budaya dan ekonomi bangsa\". Pelaku usaha lokal terbelah: sebagian mendukung, sebagian lain khawatir kota kehilangan investasi dan lapangan kerja.\n\nKebijakan yang paling mencerminkan nasionalisme ekonomi yang sehat adalah ...",
    options: [
      "Melarang seluruh merek asing agar produk lokal tidak memiliki pesaing",
      "Membuka pasar seluas-luasnya tanpa keberpihakan kepada pelaku usaha lokal",
      "Mengajak masyarakat memboikot semua produk asing",
      "Membiarkan mekanisme pasar menentukan tanpa campur tangan pemerintah",
      "Memperkuat daya saing kedai kopi lokal melalui pembinaan, akses pembiayaan, kemitraan dengan petani kopi, dan promosi, tanpa kebijakan diskriminatif yang melanggar ketentuan",
    ],
    key: "E",
    pembahasan:
      "Nasionalisme ekonomi yang sehat berarti berpihak pada pelaku usaha dalam negeri dengan meningkatkan daya saing, bukan menutup diri secara diskriminatif. Opsi A dan C cenderung chauvinistis dan berisiko melanggar ketentuan perdagangan serta merugikan lapangan kerja. Opsi B dan D mengabaikan peran negara dalam melindungi dan memberdayakan pelaku usaha lokal.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt: "Pernyataan yang paling tepat untuk membedakan nasionalisme Indonesia dengan chauvinisme adalah ...",
    options: [
      "Nasionalisme Indonesia menempatkan cinta tanah air dalam bingkai kemanusiaan yang adil dan beradab, sehingga tidak merendahkan bangsa lain",
      "Chauvinisme hanya muncul dalam situasi perang, sedangkan nasionalisme muncul dalam keadaan damai",
      "Nasionalisme Indonesia menolak semua pengaruh asing, sedangkan chauvinisme menerimanya secara selektif",
      "Keduanya hanya berbeda pada tingkat intensitas rasa cinta tanah air",
      "Chauvinisme dapat dibenarkan apabila digunakan untuk membela budaya bangsa",
    ],
    key: "A",
    pembahasan:
      "Nasionalisme Indonesia adalah nasionalisme yang dijiwai Pancasila, termasuk sila kedua, sehingga mencintai bangsa sendiri tanpa merendahkan bangsa lain. Chauvinisme adalah paham yang mengagungkan bangsa sendiri secara berlebihan dan merendahkan bangsa lain. Opsi D tampak masuk akal, tetapi perbedaannya bersifat prinsip (menghargai atau merendahkan bangsa lain), bukan sekadar intensitas.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Sebuah negara tetangga yang serumpun mengajukan sebuah kesenian tradisional sebagai warisan budaya takbenda ke UNESCO. Kesenian tersebut juga hidup di beberapa daerah di Indonesia. Di media sosial, muncul ajakan meretas situs pemerintah negara tetangga itu.\n\nSikap yang paling tepat dari pemerintah dan masyarakat Indonesia adalah ...",
    options: [
      "Mendukung ajakan peretasan sebagai bentuk pembelaan budaya",
      "Mengabaikan karena kesenian tersebut tidak lagi populer di Indonesia",
      "Memutus seluruh kerja sama budaya dengan negara tersebut",
      "Memperkuat inventarisasi, pelestarian, dan pengusulan warisan budaya melalui jalur resmi, termasuk mempertimbangkan pengusulan bersama karena budaya serumpun dapat dimiliki lintas negara",
      "Menuntut negara tetangga menarik usulannya melalui demonstrasi besar-besaran",
    ],
    key: "D",
    pembahasan:
      "Nasionalisme yang dewasa menempuh jalur yang sah dan memahami bahwa budaya serumpun dapat menjadi milik bersama. UNESCO memungkinkan pengusulan bersama (multinasional). Langkah terbaik adalah memperkuat dokumentasi dan pelestarian. Peretasan (A) melanggar hukum, sedangkan C dan E bersifat konfrontatif dan tidak menyelesaikan persoalan.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Sebuah perusahaan rintisan teknologi kesehatan dalam negeri berkembang pesat dan menyimpan jutaan data rekam medis warga. Untuk menekan biaya, direksi berencana memindahkan seluruh data ke pusat data di luar negeri tanpa memperhatikan ketentuan pelindungan data.\n\nSikap yang paling mencerminkan nasionalisme di era digital adalah ...",
    options: [
      "Mendukung rencana karena efisiensi biaya penting bagi perusahaan dalam negeri",
      "Menolak semua penggunaan layanan teknologi asing",
      "Mematuhi ketentuan pelindungan data pribadi dan penempatan data strategis, serta memanfaatkan teknologi global secara aman tanpa mengorbankan kedaulatan data warga",
      "Menyerahkan sepenuhnya pada persetujuan para investor",
      "Memindahkan data, lalu mengumumkannya kepada publik agar transparan",
    ],
    key: "C",
    pembahasan:
      "Kedaulatan data adalah bagian dari kedaulatan negara di era digital. Sikap nasionalis tidak menolak teknologi global, tetapi memastikan data warga terlindungi sesuai peraturan perundang-undangan. Opsi B terlalu ekstrem, A dan D mengabaikan pelindungan data, sedangkan E tetap berisiko melanggar ketentuan meskipun transparan.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Seorang pembuat konten mengunggah video yang mengubah lirik lagu kebangsaan Indonesia Raya menjadi lirik jenaka untuk promosi produk. Ia berdalih bahwa video itu justru membuat anak muda \"lebih akrab\" dengan lagu kebangsaan.\n\nPenilaian yang paling tepat terhadap tindakan tersebut adalah ...",
    options: [
      "Tidak dapat dibenarkan, karena lagu kebangsaan adalah simbol negara yang dilindungi undang-undang dan tidak boleh diubah atau dipakai untuk merendahkan kehormatannya",
      "Dapat dibenarkan sebagai bagian dari kebebasan berekspresi",
      "Dapat dibenarkan asalkan tidak dipakai untuk tujuan komersial",
      "Hanya persoalan etika, bukan persoalan hukum",
      "Dapat dibenarkan apabila berhasil meningkatkan minat anak muda",
    ],
    key: "A",
    pembahasan:
      "UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan mengatur penghormatan terhadap lagu kebangsaan, termasuk larangan mengubah lagu kebangsaan dengan nada, irama, kata-kata, dan gubahan lain dengan maksud menghina atau merendahkan kehormatan lagu kebangsaan, serta memperdengarkannya untuk iklan komersial. Niat baik tidak menghapus pelanggaran tersebut.",
  },

  // ---------------------------------------------------------------- Integritas
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Bayu, ASN di badan kepegawaian daerah, mendengar bahwa ayahnya yang sudah pensiun menjanjikan kepada beberapa tetangga bahwa anak mereka dapat \"dibantu lolos\" seleksi CPNS melalui Bayu, dengan imbalan sejumlah uang. Sebagian uang sudah diterima ayahnya.\n\nTindakan Bayu yang paling mencerminkan integritas adalah ...",
    options: [
      "Membiarkan karena Bayu sendiri tidak menerima uang dan tidak akan membantu",
      "Meminta ayahnya menghentikan janji itu tanpa mengembalikan uang yang sudah diterima",
      "Membantu satu tetangga yang paling membutuhkan agar ayahnya tidak malu",
      "Menghentikan praktik itu, memastikan uang dikembalikan, menjelaskan kepada warga bahwa seleksi CPNS bebas pungutan dan titipan, serta melaporkan kepada atasan agar kasus ditangani bila ada pihak yang dirugikan",
      "Mengundurkan diri dari tugas di badan kepegawaian",
    ],
    key: "D",
    pembahasan:
      "Integritas menuntut keberanian bertindak meskipun melibatkan keluarga. Praktik percaloan merusak kepercayaan publik terhadap seleksi ASN dan dapat merugikan warga. Langkah tepat: menghentikan, memulihkan kerugian, meluruskan informasi, dan melapor. Opsi B setengah hati, A dan E menghindari tanggung jawab, sedangkan C merupakan pelanggaran nyata.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt: "Berdasarkan ketentuan pelaporan gratifikasi, penerimaan berikut yang TIDAK wajib dilaporkan oleh pegawai adalah ...",
    options: [
      "Voucer belanja dari penyedia yang sedang menjadi rekanan instansi",
      "Potongan harga khusus yang hanya diberikan kepada pejabat instansi tertentu",
      "Honorarium sebagai narasumber dalam kegiatan instansi pemerintah lain yang dibayarkan sesuai standar biaya yang berlaku",
      "Hadiah pernikahan bernilai tinggi dari penyedia jasa rekanan kantor",
      "Tiket konser dari pemohon izin yang berkasnya sedang diproses",
    ],
    key: "C",
    pembahasan:
      "Kompensasi kedinasan seperti honorarium, transportasi, dan akomodasi yang dibayarkan sesuai standar biaya yang berlaku termasuk gratifikasi yang tidak wajib dilaporkan, selama tidak ada konflik kepentingan dan tidak melanggar ketentuan instansi. Opsi A, B, D, dan E berkaitan dengan jabatan dan berasal dari pihak yang memiliki kepentingan, sehingga wajib ditolak atau dilaporkan.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Saat menyusun rekapitulasi, Nadia menemukan bukti bahwa seorang rekan senior beberapa kali membuat laporan perjalanan dinas fiktif. Rekan itu dikenal dekat dengan pimpinan, dan Nadia khawatir laporannya akan berdampak buruk bagi kariernya.\n\nTindakan Nadia yang paling tepat adalah ...",
    options: [
      "Menyimpan bukti dan menunggu sampai ada pemeriksaan dari luar",
      "Menegur rekan tersebut di depan tim agar jera",
      "Mengunggah bukti ke media sosial agar mendapat perhatian publik",
      "Meminta rekan tersebut mengembalikan uang secara diam-diam",
      "Melaporkan dugaan pelanggaran melalui sistem pelaporan pelanggaran (whistleblowing system) instansi atau APIP dengan menyertakan bukti, sambil memanfaatkan jaminan kerahasiaan pelapor",
    ],
    key: "E",
    pembahasan:
      "Integritas menuntut keberanian melapor melalui jalur yang tepat. Whistleblowing system dirancang untuk melindungi kerahasiaan pelapor sehingga kekhawatiran Nadia dapat diatasi. Opsi D tampak bijak, tetapi menutupi pelanggaran dan tidak memulihkan sistem. Opsi B dan C mempermalukan tanpa proses, sedangkan A pasif.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Teguh ditunjuk sebagai pewawancara dalam seleksi pegawai pemerintah dengan perjanjian kerja (PPPK). Pada daftar peserta, ia menemukan nama keponakannya.\n\nSikap Teguh yang paling tepat adalah ...",
    options: [
      "Tetap mewawancarai dan menilai keponakannya seobjektif mungkin",
      "Menyatakan adanya hubungan keluarga kepada panitia dan meminta agar keponakannya diwawancarai oleh pewawancara lain",
      "Memberi nilai rendah kepada keponakannya agar tidak dicurigai",
      "Meminta keponakannya mengundurkan diri dari seleksi",
      "Merahasiakan hubungan keluarga karena keponakannya memang kompeten",
    ],
    key: "B",
    pembahasan:
      "Konflik kepentingan harus diungkapkan dan dihindari, bukan dikelola sendiri. Teguh perlu menyatakan hubungan keluarga dan tidak terlibat menilai keponakannya. Opsi A tampak objektif, tetapi tetap mengandung konflik kepentingan. Opsi C tidak adil bagi peserta, D merugikan hak peserta, dan E menyembunyikan konflik.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang pejabat yang baru dilantik menerima warisan sebidang tanah dari orang tuanya. Ia khawatir, jika dicantumkan dalam laporan harta kekayaan, hartanya akan tampak melonjak dan dicurigai publik.\n\nSikap yang paling mencerminkan integritas adalah ...",
    options: [
      "Melaporkan tanah warisan itu secara benar dan lengkap dalam laporan harta kekayaan beserta asal-usulnya",
      "Tidak melaporkan tanah itu sampai sertifikatnya dibalik nama",
      "Mengatasnamakan tanah itu kepada saudara agar tidak perlu dilaporkan",
      "Melaporkan dengan nilai yang lebih rendah agar tidak menarik perhatian",
      "Menjual tanah itu sebelum batas waktu pelaporan",
    ],
    key: "A",
    pembahasan:
      "Laporan harta kekayaan harus benar, lengkap, dan disertai asal-usul harta. Harta yang diperoleh secara sah, seperti warisan, tidak perlu disembunyikan. Justru kejujuran pelaporan menjadi bukti integritas. Opsi B, C, D, dan E merupakan bentuk ketidakjujuran atau penghindaran kewajiban.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Raka, seorang ASN, menjadi admin grup percakapan komunitas pesepeda yang beranggotakan ratusan orang. Menjelang pemilu, beberapa anggota mulai membagikan materi kampanye salah satu calon dan meminta Raka menyematkan (pin) pesan tersebut.\n\nSikap Raka yang paling tepat adalah ...",
    options: [
      "Menyematkan pesan karena grup itu bukan grup kedinasan",
      "Keluar dari grup agar tidak terlibat",
      "Membiarkan anggota berkampanye selama Raka tidak ikut berkomentar",
      "Menyematkan pesan dari semua calon agar adil",
      "Menolak menyematkan pesan, menyampaikan aturan grup agar tidak memuat kampanye, dan menegakkannya secara sama terhadap semua calon tanpa memberi tanda dukungan",
    ],
    key: "E",
    pembahasan:
      "Netralitas ASN berlaku juga di media sosial, termasuk tindakan seperti menyukai, membagikan, atau menyematkan konten kampanye. Sebagai admin, Raka dapat menegakkan aturan grup secara setara bagi semua calon. Opsi D tampak adil, tetapi tetap merupakan keterlibatan ASN dalam penyebaran materi kampanye. Opsi C membiarkan grup yang dikelolanya menjadi sarana kampanye.",
  },

  // ---------------------------------------------------------------- Bela Negara
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Seorang pranata komputer menemukan celah keamanan pada situs layanan milik pemerintah daerah lain yang memungkinkan data warga diakses tanpa izin. Teman-temannya menyarankan agar celah itu diunggah ke forum peretas supaya pemerintah \"tersadar\".\n\nTindakan yang paling mencerminkan bela negara di ranah siber adalah ...",
    options: [
      "Mengunggah temuan ke forum peretas agar mendapat perhatian",
      "Mencoba mengunduh sebagian data sebagai bukti",
      "Melaporkan celah tersebut secara bertanggung jawab kepada pengelola situs dan tim tanggap insiden siber berwenang tanpa menyebarluaskannya",
      "Membiarkan karena situs itu bukan milik instansinya",
      "Mengumumkan di media sosial bahwa situs itu tidak aman",
    ],
    key: "C",
    pembahasan:
      "Bela negara di ranah siber diwujudkan dengan melindungi sistem dan data negara. Pengungkapan yang bertanggung jawab (responsible disclosure) kepada pengelola dan tim tanggap insiden siber memungkinkan celah diperbaiki sebelum dimanfaatkan pihak jahat. Opsi A dan E justru membuka peluang serangan, B melanggar hukum, dan D abai.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Selama berbulan-bulan, ratusan akun anonim yang dikendalikan dari luar negeri menyebarkan data palsu bahwa program swasembada pangan Indonesia gagal total. Mereka menggiring opini agar masyarakat menolak produk pertanian dalam negeri dan mempercayai bahwa ketergantungan impor tidak terhindarkan.\n\nFenomena tersebut paling tepat dikategorikan sebagai ...",
    options: [
      "Ancaman nonmiliter yang memanfaatkan perang informasi untuk melemahkan ketahanan nasional",
      "Kritik kebijakan yang sah dalam negara demokrasi",
      "Ancaman militer karena dikendalikan oleh pihak asing",
      "Persaingan dagang biasa yang tidak berkaitan dengan ketahanan nasional",
      "Gangguan teknis pada platform media sosial",
    ],
    key: "A",
    pembahasan:
      "Operasi informasi yang terkoordinasi, menggunakan akun anonim dan data palsu untuk menggiring opini publik, merupakan ancaman nonmiliter yang dapat melemahkan ketahanan nasional, termasuk di bidang pangan. Kritik yang sah (B) berbasis fakta dan disampaikan secara terbuka. Ancaman militer (C) melibatkan kekuatan bersenjata.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Berdasarkan Undang-Undang tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, warga negara yang secara sukarela mendaftar, lulus seleksi, mengikuti pelatihan dasar kemiliteran, lalu ditetapkan untuk memperbesar dan memperkuat kekuatan TNI disebut ...",
    options: ["Komponen Utama", "Komponen Pendukung", "Rakyat Terlatih", "Komponen Cadangan", "Wajib Militer"],
    key: "D",
    pembahasan:
      "UU Nomor 23 Tahun 2019 membagi sumber daya pertahanan menjadi Komponen Utama (TNI), Komponen Cadangan (disiapkan untuk memperbesar dan memperkuat Komponen Utama, diikuti warga negara secara sukarela melalui seleksi dan pelatihan), serta Komponen Pendukung (termasuk Rakyat Terlatih). Indonesia tidak menerapkan wajib militer.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Seusai sebuah pertandingan sepak bola yang diwarnai kericuhan antarsuporter, seorang remaja meretas dan mengubah tampilan situs resmi lembaga pemerintah negara lawan dengan pesan \"Indonesia tidak bisa dihina\". Aksinya dipuji banyak warganet sebagai \"bela negara digital\".\n\nPenilaian yang paling tepat adalah ...",
    options: [
      "Tindakan itu merupakan bela negara karena membela kehormatan bangsa",
      "Tindakan itu dapat dibenarkan karena negara lawan yang lebih dahulu menghina",
      "Tindakan itu tergolong bela negara nonfisik karena tidak menggunakan senjata",
      "Tindakan itu wajar karena dilakukan oleh remaja yang belum dewasa",
      "Tindakan itu bukan bela negara, karena melanggar hukum, berpotensi memicu konflik antarnegara, dan bela negara harus dilakukan dengan cara yang sah",
    ],
    key: "E",
    pembahasan:
      "Bela negara adalah sikap dan perilaku yang dijiwai kecintaan kepada NKRI yang dilaksanakan sesuai Pancasila dan UUD 1945, sehingga harus ditempuh dengan cara yang sah. Peretasan situs negara lain merupakan tindak pidana siber dan dapat memperburuk hubungan antarnegara. Opsi C keliru karena tidak semua aksi nonfisik otomatis termasuk bela negara.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt: "Di antara contoh berikut, yang paling tepat menggambarkan nilai dasar bela negara \"memiliki kemampuan awal bela negara\" adalah ...",
    options: [
      "Menghafal teks Pancasila dan pembukaan UUD 1945",
      "Menjaga kebugaran jasmani dan kesiapan mental, serta mengikuti pelatihan tanggap darurat bencana di lingkungannya",
      "Mengikuti upacara bendera setiap tanggal 17",
      "Membeli produk dalam negeri",
      "Mengikuti pemilu dengan menggunakan hak pilih",
    ],
    key: "B",
    pembahasan:
      "Nilai dasar \"memiliki kemampuan awal bela negara\" mencakup kemampuan psikis (kecerdasan emosional, disiplin, ulet) dan fisik (sehat, bugar, terampil) sehingga siap dikerahkan ketika dibutuhkan, termasuk dalam situasi darurat. Opsi lain lebih tepat sebagai wujud nilai cinta tanah air, setia kepada Pancasila, atau sadar berbangsa dan bernegara.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Di sebuah desa perbatasan, sebagian besar transaksi jual beli menggunakan mata uang negara tetangga karena pasokan barang berasal dari sana dan tidak ada layanan perbankan di desa tersebut. Pemerintah daerah ingin memperkuat kedaulatan negara di wilayah itu.\n\nLangkah yang paling tepat adalah ...",
    options: [
      "Melarang warga bertransaksi dengan pedagang dari negara tetangga",
      "Menyita mata uang asing yang beredar di desa",
      "Memperluas akses layanan keuangan dan ketersediaan rupiah, memperkuat pasokan barang dari dalam negeri, dan menyosialisasikan kewajiban penggunaan rupiah sesuai undang-undang",
      "Membiarkan karena penggunaan mata uang asing memudahkan warga",
      "Meminta aparat keamanan berjaga di pasar desa",
    ],
    key: "C",
    pembahasan:
      "UU Nomor 7 Tahun 2011 tentang Mata Uang mewajibkan penggunaan rupiah dalam transaksi di wilayah NKRI. Penegakannya di perbatasan memerlukan pendekatan kesejahteraan: akses rupiah, layanan keuangan, dan pasokan barang dalam negeri, sehingga warga dapat memenuhi kewajiban itu. Opsi A dan B represif serta merugikan warga, D abai, dan E tidak menyentuh akar masalah.",
  },

  // ---------------------------------------------------------------- Empat Konsensus Kebangsaan
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 3,
    prompt:
      "Sekelompok anggota MPR mengusulkan perubahan UUD NRI Tahun 1945 untuk mengubah bentuk negara Indonesia menjadi negara federal dengan alasan pemerataan pembangunan.\n\nBerdasarkan UUD NRI Tahun 1945, usulan tersebut ...",
    options: [
      "Dapat diproses apabila diajukan oleh sekurang-kurangnya 1/3 anggota MPR",
      "Dapat diproses apabila disetujui melalui referendum",
      "Dapat diproses apabila disetujui sekurang-kurangnya 50% ditambah satu anggota MPR",
      "Dapat diproses apabila didukung oleh seluruh pemerintah daerah",
      "Tidak dapat diproses, karena khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan",
    ],
    key: "E",
    pembahasan:
      "Pasal 37 ayat (5) UUD NRI Tahun 1945 menegaskan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Ketentuan pengusulan oleh 1/3 anggota MPR (A) dan persetujuan 50% ditambah satu anggota (C) berlaku untuk perubahan pasal lainnya, bukan bentuk negara.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Pancasila",
    difficulty: 3,
    prompt:
      "Demi menjaga \"persatuan\", sebuah pemerintah daerah melarang kelompok minoritas di wilayahnya mendirikan rumah ibadah, padahal persyaratan perizinannya telah terpenuhi.\n\nBerdasarkan sifat sila-sila Pancasila sebagai satu kesatuan yang bersifat hierarkis piramidal, kebijakan tersebut keliru karena ...",
    options: [
      "Sila ketiga lebih tinggi kedudukannya daripada sila pertama",
      "Pelaksanaan sila ketiga harus dijiwai oleh sila pertama dan sila kedua, sehingga persatuan tidak boleh dicapai dengan mengorbankan kebebasan beragama dan kemanusiaan",
      "Sila-sila Pancasila dapat dilaksanakan secara terpisah sesuai kebutuhan daerah",
      "Persatuan hanya dapat dicapai melalui musyawarah sesuai sila keempat",
      "Kebijakan daerah tidak terikat pada nilai-nilai Pancasila",
    ],
    key: "B",
    pembahasan:
      "Dalam susunan hierarkis piramidal, setiap sila dijiwai oleh sila-sila sebelumnya dan menjiwai sila-sila sesudahnya. Persatuan Indonesia (sila ketiga) harus dijiwai Ketuhanan Yang Maha Esa dan Kemanusiaan yang Adil dan Beradab. Persatuan yang dibangun dengan meniadakan hak beribadah kelompok minoritas bertentangan dengan kesatuan sila-sila Pancasila. Opsi A membalik hierarki, sedangkan C dan E bertentangan dengan sifat Pancasila.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 2,
    prompt:
      "Sebuah asosiasi petani menilai beberapa pasal dalam suatu undang-undang merugikan hak konstitusional mereka atas penghidupan yang layak.\n\nUpaya hukum yang paling tepat untuk ditempuh asosiasi tersebut adalah ...",
    options: [
      "Mengajukan uji materi ke Mahkamah Agung",
      "Mengajukan gugatan ke Pengadilan Tata Usaha Negara",
      "Mengajukan pengujian undang-undang terhadap UUD NRI Tahun 1945 ke Mahkamah Konstitusi",
      "Mengadukan undang-undang tersebut ke Komnas HAM agar dibatalkan",
      "Meminta Presiden mencabut undang-undang melalui keputusan presiden",
    ],
    key: "C",
    pembahasan:
      "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD. Mahkamah Agung (A) menguji peraturan di bawah undang-undang terhadap undang-undang. PTUN (B) mengadili sengketa keputusan tata usaha negara, Komnas HAM (D) tidak berwenang membatalkan undang-undang, dan keputusan presiden (E) tidak dapat mencabut undang-undang.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — Bhinneka Tunggal Ika",
    difficulty: 3,
    prompt:
      "Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya Mpu Tantular, yang lengkapnya berbunyi \"Bhinneka tunggal ika, tan hana dharma mangrwa\".\n\nMakna frasa \"tan hana dharma mangrwa\" yang paling relevan dengan sikap ASN masa kini adalah ...",
    options: [
      "Tidak ada pengabdian yang mendua, sehingga kesetiaan ASN kepada negara tidak boleh terbelah oleh kepentingan golongan",
      "Tidak ada agama yang lebih tinggi daripada agama lainnya",
      "Semua perbedaan harus dihapuskan demi persatuan",
      "Setiap daerah boleh memiliki aturan sendiri yang berbeda dengan pusat",
      "Kebenaran hanya dimiliki oleh kelompok mayoritas",
    ],
    key: "A",
    pembahasan:
      "\"Tan hana dharma mangrwa\" bermakna tidak ada kebenaran (dharma) yang mendua. Dalam konteks kebangsaan, maknanya adalah pengabdian dan kesetiaan yang utuh kepada bangsa dan negara, tidak terbelah oleh kepentingan golongan. Opsi C bertentangan dengan Bhinneka yang menghargai perbedaan, sedangkan B, D, dan E menafsirkan secara keliru.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — NKRI",
    difficulty: 3,
    prompt:
      "Sebelum tahun 1957, wilayah laut Indonesia diukur 3 mil dari garis pantai setiap pulau berdasarkan aturan peninggalan kolonial, sehingga terdapat laut bebas di antara pulau-pulau Indonesia.\n\nArti penting Deklarasi Djuanda 1957 bagi keutuhan NKRI adalah ...",
    options: [
      "Menetapkan batas darat Indonesia dengan negara tetangga",
      "Menetapkan Indonesia sebagai negara federal kepulauan",
      "Membuka seluruh perairan Indonesia bagi pelayaran internasional tanpa batas",
      "Menyatakan laut di antara dan di sekitar pulau-pulau Indonesia sebagai satu kesatuan wilayah, prinsip yang kemudian diakui sebagai konsep negara kepulauan dalam UNCLOS 1982",
      "Menetapkan zona ekonomi eksklusif sejauh 200 mil laut",
    ],
    key: "D",
    pembahasan:
      "Deklarasi Djuanda menyatakan bahwa laut di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia merupakan bagian wilayah NKRI. Prinsip negara kepulauan ini kemudian diakui dalam Konvensi Hukum Laut PBB (UNCLOS) 1982 dan menjadi dasar Wawasan Nusantara. ZEE 200 mil (E) diatur kemudian dan bukan isi utama Deklarasi Djuanda.",
  },
  {
    subtes: "TWK",
    topic: "Empat Konsensus Kebangsaan — UUD 1945",
    difficulty: 3,
    prompt:
      "Seorang warga dijatuhi pidana karena menyebarkan ujaran kebencian berbasis agama di media sosial. Ia berdalih bahwa UUD NRI Tahun 1945 menjamin kebebasan menyatakan pendapat tanpa batas.\n\nKetentuan UUD NRI Tahun 1945 yang paling tepat untuk menjawab dalih tersebut adalah ...",
    options: [
      "Pasal 28E ayat (3) tentang kebebasan berserikat, berkumpul, dan mengeluarkan pendapat",
      "Pasal 28F tentang hak berkomunikasi dan memperoleh informasi",
      "Pasal 28I ayat (1) tentang hak yang tidak dapat dikurangi dalam keadaan apa pun",
      "Pasal 28J ayat (2) tentang pembatasan hak dan kebebasan dengan undang-undang untuk menghormati hak orang lain serta menjaga moral, nilai agama, keamanan, dan ketertiban umum",
      "Pasal 29 ayat (2) tentang kemerdekaan memeluk agama",
    ],
    key: "D",
    pembahasan:
      "Pasal 28J ayat (2) menegaskan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk pada pembatasan yang ditetapkan undang-undang untuk menjamin pengakuan serta penghormatan atas hak orang lain dan memenuhi tuntutan yang adil sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum. Pasal 28E ayat (3) justru menjadi dasar dalih pelaku, bukan jawabannya.",
  },

  // ---------------------------------------------------------------- Bahasa Indonesia
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah teks berikut.\n\n\"Transisi energi kerap dipahami sebatas mengganti pembangkit batu bara dengan pembangkit surya atau angin. Padahal, persoalannya jauh lebih luas. Pembangkit energi terbarukan membutuhkan jaringan transmisi yang mampu menyalurkan listrik dari lokasi yang sering kali jauh dari pusat beban. Sifat pasokannya yang berfluktuasi juga menuntut sistem penyimpanan energi. Di sisi lain, daerah yang selama ini bergantung pada tambang batu bara memerlukan sumber ekonomi pengganti agar pekerjanya tidak kehilangan penghidupan. Tanpa perencanaan yang menyeluruh, transisi energi justru dapat menimbulkan ketimpangan baru.\"\n\nSimpulan yang paling tepat dari teks tersebut adalah ...",
    options: [
      "Keberhasilan transisi energi memerlukan perencanaan menyeluruh yang mencakup infrastruktur, teknologi, dan dampak sosial-ekonomi",
      "Pembangkit batu bara sebaiknya tetap dipertahankan untuk menghindari ketimpangan",
      "Energi surya dan angin tidak dapat diandalkan karena pasokannya berfluktuasi",
      "Masalah utama transisi energi adalah jauhnya lokasi pembangkit dari pusat beban",
      "Pekerja tambang batu bara akan kehilangan penghidupan akibat transisi energi",
    ],
    key: "A",
    pembahasan:
      "Teks menguraikan beberapa aspek transisi energi (jaringan, penyimpanan, dampak sosial-ekonomi), lalu ditutup dengan penegasan pentingnya perencanaan menyeluruh. Opsi D dan E hanya rincian, C berlebihan, dan B tidak didukung teks yang tidak menolak transisi energi.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Paragraf Padu",
    difficulty: 3,
    prompt:
      "Susunlah kalimat-kalimat berikut menjadi paragraf yang padu.\n\n(1) Akibatnya, nilai tambah dan lapangan kerja justru dinikmati oleh negara pengolah.\n(2) Selama puluhan tahun, sebagian besar komoditas tambang Indonesia diekspor dalam bentuk bahan mentah.\n(3) Kebijakan hilirisasi hadir untuk membalik keadaan tersebut dengan mewajibkan pengolahan di dalam negeri.\n(4) Namun, keberhasilan kebijakan ini tetap bergantung pada kesiapan energi, infrastruktur, dan sumber daya manusia.\n\nSusunan yang tepat adalah ...",
    options: ["(2), (3), (1), (4)", "(1), (2), (3), (4)", "(2), (1), (4), (3)", "(2), (1), (3), (4)", "(3), (2), (1), (4)"],
    key: "D",
    pembahasan:
      "Kalimat (2) memperkenalkan keadaan awal. Kalimat (1) diawali \"Akibatnya\" sehingga menyatakan dampak keadaan itu. Kalimat (3) merujuk \"keadaan tersebut\" dan menghadirkan solusi. Kalimat (4) diawali \"Namun\" dan merujuk \"kebijakan ini\", sehingga berada di akhir. Susunan: (2), (1), (3), (4).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kepaduan Paragraf",
    difficulty: 2,
    prompt:
      "Bacalah paragraf berikut.\n\n(1) Sagu merupakan sumber karbohidrat yang telah lama menjadi pangan pokok masyarakat di Maluku dan Papua. (2) Tanaman ini mampu tumbuh di lahan basah tanpa pupuk dan pestisida. (3) Harga beras premium di pasar modern meningkat menjelang akhir tahun. (4) Satu batang sagu dewasa dapat menghasilkan ratusan kilogram pati. (5) Karena itu, sagu berpotensi besar mendukung penganekaragaman pangan nasional.\n\nKalimat yang merusak kepaduan paragraf tersebut adalah ...",
    options: ["Kalimat (2)", "Kalimat (3)", "Kalimat (4)", "Kalimat (5)", "Kalimat (1)"],
    key: "B",
    pembahasan:
      "Paragraf membahas keunggulan sagu sebagai sumber pangan. Kalimat (3) tentang kenaikan harga beras premium di pasar modern tidak berhubungan langsung dengan gagasan utama tersebut, sehingga merusak kepaduan paragraf.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 3,
    prompt: "Kalimat yang penggunaan huruf kapitalnya tepat sesuai EYD Edisi V adalah ...",
    options: [
      "Rapat itu dihadiri Menteri Pertanian dan para Kepala Dinas dari seluruh provinsi.",
      "Kami berangkat ke pulau Seram menggunakan kapal penumpang.",
      "Ia lulusan Fakultas Ekonomi yang kini bekerja di dinas Perindustrian.",
      "Kami membeli gula Jawa dan kacang Bogor di pasar tradisional.",
      "Gubernur Jawa Tengah meresmikan pabrik pengolahan kopi di Kabupaten Temanggung pada hari Jumat.",
    ],
    key: "E",
    pembahasan:
      "Opsi E tepat: nama jabatan yang diikuti nama wilayah (Gubernur Jawa Tengah) dan nama geografi (Kabupaten Temanggung) diawali huruf kapital, sedangkan kata \"hari\" ditulis kecil. Opsi A: \"kepala dinas\" yang tidak diikuti nama instansi atau orang ditulis kecil. Opsi B: \"Pulau Seram\" adalah nama geografi. Opsi C: \"Dinas Perindustrian\" adalah nama instansi. Opsi D: nama geografi sebagai penjelas nama jenis ditulis kecil (gula jawa, kacang bogor).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah teks berikut.\n\n\"Setiap tahun, sebagian anggaran program pemberdayaan desa habis untuk pelatihan yang materinya diulang-ulang dan pesertanya itu-itu saja. Laporan kegiatan selalu mencatat target tercapai karena yang dihitung hanyalah jumlah pelatihan dan jumlah peserta. Tidak ada yang menanyakan berapa warga yang kemudian benar-benar membuka usaha atau meningkat pendapatannya. Sudah saatnya ukuran keberhasilan program bergeser dari keluaran ke hasil dan dampak.\"\n\nTujuan penulis menulis teks tersebut adalah ...",
    options: [
      "Melaporkan capaian program pemberdayaan desa",
      "Mengusulkan penghapusan program pelatihan di desa",
      "Mengkritik cara pengukuran keberhasilan program dan mendorong penggunaan ukuran berbasis hasil dan dampak",
      "Menjelaskan prosedur penyusunan laporan kegiatan desa",
      "Membandingkan program pemberdayaan desa dengan program di kota",
    ],
    key: "C",
    pembahasan:
      "Penulis menunjukkan kelemahan ukuran keberhasilan yang hanya menghitung keluaran (jumlah pelatihan dan peserta), lalu menegaskan perlunya beralih ke ukuran hasil dan dampak. Teks bersifat kritik dan ajakan, bukan laporan (A) atau prosedur (D). Penulis tidak mengusulkan penghapusan pelatihan (B).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Konjungsi Antarkalimat",
    difficulty: 2,
    prompt:
      "Lengkapilah teks berikut dengan konjungsi yang tepat.\n\n\"Produksi padi nasional tahun ini naik 4%. (...), impor beras masih dilakukan karena cadangan beras pemerintah berada di bawah batas aman. (...), pemerintah menargetkan penyerapan gabah petani dalam negeri ditingkatkan tahun depan.\"",
    options: [
      "Oleh karena itu; Meskipun demikian",
      "Meskipun demikian; Oleh karena itu",
      "Selain itu; Namun",
      "Akibatnya; Selain itu",
      "Bahkan; Sebaliknya",
    ],
    key: "B",
    pembahasan:
      "Kalimat kedua bertentangan dengan harapan dari kalimat pertama (produksi naik, tetapi impor tetap dilakukan), sehingga tepat memakai konjungsi pertentangan \"Meskipun demikian\". Kalimat ketiga merupakan tindak lanjut atau akibat dari keadaan tersebut, sehingga tepat memakai \"Oleh karena itu\".",
  },
]
