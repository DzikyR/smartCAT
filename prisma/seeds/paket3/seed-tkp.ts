import { balanceBestPosition } from "../seed-tkp"
import type { SeedTKP } from "../types"

/**
 * Paket 3 — 45 soal HOTS Tes Karakteristik Pribadi (TKP), fokus Layanan & Birokrasi Digital
 * (SPBE, pelayanan di daerah 3T, keamanan data ASN, disinformasi):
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
      "Kantor Anda telah memindahkan layanan surat keterangan ke aplikasi. Seorang warga lanjut usia datang ke kantor tanpa telepon pintar dan tidak paham cara memakai aplikasi. Sikap Anda adalah ...",
    options: [
      "Meminta warga pulang dan meminta bantuan anak atau cucunya untuk mendaftar di aplikasi",
      "Membantu warga mengajukan layanan melalui aplikasi di gerai bantuan kantor dan menjelaskan langkahnya secara sederhana",
      "Menyarankan warga datang lagi saat ada kegiatan sosialisasi aplikasi",
      "Menyampaikan bahwa layanan tatap muka sudah ditutup sesuai kebijakan",
      "Memproses permohonan secara manual tanpa pencatatan agar cepat selesai",
    ],
    scores: [3, 5, 4, 2, 1],
    pembahasan:
      "Transformasi digital tidak boleh meninggalkan kelompok rentan. Skor 5: mendampingi warga memakai kanal resmi sehingga layanan tuntas dan tercatat. Skor 4: tetap memberi jalan, tetapi menunda layanan. Skor 3: mengalihkan beban kepada keluarga warga. Skor 2: menolak secara kaku. Skor 1: melanggar prosedur pencatatan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Anda bertugas merekam data KTP elektronik di sebuah pulau kecil. Sinyal internet terputus ketika masih ada puluhan warga yang menunggu sejak subuh setelah menyeberang dengan perahu. Tindakan Anda adalah ...",
    options: [
      "Menghentikan layanan dan meminta warga kembali pada kunjungan berikutnya",
      "Meminta warga menunggu tanpa kepastian sampai sinyal pulih",
      "Merekam data secara luring sesuai prosedur, memberi tanda terima, dan menyinkronkan data begitu sinyal tersedia",
      "Mencatat nama warga di kertas lalu menyerahkan perekaman ke petugas berikutnya",
      "Mendahulukan warga yang dikenal agar sebagian pekerjaan tetap selesai",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Pelayanan di daerah 3T menuntut kesiapan menghadapi keterbatasan infrastruktur. Skor 5: memakai mode luring sesuai prosedur dan memberi kepastian kepada warga. Skor 4: ada tindak lanjut, tetapi layanan belum tuntas. Skor 3: menunggu tanpa kepastian. Skor 2: menghentikan layanan. Skor 1: pilih kasih.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang warga keberatan karena daftar penerima bantuan yang ditempel di papan pengumuman desa memuat NIK lengkap dan alamat rumahnya. Anda adalah petugas yang bertanggung jawab atas pengumuman itu. Tindakan Anda adalah ...",
    options: [
      "Menjelaskan bahwa pengumuman lengkap diperlukan agar transparan",
      "Segera mengganti pengumuman dengan versi yang menyamarkan NIK dan alamat, meminta maaf, dan memperbaiki format pengumuman berikutnya",
      "Mencabut pengumuman itu tanpa menggantinya",
      "Meminta warga membuat surat keberatan resmi terlebih dahulu",
      "Mengganti pengumuman untuk warga tersebut saja",
    ],
    scores: [1, 5, 3, 2, 4],
    pembahasan:
      "Transparansi tidak boleh mengorbankan pelindungan data pribadi. Skor 5: segera memperbaiki untuk semua penerima, meminta maaf, dan mencegah terulang. Skor 4: memperbaiki sebagian. Skor 3: menghilangkan transparansi. Skor 2: membebani warga dengan prosedur. Skor 1: membenarkan pelanggaran.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Sebuah aduan di kanal SP4N-LAPOR! menyebut nama Anda sebagai petugas yang lambat memproses izin. Setelah ditelusuri, berkas tersebut tertahan karena menunggu tanda tangan unit lain. Sikap Anda adalah ...",
    options: [
      "Membalas aduan dengan menyatakan bahwa itu kesalahan unit lain",
      "Mengabaikan aduan karena Anda tidak bersalah",
      "Menyampaikan tanggapan resmi berisi status berkas, berkoordinasi dengan unit terkait agar segera diselesaikan, dan memberi tahu warga perkembangannya",
      "Meminta warga mencabut aduannya",
      "Melaporkan unit lain kepada pimpinan tanpa menanggapi aduan",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Aduan adalah kesempatan memperbaiki layanan dan harus ditindaklanjuti secara bertanggung jawab. Skor 5: memberi informasi status, mengoordinasikan penyelesaian, dan menginformasikan perkembangan. Skor 4: ada upaya penyelesaian, tetapi warga tidak mendapat tanggapan. Skor 3: berfokus menghilangkan aduan. Skor 2: menyalahkan pihak lain di ruang publik. Skor 1: mengabaikan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang warga menolak membayar tarif penerimaan negara bukan pajak (PNBP) resmi untuk sebuah layanan karena membaca unggahan viral yang menyebut layanan itu gratis. Ia mulai marah dan merekam percakapan. Sikap Anda adalah ...",
    options: [
      "Menunjukkan dasar hukum dan daftar tarif resmi dengan tenang, serta menjelaskan bahwa unggahan tersebut tidak akurat",
      "Membebaskan biaya agar warga tidak marah dan rekaman tidak viral",
      "Menolak melayani warga yang merekam percakapan",
      "Meminta satpam membawa warga keluar ruangan",
      "Menyarankan warga mengadu ke instansi lain bila tidak setuju",
    ],
    scores: [5, 1, 2, 3, 4],
    pembahasan:
      "Menghadapi disinformasi tentang layanan membutuhkan kejelasan informasi dan ketenangan. Skor 5: menjelaskan dasar hukum dan tarif resmi secara transparan. Skor 4: memberi saluran keberatan, tetapi tanpa penjelasan. Skor 3: tindakan keras yang kurang proporsional. Skor 2: menolak melayani. Skor 1: melanggar ketentuan tarif karena takut viral.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang warga tunarungu datang sendirian untuk mengurus dokumen. Kantor Anda belum memiliki juru bahasa isyarat. Tindakan Anda adalah ...",
    options: [
      "Meminta warga datang kembali bersama pendamping",
      "Melayani dengan komunikasi tertulis atau aplikasi teks di layar, memastikan warga memahami setiap langkah, dan mengusulkan penyediaan layanan bahasa isyarat",
      "Mengisikan formulir berdasarkan perkiraan Anda agar cepat",
      "Melayani dengan bahasa tulis secukupnya tanpa memastikan pemahaman warga",
      "Mencari rekan yang sedikit memahami bahasa isyarat meskipun warga harus menunggu lama",
    ],
    scores: [2, 5, 1, 3, 4],
    pembahasan:
      "Layanan publik wajib aksesibel bagi penyandang disabilitas. Skor 5: memakai cara komunikasi alternatif, memastikan pemahaman, dan mengusulkan perbaikan sistemik. Skor 4: berupaya, tetapi kurang efisien. Skor 3: melayani tanpa memastikan pemahaman. Skor 2: menunda layanan. Skor 1: mengambil keputusan atas nama warga.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Kuota antrean daring untuk layanan paspor selalu habis dalam beberapa menit. Anda menemukan indikasi bahwa calo memakai program otomatis untuk memborong slot lalu menjualnya kembali. Tindakan Anda adalah ...",
    options: [
      "Menambah kuota antrean tanpa perubahan lain",
      "Mengumumkan kepada masyarakat agar tidak menggunakan calo",
      "Melaporkan temuan kepada atasan dan tim TI disertai bukti, serta mengusulkan verifikasi identitas dan pembatasan pemesanan per NIK",
      "Membiarkan karena urusan calo adalah tanggung jawab aparat penegak hukum",
      "Membatalkan semua antrean dan kembali ke antrean langsung di kantor",
    ],
    scores: [3, 4, 5, 1, 2],
    pembahasan:
      "Pelayanan publik yang adil memerlukan sistem yang tahan penyalahgunaan. Skor 5: melapor dengan bukti dan mengusulkan perbaikan sistem. Skor 4: imbauan bermanfaat, tetapi tidak menutup celah. Skor 3: menambah kuota tanpa menyelesaikan akar masalah. Skor 2: langkah mundur yang merugikan warga. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Di kantor kecamatan kepulauan tempat Anda bertugas, kapal dari desa-desa terluar baru bersandar pukul 15.30, sedangkan jam layanan berakhir pukul 15.00. Akibatnya, banyak warga harus menginap untuk mengurus dokumen. Tindakan Anda adalah ...",
    options: [
      "Tetap menutup layanan pukul 15.00 sesuai aturan",
      "Melayani warga yang datang terlambat secara tidak resmi tanpa sepengetahuan atasan",
      "Mengusulkan kepada pimpinan penyesuaian jam layanan atau layanan khusus pada hari kedatangan kapal berdasarkan data jadwal kapal",
      "Menyarankan warga berangkat lebih awal dengan kapal lain",
      "Meminta warga menitipkan berkas kepada petugas desa",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Pelayanan publik perlu menyesuaikan diri dengan kondisi nyata warga, terutama di daerah 3T. Skor 5: mengusulkan perubahan layanan berbasis data melalui jalur resmi. Skor 4: memberi jalan keluar, tetapi bergantung pada perantara. Skor 3: membantu, tetapi tidak resmi. Skor 2: membebani warga. Skor 1: kaku tanpa solusi.",
  },

  // ======================================================= Jejaring Kerja
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Unit Anda membutuhkan akses API data dari dinas lain untuk integrasi layanan perizinan. Dinas tersebut menolak karena khawatir terjadi kebocoran data. Langkah Anda adalah ...",
    options: [
      "Meminta atasan menegur kepala dinas tersebut",
      "Meminta salinan data dalam bentuk berkas spreadsheet sebagai jalan pintas",
      "Menunda integrasi sampai dinas tersebut berubah pikiran",
      "Mengajak dinas tersebut membahas kebutuhan, menyiapkan perjanjian berbagi pakai data dan standar keamanan bersama, serta melibatkan pengelola SPBE daerah",
      "Membangun basis data sendiri dengan mengumpulkan ulang data dari warga",
    ],
    scores: [2, 1, 3, 5, 4],
    pembahasan:
      "Kolaborasi antarinstansi dibangun dengan saling percaya dan mekanisme yang jelas. Skor 5: menjawab kekhawatiran mitra dengan perjanjian dan standar keamanan melalui tata kelola SPBE. Skor 4: mandiri, tetapi menduplikasi data dan membebani warga. Skor 3: pasif. Skor 2: memaksa melalui atasan. Skor 1: jalan pintas yang justru berisiko bocor.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Rapat koordinasi daring dengan para kepala desa di wilayah terpencil sering terputus karena sinyal lemah, sehingga banyak kepala desa tidak mengikuti informasi penting. Tindakan Anda adalah ...",
    options: [
      "Mencatat ketidakhadiran mereka dalam laporan rapat",
      "Menyiapkan ringkasan rapat dan materi dalam format ringan yang dapat diunduh atau dikirim melalui pesan, serta menyediakan sesi konfirmasi melalui telepon",
      "Mengganti rapat daring dengan rapat tatap muka di kabupaten setiap minggu",
      "Meminta kepala desa mencari lokasi bersinyal sebelum rapat",
      "Menyerahkan urusan komunikasi kepada camat masing-masing",
    ],
    scores: [1, 5, 3, 4, 2],
    pembahasan:
      "Jejaring kerja yang efektif menyesuaikan saluran komunikasi dengan kondisi mitra. Skor 5: memastikan informasi tetap sampai melalui format ringan dan konfirmasi. Skor 4: memberi solusi, tetapi membebani mitra. Skor 3: solusi mahal dan tidak efisien. Skor 2: melempar tanggung jawab. Skor 1: hanya mencatat masalah.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Sebuah komunitas relawan teknologi informasi menawarkan diri membantu pelatihan literasi digital bagi warga di wilayah kerja Anda, tanpa biaya. Sikap Anda adalah ...",
    options: [
      "Menolak karena kegiatan pemerintah harus dilaksanakan oleh pegawai sendiri",
      "Menerima tawaran dan langsung menyerahkan seluruh pelaksanaan kepada komunitas",
      "Menyambut tawaran, menyusun kesepakatan peran dan materi bersama, serta memastikan kegiatan sesuai ketentuan dan menjaga data peserta",
      "Menerima dengan syarat komunitas memakai seragam instansi",
      "Meminta komunitas mengajukan proposal dan menunggu anggaran tahun depan",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Kemitraan dengan masyarakat sipil memperluas jangkauan program bila dikelola dengan jelas. Skor 5: menerima dengan kesepakatan peran, kesesuaian aturan, dan pelindungan data. Skor 4: tertib, tetapi menunda manfaat. Skor 3: menerima tanpa pengendalian. Skor 2: syarat yang tidak relevan. Skor 1: menutup peluang kolaborasi.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Anda tergabung dalam tim lintas instansi untuk membangun portal layanan terpadu. Anggota dari instansi lain lebih senior dan cenderung mendominasi, sehingga kebutuhan instansi Anda sering tidak dibahas. Sikap Anda adalah ...",
    options: [
      "Diam saja karena menghormati senioritas",
      "Mengundurkan diri dari tim agar instansi mengirim pegawai yang lebih senior",
      "Menyiapkan data kebutuhan instansi secara ringkas, menyampaikannya dengan santun dalam forum, dan mengusulkan agenda pembahasan yang adil bagi semua instansi",
      "Mengeluhkan sikap anggota senior kepada atasan masing-masing",
      "Membangun fitur khusus instansi Anda di luar portal bersama",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Dalam tim lintas instansi, setiap anggota mewakili kebutuhan organisasinya secara asertif dan santun. Skor 5: berbasis data, santun, dan mengusulkan mekanisme yang adil. Skor 4: tetap bekerja, tetapi memecah keterpaduan. Skor 3: mengeluh tanpa solusi. Skor 2: pasif. Skor 1: menghindari tanggung jawab.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Rekan di instansi mitra mengirimkan berkas data warga penerima program bersama melalui aplikasi pesan pribadi agar \"lebih cepat\". Sikap Anda adalah ...",
    options: [
      "Mengucapkan terima kasih dan memakai data tersebut",
      "Memakai data tersebut, lalu menghapus pesan setelah selesai",
      "Meneruskan berkas ke grup tim agar semua dapat bekerja",
      "Menyampaikan dengan santun bahwa data warga perlu dikirim melalui kanal resmi yang aman, lalu membantu menyiapkan jalur berbagi data yang sesuai ketentuan",
      "Menolak menerima data dan tidak menindaklanjuti program",
    ],
    scores: [3, 4, 1, 5, 2],
    pembahasan:
      "Menjaga hubungan kerja tidak berarti mengabaikan keamanan data. Skor 5: mengingatkan dengan santun dan memberi solusi kanal resmi sehingga kerja sama tetap berjalan. Skor 4: membatasi risiko, tetapi tetap memakai kanal tidak aman. Skor 3: abai terhadap keamanan. Skor 2: menghambat program. Skor 1: memperluas penyebaran data.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Anda menjadi admin grup koordinasi lintas perangkat daerah. Grup itu mulai dipenuhi pesan di luar topik, termasuk informasi kesehatan yang belum jelas kebenarannya. Tindakan Anda adalah ...",
    options: [
      "Membiarkan saja karena semua anggota sudah dewasa",
      "Mengeluarkan anggota yang membagikan informasi keliru tanpa pemberitahuan",
      "Menutup grup dan membuat grup baru",
      "Menghapus pesan yang belum jelas kebenarannya",
      "Menetapkan dan menyampaikan aturan grup dengan santun, meluruskan informasi keliru dengan sumber resmi, serta mengarahkan obrolan di luar topik ke kanal lain",
    ],
    scores: [1, 2, 3, 4, 5],
    pembahasan:
      "Admin grup koordinasi bertanggung jawab menjaga kanal tetap efektif dan bebas disinformasi. Skor 5: aturan jelas, klarifikasi dengan sumber resmi, dan pengalihan obrolan. Skor 4: menghapus hoaks, tetapi tanpa edukasi. Skor 3: solusi sementara. Skor 2: tindakan sepihak yang merusak hubungan. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Sebuah perguruan tinggi menawarkan mahasiswa magang untuk membantu digitalisasi arsip kependudukan di unit Anda. Sebagian rekan khawatir mahasiswa akan mengakses data pribadi warga. Sikap Anda adalah ...",
    options: [
      "Menerima mahasiswa magang dan memberi akses penuh agar pekerjaan cepat selesai",
      "Menolak tawaran karena risiko kebocoran data terlalu besar",
      "Menerima dengan perjanjian kerja sama yang jelas, perjanjian kerahasiaan, pembatasan hak akses sesuai tugas, dan pendampingan pegawai",
      "Menerima, tetapi hanya untuk pekerjaan fotokopi dan administrasi umum",
      "Menunda keputusan sampai ada pedoman nasional tentang magang di instansi pemerintah",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Kerja sama dengan perguruan tinggi bermanfaat bila risiko dikelola. Skor 5: kerja sama formal, kerahasiaan, pembatasan akses, dan pendampingan. Skor 4: aman, tetapi manfaat kurang optimal. Skor 3: menunda tanpa alasan kuat. Skor 2: menutup peluang. Skor 1: membuka risiko kebocoran data.",
  },

  // ======================================================= Sosial Budaya
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Anda ditempatkan di desa terpencil untuk memperkenalkan layanan administrasi daring. Warga cenderung menganggap aplikasi sebagai \"urusan anak muda\" dan lebih mempercayai tetua adat. Langkah Anda adalah ...",
    options: [
      "Meminta kepala desa mewajibkan warga memakai aplikasi",
      "Fokus melatih anak muda saja karena orang tua sulit diajak berubah",
      "Bersilaturahmi dengan tetua adat, meminta dukungan dan masukan mereka, lalu menyosialisasikan aplikasi dalam forum adat dengan bahasa yang mudah dipahami",
      "Membagikan brosur panduan aplikasi ke setiap rumah",
      "Menunda program sampai warga siap",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Program pemerintah lebih mudah diterima bila menghargai struktur sosial setempat. Skor 5: melibatkan tetua adat dan memakai forum serta bahasa yang dekat dengan warga. Skor 4: informatif, tetapi kurang menyentuh budaya. Skor 3: hanya menjangkau sebagian warga. Skor 2: memaksa. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Jadwal perekaman KTP elektronik keliling di sebuah desa ternyata bertepatan dengan upacara adat tahunan yang diikuti hampir seluruh warga. Warga meminta jadwal diundur. Sikap Anda adalah ...",
    options: [
      "Tetap melaksanakan sesuai jadwal karena sudah ditetapkan",
      "Membatalkan kunjungan ke desa tersebut tahun ini",
      "Melaksanakan layanan di sela upacara adat tanpa koordinasi dengan pemangku adat",
      "Berkoordinasi dengan atasan dan perangkat desa untuk menjadwal ulang pada waktu yang disepakati, lalu mengumumkannya kepada warga",
      "Meminta warga datang ke kantor kecamatan setelah upacara selesai",
    ],
    scores: [2, 1, 3, 5, 4],
    pembahasan:
      "Menghormati budaya setempat dapat berjalan seiring dengan tercapainya target layanan. Skor 5: menjadwal ulang melalui koordinasi resmi dan informasi yang jelas. Skor 4: layanan tetap tersedia, tetapi membebani warga. Skor 3: berpotensi mengganggu upacara. Skor 2: kaku. Skor 1: warga kehilangan layanan.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Video sosialisasi buatan tim Anda dikritik komunitas adat karena menampilkan pakaian adat mereka secara keliru dan dipakai dalam adegan lelucon. Sikap Anda adalah ...",
    options: [
      "Menjelaskan bahwa video dibuat dengan niat baik sehingga tidak perlu dipersoalkan",
      "Menurunkan video, menyampaikan permintaan maaf, berdialog dengan perwakilan komunitas, dan melibatkan mereka dalam perbaikan konten",
      "Menghapus video diam-diam tanpa pernyataan apa pun",
      "Membalas kritik dengan menunjukkan jumlah penonton yang tinggi",
      "Menurunkan video dan menyerahkan perbaikan kepada vendor pembuat video",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Kepekaan budaya menuntut kesediaan mengakui kesalahan dan melibatkan komunitas yang terdampak. Skor 5: menurunkan video, meminta maaf, berdialog, dan memperbaiki bersama komunitas. Skor 4: korektif, tetapi tanpa melibatkan komunitas. Skor 3: menghindar. Skor 2: defensif. Skor 1: meremehkan kritik.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Dalam grup warga di lingkungan Anda, perdebatan tentang informasi kesehatan yang keliru berubah menjadi saling ejek antarpemeluk agama. Sikap Anda adalah ...",
    options: [
      "Keluar dari grup agar tidak terlibat",
      "Ikut membela kelompok yang seagama dengan Anda",
      "Meminta admin grup mengeluarkan semua yang berdebat",
      "Menenangkan suasana, mengajak kembali ke inti persoalan dengan merujuk informasi resmi, dan mengingatkan untuk saling menghormati",
      "Mengirim pesan pribadi kepada pihak yang memulai ejekan agar berhenti",
    ],
    scores: [2, 1, 3, 5, 4],
    pembahasan:
      "Warga yang bijak mencegah perbedaan pendapat berubah menjadi konflik SARA. Skor 5: meredakan ketegangan, meluruskan informasi, dan mengajak saling menghormati di forum yang sama. Skor 4: tepat sasaran, tetapi terbatas. Skor 3: tindakan drastis. Skor 2: menghindar. Skor 1: memperuncing konflik.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Seorang rekan kerja keberatan menggunakan aplikasi presensi berbasis pengenalan wajah karena alasan keyakinan pribadi. Rekan lain menertawakannya. Sikap Anda adalah ...",
    options: [
      "Ikut menertawakan karena aturan berlaku untuk semua",
      "Menyarankan rekan tersebut tetap memakai aplikasi agar tidak dianggap membangkang",
      "Mengabaikan karena itu urusan pribadi rekan tersebut",
      "Mengingatkan rekan lain untuk menghormati keyakinannya, lalu membantu rekan tersebut menanyakan alternatif presensi yang sah kepada bagian kepegawaian",
      "Melaporkan rekan tersebut kepada atasan karena tidak mematuhi aturan",
    ],
    scores: [1, 3, 2, 5, 4],
    pembahasan:
      "Menghormati keyakinan rekan dapat dilakukan tanpa mengabaikan aturan organisasi. Skor 5: menghentikan perundungan dan mencari alternatif sah melalui jalur resmi. Skor 4: tetap pada jalur aturan, tetapi kurang empati. Skor 3: memaksa tanpa empati. Skor 2: abai. Skor 1: ikut merendahkan.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Kelompok nelayan di wilayah kerja Anda menolak pendataan digital karena khawatir data mereka akan dipakai untuk menarik pajak. Tindakan Anda adalah ...",
    options: [
      "Melanjutkan pendataan tanpa persetujuan mereka",
      "Mencatat penolakan dan melaporkan bahwa pendataan gagal",
      "Menjelaskan tujuan pendataan, manfaat yang akan diterima nelayan, dan jaminan pelindungan datanya dalam pertemuan kelompok bersama tokoh nelayan",
      "Meminta aparat desa membujuk nelayan satu per satu",
      "Menjanjikan bantuan tambahan bagi nelayan yang bersedia didata",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Kepercayaan masyarakat dibangun melalui informasi yang jujur dan pendekatan yang menghargai kelompok. Skor 5: menjelaskan tujuan, manfaat, dan pelindungan data bersama tokoh nelayan. Skor 4: membantu, tetapi kurang transparan secara kolektif. Skor 3: memakai iming-iming yang belum tentu ada. Skor 2: menyerah. Skor 1: melanggar hak warga.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 1,
    prompt:
      "Anda menjadi panitia acara makan bersama di kantor. Rekan-rekan berasal dari berbagai agama dan daerah dengan pantangan makanan yang berbeda. Sikap Anda adalah ...",
    options: [
      "Memilih menu yang paling disukai mayoritas pegawai",
      "Menanyakan kebutuhan dan pantangan makanan rekan-rekan, lalu menyediakan pilihan menu yang dapat dinikmati semua orang dengan label yang jelas",
      "Meminta setiap pegawai membawa makanan sendiri",
      "Memesan satu menu yang dianggap paling netral tanpa bertanya",
      "Membatalkan acara agar tidak ada yang tersinggung",
    ],
    scores: [2, 5, 3, 4, 1],
    pembahasan:
      "Keberagaman dihargai dengan memastikan semua orang dapat ikut serta. Skor 5: menanyakan kebutuhan dan menyediakan pilihan berlabel. Skor 4: berniat inklusif, tetapi berdasarkan asumsi. Skor 3: menghilangkan makna kebersamaan. Skor 2: mengabaikan kelompok minoritas. Skor 1: menghindari keberagaman.",
  },

  // ======================================================= Adaptasi TIK
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Atasan meminta Anda mengirim berkas data seluruh pegawai ke alamat surel pribadinya karena kuota surel dinasnya penuh. Tindakan Anda adalah ...",
    options: [
      "Mengirimkan berkas karena permintaan datang dari atasan",
      "Mengirimkan berkas setelah mengompresnya agar ukurannya kecil",
      "Menyampaikan dengan santun bahwa data pegawai sebaiknya tidak dikirim ke surel pribadi, lalu menawarkan berbagi melalui penyimpanan dinas atau membantu menambah kuota surel dinas",
      "Menolak mengirimkan tanpa penjelasan",
      "Mengirimkan berkas dengan kata sandi melalui surel pribadi",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Data pegawai harus tetap berada dalam sistem yang dikelola instansi. Skor 5: mengingatkan dengan santun sambil memberi solusi yang aman. Skor 4: mengurangi risiko, tetapi data tetap keluar dari sistem dinas. Skor 3: aman, tetapi tidak komunikatif. Skor 2 dan 1: menyalurkan data ke kanal pribadi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 3,
    prompt:
      "Anda menemukan bahwa folder penyimpanan awan milik unit Anda yang berisi data pemohon layanan diatur dengan akses \"siapa pun yang memiliki tautan dapat melihat\", dan tautannya pernah dibagikan di grup publik. Tindakan Anda adalah ...",
    options: [
      "Segera mengubah pengaturan akses menjadi terbatas, melaporkan kepada pengelola TI dan atasan sebagai insiden, serta membantu menelusuri dampaknya",
      "Mengubah pengaturan akses tanpa melapor agar tidak membuat keributan",
      "Memberi tahu pembuat folder agar memperbaikinya kapan sempat",
      "Menghapus seluruh isi folder agar data tidak bisa diakses",
      "Menunggu rapat bulanan untuk membahas masalah tersebut",
    ],
    scores: [5, 3, 2, 4, 1],
    pembahasan:
      "Kebocoran data harus segera dihentikan dan ditangani sebagai insiden. Skor 5: menutup akses, melapor, dan menilai dampak. Skor 4: menghentikan akses, tetapi menghilangkan data dan jejak. Skor 3: menutup celah tanpa penanganan insiden. Skor 2: lambat. Skor 1: membiarkan risiko berlangsung.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 3,
    prompt:
      "Anda menerima pesan suara yang terdengar persis seperti suara atasan, meminta Anda segera mentransfer dana kegiatan ke rekening baru karena \"keadaan darurat\". Tindakan Anda adalah ...",
    options: [
      "Mentransfer dana karena suaranya jelas suara atasan",
      "Meminta rekan memastikan apakah suara itu benar suara atasan",
      "Tidak mentransfer, memverifikasi langsung kepada atasan melalui nomor atau kanal resmi yang sudah dikenal, dan melaporkan upaya penipuan kepada tim TI",
      "Mentransfer sebagian dana dulu sambil menunggu konfirmasi",
      "Mengabaikan pesan tanpa melaporkannya",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Teknologi kloning suara membuat penipuan mengatasnamakan atasan makin meyakinkan. Skor 5: verifikasi melalui kanal resmi dan melaporkan upaya penipuan. Skor 4: aman, tetapi organisasi tidak mendapat peringatan. Skor 3: verifikasi yang tidak memadai. Skor 2 dan 1: menyerahkan dana kepada penipu.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Instansi Anda mengganti aplikasi lama yang sudah dikuasai pegawai dengan aplikasi umum berbagi pakai SPBE. Beberapa rekan senior menolak dan tetap memakai aplikasi lama. Sikap Anda adalah ...",
    options: [
      "Ikut memakai aplikasi lama agar suasana kerja tetap nyaman",
      "Melaporkan rekan senior kepada atasan",
      "Mempelajari aplikasi baru dengan cepat, lalu menawarkan pendampingan dan panduan singkat kepada rekan yang kesulitan",
      "Memakai aplikasi baru tanpa memedulikan rekan lain",
      "Mengusulkan agar aplikasi lama tetap dipakai berdampingan",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Adaptasi teknologi bukan hanya kemampuan pribadi, tetapi juga membantu tim berubah. Skor 5: menguasai lalu mendampingi rekan. Skor 4: patuh, tetapi tidak membantu tim. Skor 3: kompromi yang menghambat keterpaduan. Skor 2: menekan tanpa solusi. Skor 1: menolak perubahan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Seorang rekan mengunggah foto suasana kerjanya ke media sosial. Pada layar monitor di foto itu terlihat jelas data pribadi beberapa warga. Tindakan Anda adalah ...",
    options: [
      "Membiarkan karena foto itu diunggah di akun pribadi rekan tersebut",
      "Memberi komentar di unggahan itu agar rekan sadar",
      "Segera menghubungi rekan secara pribadi agar menghapus foto tersebut, lalu bersama-sama melaporkannya kepada atasan atau pengelola data sebagai potensi insiden",
      "Melaporkan rekan kepada atasan tanpa memberitahunya",
      "Menyarankan rekan mengubah pengaturan unggahan menjadi khusus teman",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Kebocoran data dapat terjadi lewat kelalaian sederhana. Skor 5: segera menghentikan penyebaran secara santun dan menindaklanjuti sebagai potensi insiden. Skor 4: mengurangi paparan, tetapi data tetap tersebar. Skor 3: melapor tanpa menghentikan penyebaran. Skor 2: mempermalukan di ruang publik dan menambah perhatian pada unggahan. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Unit Anda berencana membangun aplikasi persuratan sendiri, padahal sudah tersedia aplikasi umum berbagi pakai yang dapat digunakan semua instansi. Anda diminta menyusun rencana pengembangannya. Sikap Anda adalah ...",
    options: [
      "Langsung menyusun rencana pembangunan aplikasi baru sesuai permintaan",
      "Menyusun rencana sambil memasukkan fitur-fitur tambahan agar berbeda dari aplikasi umum",
      "Menolak menyusun rencana karena bertentangan dengan kebijakan",
      "Menyampaikan kajian singkat kepada atasan tentang aplikasi umum yang tersedia, termasuk perbandingan biaya dan manfaat, serta mengusulkan pemanfaatannya sesuai kebijakan SPBE",
      "Menyerahkan keputusan kepada vendor yang akan membangun aplikasi",
    ],
    scores: [3, 2, 1, 5, 4],
    pembahasan:
      "Kebijakan SPBE mendorong penggunaan aplikasi umum berbagi pakai untuk menghindari duplikasi dan pemborosan. Skor 5: memberi masukan berbasis kajian kepada atasan. Skor 4: tidak menolak, tetapi menyerahkan kepentingan instansi kepada vendor. Skor 3: patuh tanpa mempertimbangkan kebijakan. Skor 2: memperbesar duplikasi. Skor 1: menolak tanpa solusi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Literasi Digital",
    difficulty: 2,
    prompt:
      "Di grup keluarga beredar pesan bahwa \"NIK yang belum dicek ulang akan diblokir minggu depan\", lengkap dengan tautan untuk mengecek data. Banyak kerabat mulai memasukkan NIK mereka ke tautan itu. Tindakan Anda adalah ...",
    options: [
      "Ikut mengecek NIK di tautan itu agar aman",
      "Diam saja karena belum tentu pesan itu hoaks",
      "Mengecek kebenaran pesan di kanal resmi instansi terkait, lalu memberi tahu keluarga bahwa pesan itu tidak benar dan meminta yang sudah mengisi segera mewaspadai penyalahgunaan data",
      "Menghapus diri dari grup keluarga",
      "Meneruskan pesan ke grup lain dan meminta orang memastikan kebenarannya",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Literasi digital mencakup kemampuan mengenali modus pencurian data dan melindungi orang terdekat. Skor 5: verifikasi ke sumber resmi, klarifikasi, dan mitigasi. Skor 4: berniat verifikasi, tetapi ikut menyebarkan. Skor 3: pasif. Skor 2: menghindar. Skor 1: ikut menjadi korban.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 1,
    prompt:
      "Laptop dinas Anda terus menampilkan pemberitahuan pembaruan keamanan sistem operasi, tetapi Anda sedang dikejar tenggat laporan. Sikap Anda adalah ...",
    options: [
      "Mematikan pemberitahuan pembaruan secara permanen",
      "Menjadwalkan pembaruan pada waktu terdekat yang tidak mengganggu pekerjaan, misalnya saat istirahat atau seusai jam kerja, dan memastikan pembaruan benar-benar terpasang",
      "Menunda pembaruan sampai laptop bermasalah",
      "Menunggu tim TI memperbarui laptop Anda",
      "Langsung memperbarui saat itu juga meskipun laporan belum disimpan",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Pembaruan keamanan menutup celah yang dimanfaatkan penyerang, sehingga tidak boleh ditunda tanpa batas. Skor 5: menjadwalkan pada waktu terdekat dan memastikan terpasang. Skor 4: tanggap, tetapi berisiko kehilangan pekerjaan. Skor 3: bergantung pada pihak lain. Skor 2: membiarkan celah terbuka. Skor 1: menonaktifkan perlindungan.",
  },

  // ======================================================= Profesionalisme
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda sedang bertugas di pulau terpencil dan jadwal kapal pulang mundur tiga hari karena cuaca. Akibatnya, laporan kegiatan terancam melewati tenggat. Tindakan Anda adalah ...",
    options: [
      "Menunggu sampai kembali ke kantor untuk menyusun laporan",
      "Meminta rekan di kantor menyusun laporan berdasarkan perkiraan",
      "Memberi tahu atasan tentang kendala, menyusun laporan dengan data yang sudah ada, dan mengirimkannya begitu mendapat sinyal",
      "Mengirim laporan seadanya tanpa memberi tahu kendala",
      "Meminta tenggat diundur tanpa menyiapkan apa pun",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Profesionalisme berarti tetap bertanggung jawab atas hasil kerja dalam keterbatasan. Skor 5: komunikatif, proaktif, dan tetap menyelesaikan laporan. Skor 4: tepat waktu, tetapi kualitas dan komunikasi kurang. Skor 3: meminta kelonggaran tanpa upaya. Skor 2: pasif. Skor 1: laporan tidak berdasar fakta.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda diundang menjadi narasumber webinar oleh sebuah perusahaan aplikasi yang sedang mengikuti tender di instansi Anda. Perusahaan itu menawarkan honor yang besar. Sikap Anda adalah ...",
    options: [
      "Menerima undangan dan honor karena webinar tidak berkaitan langsung dengan tender",
      "Menerima undangan, tetapi meminta honor dibayarkan setelah tender selesai",
      "Menolak undangan dengan santun selama proses tender berlangsung untuk menghindari konflik kepentingan, dan melaporkan tawaran tersebut kepada atasan",
      "Menerima undangan tanpa honor dan tanpa memberi tahu atasan",
      "Menerima undangan dan menyerahkan honornya kepada kantor",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Profesionalisme ASN menuntut menghindari situasi konflik kepentingan. Skor 5: menolak selama tender berlangsung dan melapor secara transparan. Skor 4: mengurangi kesan imbalan, tetapi relasi dengan peserta tender tetap terbentuk. Skor 3: tanpa honor, tetapi tidak transparan. Skor 2 dan 1: menerima imbalan dari pihak berkepentingan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Unit Anda diberi target tingkat pemanfaatan layanan daring 90% dalam tiga bulan. Berdasarkan data, target tersebut tidak realistis karena sebagian wilayah belum terjangkau internet. Sikap Anda adalah ...",
    options: [
      "Menerima target dan berharap ada keajaiban",
      "Menyampaikan analisis data kepada atasan secara santun, mengusulkan target bertahap yang realistis, serta menyiapkan langkah percepatan di wilayah yang siap",
      "Menolak target dan tidak menjalankannya",
      "Menghitung hanya wilayah yang terjangkau internet agar capaian tampak tinggi",
      "Menjalankan program sesuai kemampuan tanpa membahas target",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Pegawai profesional menyampaikan masukan berbasis data dan tetap berorientasi pada hasil. Skor 5: analisis, usulan target realistis, dan percepatan. Skor 4: tetap bekerja, tetapi tanpa komunikasi. Skor 3: menolak tanpa solusi. Skor 2: pasif. Skor 1: memanipulasi capaian.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Pukul 21.00 atasan mengirim pesan meminta revisi bahan paparan untuk rapat pukul 08.00 besok pagi. Anda sedang bersama keluarga. Sikap Anda adalah ...",
    options: [
      "Mengabaikan pesan karena di luar jam kerja",
      "Membalas bahwa revisi akan dikerjakan besok pagi di kantor tanpa memastikan waktunya cukup",
      "Menanyakan bagian prioritas yang harus direvisi, menyepakati waktu penyelesaian yang memungkinkan, lalu mengerjakannya sesuai kesepakatan",
      "Langsung mengerjakan seluruh revisi malam itu tanpa bertanya",
      "Meminta rekan lain mengerjakan revisi tersebut",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Profesionalisme mencakup tanggung jawab sekaligus komunikasi yang sehat tentang prioritas dan waktu. Skor 5: memperjelas prioritas dan menyepakati waktu sehingga hasil tepat. Skor 4: bertanggung jawab, tetapi tanpa klarifikasi. Skor 3: melempar tugas. Skor 2: berisiko tidak tepat waktu. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda melihat seorang rekan sering mengurus toko daringnya selama jam kerja sehingga pekerjaannya kerap terlambat dan dibebankan kepada Anda. Sikap Anda adalah ...",
    options: [
      "Mengerjakan bagian rekan tanpa berkata apa-apa",
      "Menegur rekan dengan keras di depan rekan lain",
      "Mengingatkan rekan secara pribadi dan santun, lalu menyampaikan kepada atasan bila keadaan tidak berubah dan berdampak pada target tim",
      "Ikut mengurus urusan pribadi di jam kerja karena rekan juga melakukannya",
      "Menolak membantu pekerjaan rekan tersebut",
    ],
    scores: [3, 2, 5, 1, 4],
    pembahasan:
      "Profesionalisme mendorong penyelesaian masalah kinerja secara konstruktif. Skor 5: menegur secara pribadi dan melapor bila perlu. Skor 4: membatasi beban, tetapi tidak menyelesaikan masalah. Skor 3: memaklumi pelanggaran. Skor 2: mempermalukan. Skor 1: ikut melanggar.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda menemukan kesalahan input data di aplikasi milik unit lain yang menyebabkan beberapa warga tidak menerima bantuan. Anda memiliki akses teknis untuk memperbaikinya, tetapi bukan kewenangan Anda. Tindakan Anda adalah ...",
    options: [
      "Langsung memperbaiki data tersebut karena tujuannya menolong warga",
      "Membiarkan karena bukan urusan unit Anda",
      "Segera menginformasikan temuan disertai bukti kepada unit pemilik data dan atasan, lalu membantu bila diminta sesuai kewenangan",
      "Memberi tahu warga agar mengadu ke unit tersebut",
      "Memperbaiki data, lalu memberi tahu unit tersebut setelahnya",
    ],
    scores: [3, 1, 5, 4, 2],
    pembahasan:
      "Profesionalisme berarti peduli pada hasil layanan sekaligus menghormati batas kewenangan. Skor 5: melapor dengan bukti kepada pemilik data dan atasan. Skor 4: membantu warga, tetapi tanpa koordinasi internal. Skor 3: niat baik, tetapi melampaui kewenangan. Skor 2: melampaui kewenangan sekaligus menutup jejak persetujuan. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Hasil kerja Anda ditinjau oleh pegawai yang lebih muda dan baru bergabung. Ia memberi banyak catatan perbaikan. Sikap Anda adalah ...",
    options: [
      "Mempertanyakan pengalaman peninjau di depan tim",
      "Menerima semua catatan tanpa membaca agar cepat selesai",
      "Mempelajari catatan dengan terbuka, mendiskusikan bagian yang kurang jelas, lalu memperbaiki hasil kerja",
      "Meminta atasan mengganti peninjau dengan pegawai yang lebih senior",
      "Mengabaikan catatan yang menurut Anda tidak penting",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Profesionalisme menilai masukan dari substansinya, bukan dari usia atau senioritas pemberinya. Skor 5: terbuka, berdiskusi, dan memperbaiki. Skor 4: memperbaiki sebagian dengan pertimbangan sendiri. Skor 3: patuh tanpa memahami. Skor 2: menghindari masukan. Skor 1: merendahkan rekan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda dipromosikan ke unit pengelola data yang membutuhkan kemampuan analisis data, sementara kemampuan Anda di bidang itu masih terbatas. Sikap Anda adalah ...",
    options: [
      "Menolak promosi karena merasa tidak mampu",
      "Menerima promosi dan mengandalkan rekan untuk pekerjaan analisis",
      "Menerima promosi, menyusun rencana belajar, mengikuti pelatihan yang tersedia, dan meminta bimbingan rekan yang berpengalaman",
      "Menerima promosi dan menunggu pelatihan dari kantor",
      "Menerima promosi, lalu meminta dipindahkan bila kesulitan",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Pegawai profesional terus mengembangkan kompetensi sesuai tuntutan jabatan. Skor 5: menerima tantangan dengan rencana belajar dan mencari bimbingan. Skor 4: mau belajar, tetapi pasif. Skor 3: bergantung pada orang lain. Skor 2: menghindari tantangan. Skor 1: tidak berkomitmen.",
  },

  // ======================================================= Anti Radikalisme
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Sebuah akun anonim di media sosial menawarkan \"beasiswa studi ke luar negeri\" kepada pemuda di daerah Anda, dengan syarat mengikuti pelatihan fisik dan bela diri di lokasi yang dirahasiakan serta memutus komunikasi dengan keluarga. Tindakan Anda adalah ...",
    options: [
      "Mengabaikan karena belum tentu berbahaya",
      "Mengomentari unggahan untuk memperingatkan pemuda",
      "Mengamankan bukti, melaporkan akun kepada platform dan aparat berwenang, serta mengingatkan keluarga dan tokoh pemuda setempat agar waspada",
      "Menghubungi akun tersebut untuk menanyakan detail program",
      "Memberi tahu keluarga Anda saja agar tidak tertipu",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Ciri tawaran seperti ini (lokasi rahasia, pelatihan fisik, pemutusan hubungan dengan keluarga) patut dicurigai sebagai modus perekrutan kelompok radikal atau perdagangan orang. Skor 5: mengamankan bukti, melapor, dan menggerakkan kewaspadaan masyarakat. Skor 4: melindungi lingkup terdekat saja. Skor 3: peringatan terbatas. Skor 2: berisiko terlibat. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Keponakan Anda yang masih remaja bercerita bahwa ia sering diajak \"teman\" yang dikenalnya lewat fitur obrolan gim daring untuk bergabung ke grup tertutup yang membahas jihad bersenjata. Sikap Anda adalah ...",
    options: [
      "Melarang keponakan bermain gim daring sama sekali",
      "Menganggap itu hanya obrolan anak-anak",
      "Mendengarkan dengan tenang, membantu keponakan memahami bahayanya, memberi tahu orang tuanya, dan melaporkan akun tersebut kepada platform dan pihak berwenang",
      "Memarahi keponakan karena bergaul dengan orang yang salah",
      "Meminta keponakan memblokir akun tersebut",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Perekrutan kelompok radikal kini juga memanfaatkan platform gim. Pendekatan yang tenang membuat remaja tetap terbuka. Skor 5: mendengarkan, mengedukasi, melibatkan orang tua, dan melapor. Skor 4: memutus kontak, tetapi tanpa pelaporan. Skor 3: pembatasan yang tidak menyentuh akar masalah. Skor 2: membuat remaja menutup diri. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Dalam rapat tim media sosial instansi, seorang rekan mengusulkan agar kanal resmi instansi tidak lagi mengunggah ucapan hari besar agama lain karena \"bertentangan dengan keyakinan sebagian pegawai\". Sikap Anda adalah ...",
    options: [
      "Mendukung usulan agar tidak ada pegawai yang tersinggung",
      "Diam saja dan mengikuti keputusan mayoritas",
      "Menyampaikan bahwa kanal resmi instansi melayani seluruh warga tanpa membedakan agama, sehingga ucapan hari besar semua agama tetap diunggah secara setara",
      "Mengusulkan agar ucapan hari besar hanya diunggah untuk agama mayoritas",
      "Mengusulkan agar semua ucapan hari besar dihapus supaya adil",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Instansi pemerintah wajib bersikap netral dan inklusif terhadap seluruh pemeluk agama. Skor 5: mempertahankan pelayanan setara bagi semua warga. Skor 4: setara, tetapi menghilangkan bentuk penghormatan. Skor 3: diskriminatif. Skor 2: pasif. Skor 1: mendukung sikap eksklusif.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Beredar video konflik bersenjata di luar negeri yang disunting secara manipulatif, disertai ajakan berdonasi ke rekening pribadi dan seruan membenci kelompok agama tertentu di Indonesia. Banyak rekan kantor mulai membagikannya. Sikap Anda adalah ...",
    options: [
      "Ikut berdonasi karena tujuannya kemanusiaan",
      "Membagikan video dengan keterangan \"belum tentu benar\"",
      "Mengingatkan rekan untuk tidak membagikan dan berdonasi, menjelaskan indikasi manipulasi dan penggalangan dana ilegal, serta melaporkan konten tersebut",
      "Mengajak rekan berdonasi melalui lembaga resmi saja tanpa membahas video tersebut",
      "Diam karena isu luar negeri tidak berkaitan dengan pekerjaan",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Penggalangan dana tidak resmi yang disertai ujaran kebencian dapat menjadi saluran pendanaan dan propaganda kelompok radikal. Skor 5: mencegah penyebaran, mengedukasi, dan melapor. Skor 4: mengalihkan kebaikan ke jalur aman, tetapi konten berbahaya tetap beredar. Skor 3: pasif. Skor 2: ikut menyebarkan. Skor 1: berpotensi mendanai kelompok berbahaya.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Panitia diskusi kebangsaan di kampus berencana mengundang mantan narapidana terorisme yang telah menyelesaikan program deradikalisasi untuk berbagi pengalaman. Sebagian alumni menolak keras. Sikap Anda sebagai alumni yang dimintai pendapat adalah ...",
    options: [
      "Ikut menolak karena mantan narapidana terorisme tidak layak berbicara di kampus",
      "Mendukung tanpa syarat karena kebebasan akademik",
      "Mendukung dengan catatan: berkoordinasi dengan lembaga yang menangani penanggulangan terorisme, menyiapkan moderator yang kompeten, dan memastikan materi berfokus pada bahaya radikalisme dan proses kembali ke NKRI",
      "Menyarankan acara dibatalkan agar tidak menimbulkan polemik",
      "Menyerahkan keputusan sepenuhnya kepada pihak rektorat",
    ],
    scores: [2, 3, 5, 1, 4],
    pembahasan:
      "Kesaksian mantan pelaku yang sudah kembali ke NKRI dapat menjadi narasi tandingan yang kuat bila dikelola dengan tepat. Skor 5: mendukung dengan pengamanan materi dan koordinasi lembaga berwenang. Skor 4: menyerahkan pada mekanisme resmi. Skor 3: mendukung tanpa pengendalian. Skor 2: menolak upaya reintegrasi. Skor 1: menghindari persoalan.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Di grup warga beredar ajakan melakukan \"razia\" terhadap warung makan yang buka siang hari selama bulan puasa, disertai ancaman merusak warung yang menolak tutup. Sikap Anda adalah ...",
    options: [
      "Ikut mendukung karena menghormati bulan puasa",
      "Diam agar tidak bermasalah dengan warga lain",
      "Menyampaikan bahwa tindakan main hakim sendiri melanggar hukum, mengajak menghormati sesama dengan cara damai, dan melaporkan ancaman kekerasan kepada pengurus lingkungan dan kepolisian",
      "Menyarankan pemilik warung menutup usahanya agar aman",
      "Keluar dari grup warga",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Penghormatan antarumat beragama tidak boleh diwujudkan dengan intimidasi atau kekerasan. Skor 5: menolak main hakim sendiri, mengajak cara damai, dan melapor. Skor 4: melindungi pemilik warung, tetapi membiarkan intimidasi. Skor 3: menghindar. Skor 2: pasif. Skor 1: mendukung tindakan intoleran.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda mengetahui seorang rekan kerja menyimpan dan membagikan berkas panduan merakit bahan peledak di grup kecil, dengan alasan \"sekadar menambah pengetahuan\". Tindakan Anda adalah ...",
    options: [
      "Membiarkan karena rekan itu hanya menyimpan, belum berbuat apa-apa",
      "Menegur rekan agar menghapus berkas, lalu menganggap masalah selesai",
      "Melaporkan temuan beserta bukti kepada atasan dan aparat berwenang tanpa ikut menyebarkan berkas tersebut",
      "Mengunduh berkas untuk memastikan isinya sebelum melapor",
      "Membahas temuan itu dengan rekan-rekan lain agar mereka berhati-hati",
    ],
    scores: [1, 4, 5, 2, 3],
    pembahasan:
      "Penyebaran panduan pembuatan bahan peledak dapat menjadi bagian dari persiapan tindak pidana terorisme. Skor 5: melapor kepada pihak berwenang dengan bukti tanpa menyebarkan. Skor 4: bertindak, tetapi tidak memastikan penanganan. Skor 3: memicu desas-desus. Skor 2: ikut menyimpan konten berbahaya. Skor 1: abai.",
  },
]

export const TKP_QUESTIONS: SeedTKP[] = balanceBestPosition(RAW_TKP)
