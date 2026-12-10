import type { SeedTKP } from "./types"

/**
 * 45 soal HOTS Tes Karakteristik Pribadi (TKP) — kisi-kisi SKD CPNS 2026:
 * Pelayanan Publik 8 · Jejaring Kerja 7 · Sosial Budaya 7 · Profesionalisme 8
 * · Anti Radikalisme 7 · Adaptasi terhadap Perkembangan TIK 8.
 * Bobot A–E bernilai 1–5, tiap nilai tepat satu kali; kosong = 0.
 */
const RAW_TKP: SeedTKP[] = [
  // ======================================================= Pelayanan Publik
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Anda petugas loket pelayanan administrasi kependudukan. Lima belas menit sebelum jam layanan berakhir, seorang lansia datang dari desa yang jauh untuk mengurus KTP-el, sementara antrean masih panjang. Sikap Anda adalah ...",
    options: [
      "Meminta lansia tersebut datang kembali besok karena waktu layanan hampir habis",
      "Memprioritaskan lansia sesuai ketentuan layanan bagi kelompok rentan dan memastikan berkasnya diproses hari itu",
      "Menerima berkasnya dan berjanji memprosesnya bila sempat",
      "Mempersilakannya mengambil nomor antrean seperti warga lain",
      "Menyarankan lansia meminta bantuan calo agar lebih cepat",
    ],
    scores: [2, 5, 4, 3, 1],
    pembahasan:
      "Pelayanan publik wajib memberi perlakuan khusus kepada kelompok rentan seperti lansia (UU 25/2009). Skor 5: memprioritaskan sesuai ketentuan dan menuntaskan layanan. Skor 4: menerima berkas tetapi tanpa kepastian. Skor 3: prosedural tanpa mempertimbangkan kerentanan. Skor 2: menolak secara halus. Skor 1: mengarahkan ke calo (melanggar integritas).",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang warga marah-marah di kantor Anda karena izinnya belum terbit melebihi standar waktu layanan. Setelah dicek, keterlambatan terjadi karena kelalaian unit lain. Tindakan Anda adalah ...",
    options: [
      "Menjelaskan bahwa keterlambatan bukan kesalahan unit Anda",
      "Meminta warga mengajukan pengaduan secara tertulis terlebih dahulu",
      "Meminta maaf atas nama instansi, menghubungi unit terkait untuk menuntaskan berkas, dan memberi kepastian waktu kepada warga",
      "Mendengarkan keluhan warga lalu mencatatnya untuk dilaporkan ke atasan",
      "Meminta petugas keamanan menenangkan warga tersebut",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Pegawai mewakili instansi secara utuh. Skor 5: bertanggung jawab atas nama instansi dan menyelesaikan masalah dengan kepastian waktu. Skor 4: empatik tetapi belum solutif. Skor 3: prosedural. Skor 2: melempar tanggung jawab. Skor 1: menghindari warga dengan pendekatan keamanan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Hasil survei kepuasan masyarakat menunjukkan banyak warga kesulitan memahami alur layanan di kantor Anda. Anda bukan pejabat yang berwenang mengubah prosedur. Langkah Anda adalah ...",
    options: [
      "Membiarkannya karena perubahan prosedur bukan kewenangan Anda",
      "Menunggu instruksi atasan sebelum melakukan apa pun",
      "Menjelaskan alur secara lisan kepada setiap warga yang bertanya",
      "Menyusun usulan infografis alur layanan yang ringkas dan mengajukannya kepada atasan untuk segera diterapkan",
      "Mengeluhkan rumitnya prosedur kepada rekan kerja",
    ],
    scores: [1, 2, 4, 5, 3],
    pembahasan:
      "Skor 5: inisiatif perbaikan yang tetap menghormati kewenangan atasan. Skor 4: membantu langsung tetapi tidak menyelesaikan akar masalah. Skor 3: mengeluh sambil bekerja, belum menyelesaikan masalah. Skor 2: pasif menunggu. Skor 1: mengabaikan masukan masyarakat.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang pemohon menawarkan uang \"terima kasih\" agar berkasnya didahulukan. Pemohon lain di belakangnya sudah menunggu lebih lama. Sikap Anda adalah ...",
    options: [
      "Menolak dengan sopan, menjelaskan bahwa layanan tidak dipungut biaya tambahan, dan tetap melayani sesuai urutan",
      "Menerima uang tersebut tetapi tetap melayani sesuai urutan",
      "Menolak uang dan meminta pemohon menunggu tanpa penjelasan",
      "Menolak uang lalu melaporkan pemohon kepada petugas keamanan",
      "Menerima uang dan mendahulukan berkasnya",
    ],
    scores: [5, 2, 3, 4, 1],
    pembahasan:
      "Skor 5: menolak gratifikasi dengan edukasi yang santun dan tetap adil. Skor 4: tegas tetapi berlebihan. Skor 3: menolak tanpa edukasi. Skor 2: menerima pemberian (gratifikasi) walaupun adil dalam urutan. Skor 1: menerima suap dan bertindak diskriminatif.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Sistem antrean elektronik kantor Anda tiba-tiba mati pada jam sibuk dan teknisi baru datang satu jam lagi. Tindakan Anda adalah ...",
    options: [
      "Menghentikan layanan sampai sistem kembali normal",
      "Melayani warga yang paling dekat dengan loket terlebih dahulu",
      "Meminta warga pulang dan kembali esok hari",
      "Segera menerapkan antrean manual bernomor yang tertib sambil menginformasikan situasi kepada warga",
      "Menunggu arahan atasan sebelum mengambil langkah",
    ],
    scores: [2, 3, 1, 5, 4],
    pembahasan:
      "Skor 5: menjaga keberlangsungan layanan dengan solusi cepat dan komunikasi terbuka. Skor 4: tertib tetapi menunda. Skor 3: tetap melayani tetapi berpotensi tidak adil. Skor 2: menghentikan layanan. Skor 1: memulangkan warga.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Seorang penyandang disabilitas netra ingin mengisi formulir pengaduan yang hanya tersedia dalam bentuk cetak. Tidak ada pendamping yang menyertainya. Tindakan Anda adalah ...",
    options: [
      "Memintanya datang lagi bersama pendamping",
      "Membacakan dan membantu mengisi formulir sesuai keterangannya, lalu mengusulkan formulir yang ramah disabilitas kepada atasan",
      "Membantu mengisi formulir sesuai keterangannya",
      "Mengarahkannya untuk mengirim pengaduan melalui telepon",
      "Meminta warga lain di ruang tunggu untuk membantunya",
    ],
    scores: [1, 5, 4, 3, 2],
    pembahasan:
      "Skor 5: membantu langsung sekaligus mendorong perbaikan aksesibilitas layanan. Skor 4: membantu tetapi tidak berkelanjutan. Skor 3: memberi alternatif kanal. Skor 2: melimpahkan kepada orang lain sehingga berisiko pada kerahasiaan pengaduan. Skor 1: menolak melayani.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Anda mendapati informasi persyaratan layanan di situs web instansi berbeda dengan yang diterapkan di loket, sehingga banyak warga harus bolak-balik. Tindakan Anda adalah ...",
    options: [
      "Menjelaskan perbedaan itu kepada warga yang datang",
      "Membiarkannya karena situs web dikelola unit lain",
      "Melaporkan ketidaksesuaian kepada pengelola situs disertai bukti dan mengusulkan pembaruan segera",
      "Memasang pengumuman di loket bahwa informasi di situs web tidak berlaku",
      "Menyalahkan pengelola situs di media sosial",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Skor 5: menyelesaikan akar masalah melalui koordinasi dengan bukti. Skor 4: solusi sementara yang membantu warga. Skor 3: membantu per individu. Skor 2: mengabaikan. Skor 1: merusak citra instansi.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Kerabat Anda meminta agar permohonan izinnya diproses lebih cepat daripada pemohon lain karena ia \"orang dalam\". Sikap Anda adalah ...",
    options: [
      "Memproses lebih cepat karena tidak merugikan keuangan negara",
      "Menolak, lalu menjelaskan alur dan standar waktu layanan yang sama bagi semua pemohon",
      "Menyarankan kerabat menggunakan jalur layanan daring yang berlaku umum",
      "Meminta rekan lain memprosesnya agar tidak terlihat memihak",
      "Menghindari kerabat tersebut agar tidak terjadi konflik",
    ],
    scores: [1, 5, 4, 2, 3],
    pembahasan:
      "Skor 5: menegakkan prinsip kesamaan hak dengan penjelasan yang jelas. Skor 4: mengarahkan ke kanal resmi. Skor 3: menghindar tanpa menyelesaikan. Skor 2: tetap ada upaya memihak melalui orang lain. Skor 1: nepotisme terang-terangan.",
  },
  // ======================================================= Jejaring Kerja
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Program Anda membutuhkan data dari dinas lain, tetapi permintaan resmi Anda belum ditanggapi selama dua minggu. Tindakan Anda adalah ...",
    options: [
      "Menunggu sampai dinas tersebut membalas surat",
      "Melaporkan dinas tersebut kepada pimpinan daerah",
      "Menggunakan data lama yang tersedia",
      "Menghubungi langsung pejabat teknis terkait untuk menjelaskan urgensi sambil menindaklanjuti surat resmi",
      "Meminta bantuan atasan untuk berkoordinasi dengan pimpinan dinas tersebut",
    ],
    scores: [2, 1, 3, 5, 4],
    pembahasan:
      "Skor 5: proaktif membangun komunikasi langsung tanpa meninggalkan jalur resmi. Skor 4: tepat tetapi kurang mandiri. Skor 3: pekerjaan berjalan, tetapi kualitas data berisiko. Skor 2: pasif. Skor 1: memperkeruh hubungan antarinstansi.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Dalam rapat tim lintas bidang, usulan Anda ditolak dan tim memilih usulan rekan dari bidang lain. Sikap Anda adalah ...",
    options: [
      "Mendukung keputusan tim dan menawarkan masukan dari usulan Anda yang dapat memperkuat usulan terpilih",
      "Menerima keputusan dan mengerjakan bagian yang ditugaskan",
      "Meminta rapat diulang karena usulan Anda lebih baik",
      "Mengikuti keputusan tetapi tidak terlibat aktif",
      "Menyampaikan kekecewaan kepada atasan",
    ],
    scores: [5, 4, 2, 3, 1],
    pembahasan:
      "Skor 5: menghormati keputusan bersama sekaligus berkontribusi konstruktif. Skor 4: kooperatif. Skor 3: pasif. Skor 2: memaksakan kehendak. Skor 1: membawa konflik ke luar forum.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Anda baru dimutasi ke kantor di daerah lain dan belum mengenal pemangku kepentingan setempat, padahal tugas Anda menuntut kerja sama dengan tokoh masyarakat. Langkah awal Anda adalah ...",
    options: [
      "Menunggu diperkenalkan oleh atasan",
      "Berkenalan dengan rekan kantor terlebih dahulu",
      "Bekerja sendiri sambil memahami situasi",
      "Memetakan pemangku kepentingan, lalu bersilaturahmi dan memperkenalkan program kepada tokoh masyarakat",
      "Mempelajari dokumen program sebelumnya secara mendalam",
    ],
    scores: [2, 3, 1, 5, 4],
    pembahasan:
      "Skor 5: proaktif membangun jejaring dengan langkah terencana. Skor 4: persiapan yang baik tetapi belum membangun hubungan. Skor 3: jejaring terbatas internal. Skor 2: pasif. Skor 1: menutup diri dari kerja sama.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Rekan satu tim jarang menyelesaikan bagiannya tepat waktu sehingga target tim terancam. Tindakan Anda adalah ...",
    options: [
      "Mengambil alih seluruh pekerjaannya tanpa bicara",
      "Melaporkannya kepada atasan",
      "Mengajaknya berbicara empat mata untuk memahami kendalanya dan menyepakati solusi bersama",
      "Membiarkannya karena itu tanggung jawab pribadinya",
      "Menyindirnya di grup percakapan tim",
    ],
    scores: [3, 4, 5, 2, 1],
    pembahasan:
      "Skor 5: komunikasi asertif dan solutif. Skor 4: menempuh jalur formal tanpa dialog terlebih dahulu. Skor 3: menyelamatkan target tetapi tidak menyelesaikan masalah. Skor 2: membiarkan. Skor 1: merusak hubungan kerja.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Instansi Anda dan sebuah perguruan tinggi berencana bekerja sama dalam penelitian kebijakan. Pihak kampus meminta akses data mentah yang memuat data pribadi warga. Sikap Anda adalah ...",
    options: [
      "Memberikan seluruh data karena untuk kepentingan penelitian",
      "Menolak kerja sama karena berisiko",
      "Menyusun perjanjian kerja sama yang mengatur pemberian data teranonimkan sesuai ketentuan pelindungan data pribadi",
      "Memberikan data setelah kampus berjanji menjaga kerahasiaannya",
      "Meminta kampus mengumpulkan data sendiri",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Skor 5: kolaborasi tetap berjalan dengan tata kelola data yang sah (UU 27/2022 tentang Pelindungan Data Pribadi). Skor 4: aman tetapi kurang kolaboratif. Skor 3: berisiko karena hanya berdasar janji. Skor 2: menutup peluang kerja sama. Skor 1: melanggar pelindungan data pribadi.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Anda diminta menjadi narahubung kegiatan bersama beberapa kementerian. Terjadi perbedaan jadwal yang membuat persiapan tertunda. Tindakan Anda adalah ...",
    options: [
      "Menetapkan jadwal sendiri lalu menginformasikannya",
      "Menunggu setiap pihak menyesuaikan diri",
      "Meminta atasan memutuskan jadwal",
      "Mengikuti jadwal instansi yang paling senior",
      "Mengusulkan beberapa alternatif jadwal dan memfasilitasi kesepakatan bersama secepatnya",
    ],
    scores: [3, 1, 2, 4, 5],
    pembahasan:
      "Skor 5: fasilitator aktif yang mencari kesepakatan. Skor 4: cepat dan masuk akal, tetapi kurang partisipatif. Skor 3: tegas tetapi sepihak. Skor 2: bergantung pada atasan. Skor 1: pasif sehingga persiapan makin tertunda.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Seorang pegawai baru di unit Anda tampak kesulitan memahami aplikasi kerja yang dipakai tim. Sikap Anda adalah ...",
    options: [
      "Menawarkan bantuan, menjelaskan cara penggunaan aplikasi, dan membagikan panduan yang Anda miliki",
      "Membiarkannya belajar sendiri agar mandiri",
      "Menyarankannya bertanya kepada atasan",
      "Membantu bila ia meminta tolong",
      "Mengerjakan tugasnya agar pekerjaan cepat selesai",
    ],
    scores: [5, 1, 3, 4, 2],
    pembahasan:
      "Skor 5: proaktif berbagi pengetahuan (budaya kolaboratif). Skor 4: membantu tetapi reaktif. Skor 3: mengarahkan ke pihak lain. Skor 2: menghambat proses belajar pegawai baru. Skor 1: tidak peduli.",
  },
  // ======================================================= Sosial Budaya
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Anda ditugaskan di daerah yang memiliki adat sangat berbeda dengan daerah asal Anda. Warga setempat mengundang Anda ke upacara adat. Sikap Anda adalah ...",
    options: [
      "Menolak secara halus karena belum memahami adat tersebut",
      "Hadir dan mengikuti seluruh rangkaian acara tanpa bertanya",
      "Mempelajari tata krama upacara tersebut lalu hadir dengan menghormati adat setempat",
      "Hadir sebentar untuk menjaga hubungan baik",
      "Mengirim rekan sebagai perwakilan",
    ],
    scores: [1, 4, 5, 3, 2],
    pembahasan:
      "Skor 5: adaptif dan menghormati budaya setempat dengan persiapan. Skor 4: hadir, tetapi berisiko melanggar tata krama. Skor 3: formalitas. Skor 2: mewakilkan. Skor 1: menutup diri dari interaksi budaya.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Di grup percakapan kantor, seorang rekan sering melontarkan lelucon yang merendahkan suku tertentu. Beberapa anggota grup berasal dari suku tersebut. Sikap Anda adalah ...",
    options: [
      "Ikut tertawa agar suasana tetap cair",
      "Keluar dari grup",
      "Menegur rekan tersebut secara pribadi dengan santun dan mengingatkan pentingnya saling menghormati",
      "Diam saja karena hanya bercanda",
      "Melaporkan rekan tersebut kepada atasan tanpa menegur terlebih dahulu",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Skor 5: menegur secara asertif dan santun untuk menjaga harmoni. Skor 4: tindakan formal, tetapi melewatkan pendekatan persuasif. Skor 3: pasif. Skor 2: menghindar. Skor 1: ikut membenarkan perilaku diskriminatif.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Anda memimpin rapat dengan peserta dari berbagai daerah. Seorang peserta kesulitan menyampaikan pendapat karena kurang lancar berbahasa Indonesia. Sikap Anda adalah ...",
    options: [
      "Meminta peserta lain yang sedaerah menerjemahkan",
      "Memberinya waktu, mendengarkan dengan sabar, dan membantu merumuskan pendapatnya tanpa mengubah maksud",
      "Melanjutkan rapat dan memintanya menulis pendapat setelah rapat",
      "Meminta peserta tersebut berbicara singkat saja",
      "Melewatkan gilirannya agar rapat efisien",
    ],
    scores: [4, 5, 3, 2, 1],
    pembahasan:
      "Skor 5: inklusif dan menghargai setiap peserta. Skor 4: solutif tetapi bergantung pada orang lain. Skor 3: memberi saluran alternatif. Skor 2: membatasi. Skor 1: mengabaikan hak berpendapat.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Lingkungan tempat tinggal Anda akan mengadakan kerja bakti, tetapi waktunya bersamaan dengan rencana liburan keluarga Anda. Sikap Anda adalah ...",
    options: [
      "Tetap berlibur tanpa memberi kabar",
      "Mengirim sumbangan konsumsi sebagai pengganti kehadiran",
      "Menginformasikan berhalangan kepada pengurus, memberi kontribusi lain, dan ikut pada kegiatan berikutnya",
      "Menunda liburan agar dapat mengikuti kerja bakti",
      "Meminta pengurus mengubah jadwal kerja bakti",
    ],
    scores: [1, 3, 4, 5, 2],
    pembahasan:
      "Skor 5: mengutamakan kegiatan sosial bersama. Skor 4: bertanggung jawab dan tetap berkontribusi. Skor 3: berkontribusi, tetapi tanpa komunikasi yang cukup. Skor 2: memaksakan kepentingan pribadi. Skor 1: tidak peduli.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Anda bertugas menyosialisasikan program kesehatan di desa yang warganya masih memegang kepercayaan tradisional tentang pengobatan. Banyak warga menolak program tersebut. Strategi Anda adalah ...",
    options: [
      "Menyatakan bahwa kepercayaan warga keliru dan harus ditinggalkan",
      "Melibatkan tokoh adat dan tokoh agama setempat serta menyampaikan program dengan bahasa dan pendekatan budaya yang dihormati warga",
      "Melaporkan kepada atasan bahwa program sulit diterapkan",
      "Tetap menjalankan program bagi warga yang bersedia",
      "Membagikan brosur program ke setiap rumah",
    ],
    scores: [1, 5, 2, 4, 3],
    pembahasan:
      "Skor 5: pendekatan kultural yang menghormati kearifan lokal dan efektif. Skor 4: tetap berjalan, tetapi cakupannya terbatas. Skor 3: komunikasi satu arah. Skor 2: menyerah. Skor 1: konfrontatif dan merendahkan budaya warga.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Atasan baru Anda berasal dari daerah dengan gaya komunikasi yang sangat lugas, sehingga beberapa rekan merasa tersinggung. Sikap Anda adalah ...",
    options: [
      "Ikut menghindari atasan tersebut",
      "Membicarakan gaya komunikasi atasan dengan rekan-rekan",
      "Memahami perbedaan gaya komunikasi, fokus pada substansi arahan, dan membantu rekan memahami konteks budayanya",
      "Menyampaikan keberatan rekan-rekan kepada atasan secara terbuka di rapat",
      "Menyesuaikan diri tanpa berkomentar",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Skor 5: adaptif sekaligus menjembatani perbedaan budaya di tim. Skor 4: adaptif secara pribadi. Skor 3: terbuka, tetapi berisiko menimbulkan konflik di forum. Skor 2: menggunjing. Skor 1: menghindar.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Tetangga Anda yang berbeda agama sedang merayakan hari besar keagamaannya, sementara Anda memiliki pekerjaan yang harus diselesaikan di rumah. Sikap Anda adalah ...",
    options: [
      "Tidak menghiraukannya karena bukan hari raya agama Anda",
      "Mengucapkan selamat sesuai keyakinan Anda dan menjaga suasana tetap kondusif selama perayaan",
      "Meminta tetangga mengecilkan suara perayaan",
      "Berkunjung singkat lalu kembali bekerja",
      "Mengirim pesan singkat saja",
    ],
    scores: [1, 5, 2, 4, 3],
    pembahasan:
      "Skor 5: toleran dan menjaga kerukunan. Skor 4: bersilaturahmi. Skor 3: perhatian minimal. Skor 2: kurang menenggang. Skor 1: tidak peduli terhadap hubungan sosial.",
  },
  // ======================================================= Profesionalisme
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda menemukan kesalahan data dalam laporan yang sudah Anda serahkan kepada atasan kemarin. Tindakan Anda adalah ...",
    options: [
      "Membiarkannya karena laporan sudah diterima",
      "Menunggu atasan menemukan kesalahannya",
      "Memperbaiki data diam-diam di arsip Anda",
      "Segera memberi tahu atasan, menyerahkan laporan yang sudah diperbaiki, dan memperketat pemeriksaan berikutnya",
      "Memberi tahu atasan bahwa ada kesalahan kecil",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: jujur, bertanggung jawab, dan belajar dari kesalahan. Skor 4: jujur tetapi belum memperbaiki. Skor 3: memperbaiki tanpa transparansi. Skor 2: pasif. Skor 1: mengabaikan kesalahan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda mendapat dua tugas mendesak dari dua atasan berbeda dengan tenggat yang sama, dan tidak mungkin menyelesaikan keduanya tepat waktu. Tindakan Anda adalah ...",
    options: [
      "Mengerjakan tugas dari atasan yang lebih tinggi jabatannya",
      "Mengerjakan keduanya sebisa mungkin walau hasilnya kurang maksimal",
      "Menyampaikan kondisi kepada kedua atasan dan meminta penetapan prioritas, disertai usulan jadwal penyelesaian",
      "Meminta rekan mengerjakan salah satunya",
      "Menolak salah satu tugas",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Skor 5: komunikasi terbuka dan solutif untuk menetapkan prioritas. Skor 4: mencari bantuan, tetapi tanpa koordinasi dengan atasan. Skor 3: berdasar hierarki, belum tentu sesuai urgensi. Skor 2: mengorbankan kualitas. Skor 1: menolak tugas.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Instansi Anda menerapkan aplikasi kinerja baru yang mewajibkan pelaporan harian. Banyak rekan menganggapnya merepotkan. Sikap Anda adalah ...",
    options: [
      "Mengisi laporan seadanya agar memenuhi kewajiban",
      "Mempelajari aplikasi, mengisinya dengan disiplin, dan menyampaikan masukan perbaikan melalui kanal resmi",
      "Mengisi laporan di akhir pekan sekaligus",
      "Ikut mengeluh bersama rekan-rekan",
      "Mengisi laporan dengan disiplin",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Skor 5: disiplin, adaptif, dan konstruktif. Skor 4: disiplin. Skor 3: patuh tetapi tidak tepat waktu. Skor 2: formalitas. Skor 1: sikap negatif terhadap perubahan.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda ditawari mengikuti pelatihan peningkatan kompetensi di luar jam kerja tanpa tambahan honor. Sikap Anda adalah ...",
    options: [
      "Menolak karena di luar jam kerja",
      "Mengikuti bila tidak ada kegiatan pribadi",
      "Mengikuti dengan sungguh-sungguh dan menerapkan hasilnya dalam pekerjaan",
      "Mengikuti dan berbagi materi pelatihan kepada rekan kerja",
      "Mengikuti hanya untuk mendapatkan sertifikat",
    ],
    scores: [1, 3, 4, 5, 2],
    pembahasan:
      "Skor 5: mengembangkan diri sekaligus mendorong kemajuan tim. Skor 4: berorientasi pada pengembangan diri. Skor 3: bersyarat. Skor 2: motivasi formalitas. Skor 1: menolak pengembangan kompetensi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Atasan meminta Anda menandatangani berita acara pemeriksaan barang yang belum Anda periksa karena \"sudah biasa begitu\". Sikap Anda adalah ...",
    options: [
      "Menandatangani karena perintah atasan",
      "Menandatangani lalu memeriksa barang setelahnya",
      "Meminta rekan lain yang menandatanganinya",
      "Menolak menandatangani sebelum memeriksa barang, menjelaskan alasannya dengan santun, dan segera melakukan pemeriksaan",
      "Menunda penandatanganan tanpa memberi penjelasan",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: berintegritas dan tetap solutif dengan segera memeriksa. Skor 4: tidak melanggar, tetapi tidak komunikatif. Skor 3: menghindar dengan melimpahkan risiko kepada orang lain. Skor 2: tetap memalsukan proses. Skor 1: patuh pada perintah yang keliru.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Pekerjaan Anda sudah selesai sebelum jam kerja berakhir, sementara rekan satu tim masih kewalahan menyelesaikan target bersama. Tindakan Anda adalah ...",
    options: [
      "Pulang lebih awal karena tugas Anda sudah selesai",
      "Menawarkan bantuan kepada rekan agar target tim tercapai",
      "Memeriksa ulang pekerjaan Anda sambil menunggu jam pulang",
      "Membantu jika diminta atasan",
      "Mengerjakan urusan pribadi di kantor",
    ],
    scores: [1, 5, 4, 3, 2],
    pembahasan:
      "Skor 5: berorientasi pada tujuan tim. Skor 4: produktif untuk kualitas pekerjaan sendiri. Skor 3: reaktif. Skor 2: memanfaatkan waktu kerja untuk urusan pribadi. Skor 1: melanggar ketentuan jam kerja.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda menerima kritik keras dari atasan atas hasil kerja Anda di depan rekan-rekan. Sikap Anda adalah ...",
    options: [
      "Membela diri saat itu juga",
      "Diam dan merasa tersinggung",
      "Menerima kritik, mencatat poin perbaikan, lalu meminta penjelasan lebih lanjut secara pribadi",
      "Menerima kritik dan memperbaiki pekerjaan",
      "Menceritakan kejadian itu kepada rekan untuk mencari dukungan",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Skor 5: menerima kritik secara dewasa dan aktif memperbaiki. Skor 4: menerima dan memperbaiki. Skor 3: menahan diri tetapi menyimpan perasaan negatif. Skor 2: defensif. Skor 1: memperluas konflik.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda ditempatkan di unit yang tidak sesuai dengan latar belakang pendidikan Anda. Sikap Anda adalah ...",
    options: [
      "Mengajukan mutasi secepatnya",
      "Bekerja seadanya sampai ada mutasi",
      "Mempelajari tugas baru secara aktif, meminta bimbingan, dan menunjukkan kinerja terbaik",
      "Menerima penempatan dan bekerja sesuai instruksi",
      "Meminta rekan mengerjakan tugas yang tidak Anda kuasai",
    ],
    scores: [3, 1, 5, 4, 2],
    pembahasan:
      "Skor 5: adaptif dan berorientasi pada kinerja. Skor 4: menerima, tetapi pasif. Skor 3: menempuh jalur yang sah, tetapi kurang adaptif. Skor 2: bergantung pada orang lain. Skor 1: kinerja asal-asalan.",
  },
  // ======================================================= Anti Radikalisme
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Seorang rekan kerja mulai sering membagikan konten yang menyebut pemerintah \"thogut\" dan mengajak menolak dasar negara. Sikap Anda adalah ...",
    options: [
      "Mengabaikannya karena itu urusan pribadinya",
      "Ikut membagikan agar terlihat solider",
      "Mengajaknya berdialog dengan pendekatan persuasif dan melaporkannya kepada atasan atau pihak berwenang bila ia tetap menyebarkan paham tersebut",
      "Langsung melaporkannya kepada pihak berwajib tanpa berbicara terlebih dahulu",
      "Menjauhinya agar tidak terpengaruh",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Skor 5: persuasif sekaligus tegas sesuai prosedur. Skor 4: tegas, tetapi tanpa upaya pencegahan dialogis. Skor 3: melindungi diri, tetapi tidak mencegah penyebaran. Skor 2: membiarkan. Skor 1: ikut menyebarkan paham radikal.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda menemukan akun media sosial yang merekrut anak muda di daerah Anda untuk bergabung dengan kelompok yang mengajarkan kekerasan atas nama agama. Tindakan Anda adalah ...",
    options: [
      "Melaporkan akun tersebut melalui kanal aduan resmi pemerintah dan platform, serta mengingatkan keluarga dan lingkungan sekitar",
      "Membalas unggahan akun tersebut dengan kecaman",
      "Mengabaikannya karena bukan tugas Anda",
      "Melaporkan akun tersebut kepada platform media sosial",
      "Menyebarkan tangkapan layar akun tersebut agar warganet waspada",
    ],
    scores: [5, 2, 1, 4, 3],
    pembahasan:
      "Skor 5: melapor melalui kanal resmi dan melakukan pencegahan di lingkungan. Skor 4: melapor, tetapi terbatas. Skor 3: berniat baik, tetapi berisiko ikut memperluas jangkauan konten. Skor 2: reaktif dan berpotensi memicu konflik. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Dalam pengajian kantor, seorang penceramah tamu menyampaikan bahwa umat yang berbeda keyakinan halal untuk dimusuhi. Anda adalah panitia kegiatan. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena penceramah adalah tamu",
      "Meninggalkan ruangan",
      "Menyampaikan keberatan kepada penceramah di depan jamaah",
      "Berkoordinasi dengan pimpinan untuk meluruskan isi ceramah secara santun dan mengevaluasi pemilihan penceramah berikutnya",
      "Mencatat isi ceramah sebagai bahan laporan",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: meluruskan secara bijak sekaligus mencegah terulang. Skor 4: mendokumentasikan untuk tindak lanjut. Skor 3: tegas, tetapi berpotensi memicu konflik terbuka. Skor 2: menghindar. Skor 1: membiarkan penyebaran intoleransi.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Adik Anda yang masih SMA mulai menarik diri dari keluarga dan menganggap orang tuanya \"kafir\" setelah aktif di sebuah grup daring tertutup. Tindakan Anda adalah ...",
    options: [
      "Memarahinya agar segera keluar dari grup tersebut",
      "Membiarkannya karena masih dalam masa pencarian jati diri",
      "Menyita ponselnya",
      "Mengajaknya berdialog dengan hangat, melibatkan tokoh agama moderat, dan memantau aktivitas daringnya",
      "Melaporkan grup tersebut kepada pihak berwenang",
    ],
    scores: [2, 1, 3, 5, 4],
    pembahasan:
      "Skor 5: pendekatan persuasif yang melibatkan figur tepercaya. Skor 4: langkah hukum terhadap sumber masalah. Skor 3: represif dan bersifat sementara. Skor 2: konfrontatif. Skor 1: abai terhadap gejala radikalisasi.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda menerima pesan berantai berisi seruan aksi kekerasan terhadap kelompok tertentu yang disertai klaim berita yang belum jelas sumbernya. Sikap Anda adalah ...",
    options: [
      "Meneruskannya ke grup keluarga agar mereka waspada",
      "Memeriksa kebenaran informasi melalui sumber resmi, tidak menyebarkannya, dan melaporkan seruan kekerasan tersebut",
      "Menghapus pesan tersebut",
      "Membalas pengirim dengan meminta sumber beritanya",
      "Menanyakan kebenarannya di grup kantor",
    ],
    scores: [1, 5, 3, 4, 2],
    pembahasan:
      "Skor 5: menyaring informasi, memutus penyebaran, dan melaporkan. Skor 4: kritis terhadap sumber. Skor 3: tidak menyebarkan, tetapi pasif. Skor 2: berpotensi menyebarkan ke kelompok baru. Skor 1: ikut menyebarkan provokasi.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Seorang kenalan menawarkan donasi untuk \"kegiatan kemanusiaan\" yang belakangan Anda curigai berafiliasi dengan jaringan terorisme. Sikap Anda adalah ...",
    options: [
      "Tetap berdonasi karena niat Anda baik",
      "Menolak berdonasi",
      "Menolak berdonasi dan memperingatkan teman-teman lain",
      "Menolak, mengumpulkan informasi yang Anda ketahui, dan melaporkannya kepada pihak berwenang",
      "Meminta kenalan tersebut menunjukkan laporan keuangan",
    ],
    scores: [1, 3, 4, 5, 2],
    pembahasan:
      "Skor 5: menolak sekaligus membantu pencegahan pendanaan terorisme melalui jalur resmi. Skor 4: menolak dan mencegah di lingkungan sendiri. Skor 3: melindungi diri. Skor 2: masih membuka peluang terlibat. Skor 1: berisiko mendanai terorisme.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Instansi Anda menyelenggarakan program moderasi beragama bagi pegawai. Beberapa rekan menganggapnya tidak penting. Sikap Anda adalah ...",
    options: [
      "Mengikuti program dengan aktif dan mengajak rekan memahami manfaatnya bagi kerukunan di tempat kerja",
      "Mengikuti program karena diwajibkan",
      "Tidak mengikuti program bila tidak diawasi",
      "Mengikuti program dan menerapkan nilai-nilainya",
      "Ikut menganggap program tersebut tidak penting",
    ],
    scores: [5, 3, 2, 4, 1],
    pembahasan:
      "Skor 5: berperan aktif dan menularkan nilai moderasi. Skor 4: menginternalisasi nilai. Skor 3: formalitas. Skor 2: tidak disiplin. Skor 1: meremehkan upaya pencegahan radikalisme.",
  },
  // ======================================================= Adaptasi terhadap Perkembangan TIK
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — AI Generatif",
    difficulty: 3,
    prompt:
      "Atasan meminta Anda memanfaatkan aplikasi AI generatif untuk merangkum ratusan aduan masyarakat yang memuat nama, NIK, dan alamat warga. Instansi belum memiliki pedoman penggunaan AI. Tindakan Anda adalah ...",
    options: [
      "Mengunggah seluruh aduan ke aplikasi AI publik agar cepat selesai",
      "Menolak menggunakan AI karena berisiko",
      "Menganonimkan data pribadi terlebih dahulu, memakai layanan AI yang disetujui instansi, memverifikasi rangkuman, dan mengusulkan penyusunan pedoman penggunaan AI",
      "Merangkum secara manual tanpa AI",
      "Menggunakan AI, lalu memverifikasi hasil rangkuman",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Skor 5: memanfaatkan AI secara bertanggung jawab — melindungi data pribadi (UU 27/2022), memakai layanan resmi, memverifikasi keluaran, dan mendorong tata kelola. Skor 4: memverifikasi, tetapi data pribadi berisiko. Skor 3: aman, tetapi tidak adaptif. Skor 2: menolak inovasi. Skor 1: membocorkan data pribadi warga.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Anda menerima surel yang mengatasnamakan bagian TI kantor dan meminta Anda segera memasukkan kata sandi melalui tautan karena \"akun akan diblokir\". Alamat pengirimnya tampak janggal. Tindakan Anda adalah ...",
    options: [
      "Mengisi kata sandi karena takut akun diblokir",
      "Mengabaikan dan menghapus surel tersebut",
      "Meneruskan surel kepada rekan untuk menanyakan pendapat mereka",
      "Tidak mengklik tautan, mengonfirmasi ke bagian TI melalui kanal resmi, dan melaporkan surel sebagai phishing",
      "Mengklik tautan untuk memeriksa tampilan situsnya tanpa mengisi data",
    ],
    scores: [1, 4, 3, 5, 2],
    pembahasan:
      "Skor 5: waspada, memverifikasi lewat kanal resmi, dan melaporkan agar pegawai lain terlindungi. Skor 4: aman bagi diri sendiri. Skor 3: berisiko menyebarkan surel berbahaya. Skor 2: mengklik tautan phishing tetap berbahaya. Skor 1: menyerahkan kredensial.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Instansi Anda beralih dari surat-menyurat kertas ke aplikasi persuratan elektronik (bagian dari SPBE). Beberapa pegawai senior kesulitan menggunakannya. Sikap Anda adalah ...",
    options: [
      "Membantu mereka dengan membuat panduan singkat dan pendampingan langsung",
      "Mengerjakan persuratan elektronik untuk mereka",
      "Menyarankan mereka mengikuti pelatihan resmi",
      "Membiarkan mereka belajar sendiri",
      "Mengusulkan agar surat kertas tetap dipakai untuk pegawai senior",
    ],
    scores: [5, 3, 4, 2, 1],
    pembahasan:
      "Skor 5: mendukung transformasi digital dengan berbagi pengetahuan. Skor 4: mengarahkan ke kanal pengembangan resmi. Skor 3: membantu, tetapi menciptakan ketergantungan. Skor 2: tidak peduli. Skor 1: menghambat transformasi digital.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — AI Generatif",
    difficulty: 3,
    prompt:
      "Rekan Anda menyusun naskah kebijakan memakai AI generatif dan langsung mengajukannya ke pimpinan. Anda menemukan beberapa rujukan peraturan di naskah itu ternyata tidak ada (halusinasi AI). Sikap Anda adalah ...",
    options: [
      "Membiarkannya karena itu tanggung jawab rekan",
      "Melaporkan kesalahan tersebut kepada pimpinan",
      "Memberi tahu rekan secara pribadi, membantu memverifikasi seluruh rujukan, dan mengusulkan kebiasaan cek fakta untuk naskah berbantuan AI",
      "Memberi tahu rekan bahwa ada rujukan yang keliru",
      "Menyarankan agar tim tidak lagi menggunakan AI",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Skor 5: kolaboratif dalam memperbaiki dan membangun praktik verifikasi keluaran AI. Skor 4: memberi tahu, tetapi tidak membantu. Skor 3: formal, tanpa pendekatan kolegial. Skor 2: menolak teknologi alih-alih mengelola risikonya. Skor 1: membiarkan naskah keliru sampai ke pimpinan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Anda bekerja dari kafe dan perlu mengakses sistem kepegawaian. Satu-satunya jaringan yang tersedia adalah Wi-Fi publik tanpa kata sandi. Tindakan Anda adalah ...",
    options: [
      "Langsung terhubung karena hanya sebentar",
      "Menunda akses sampai tiba di kantor",
      "Meminjam laptop pengunjung lain yang sudah terhubung",
      "Menggunakan jaringan seluler pribadi atau VPN resmi instansi sebelum mengakses sistem",
      "Terhubung ke Wi-Fi publik, tetapi segera mengganti kata sandi setelahnya",
    ],
    scores: [1, 4, 2, 5, 3],
    pembahasan:
      "Skor 5: tetap produktif dengan koneksi yang aman. Skor 4: aman, tetapi menunda pekerjaan. Skor 3: memitigasi setelah terpapar risiko. Skor 2: perangkat orang lain berisiko tinggi dan melanggar keamanan informasi. Skor 1: mengabaikan keamanan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Anda ditugaskan mengembangkan layanan pengaduan daring. Data menunjukkan sebagian warga lansia di wilayah Anda tidak memiliki ponsel pintar. Rancangan Anda adalah ...",
    options: [
      "Hanya menyediakan aplikasi karena lebih efisien",
      "Menunda pengembangan sampai seluruh warga memiliki ponsel pintar",
      "Menyediakan aplikasi dan meminta lansia dibantu keluarganya",
      "Mempertahankan layanan manual saja",
      "Mengembangkan layanan multikanal — aplikasi, pesan singkat/telepon, dan loket pendampingan — agar tidak ada warga yang tertinggal",
    ],
    scores: [2, 1, 4, 3, 5],
    pembahasan:
      "Skor 5: transformasi digital yang inklusif. Skor 4: digital, dengan solusi pendampingan informal. Skor 3: inklusif, tetapi tidak adaptif. Skor 2: efisien, tetapi menyingkirkan kelompok rentan. Skor 1: menghambat inovasi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Rekan kerja meminjam akun aplikasi kepegawaian Anda karena akunnya terkunci, padahal ada laporan yang harus segera dikirim. Sikap Anda adalah ...",
    options: [
      "Memberikan kata sandi karena rekan sedang terdesak",
      "Menolak, lalu membantunya menghubungi admin TI untuk membuka akun, dan menawarkan bantuan lain yang tidak melanggar keamanan",
      "Mengirimkan laporan rekan menggunakan akun Anda",
      "Menolak meminjamkan akun",
      "Memberikan kata sandi lalu menggantinya setelah rekan selesai",
    ],
    scores: [1, 5, 3, 4, 2],
    pembahasan:
      "Skor 5: menjaga keamanan akun sekaligus membantu menyelesaikan masalah. Skor 4: aman, tetapi kurang membantu. Skor 3: membantu, tetapi jejak audit menjadi keliru. Skor 2: tetap berbagi kredensial. Skor 1: melanggar prinsip keamanan akun.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Instansi meluncurkan dasbor data terbuka. Anda belum memahami cara mengolah data menggunakan perangkat analitik yang dipakai. Sikap Anda adalah ...",
    options: [
      "Meminta rekan yang paham untuk mengerjakan bagian analisis",
      "Menunggu pelatihan resmi dari instansi",
      "Belajar mandiri melalui modul daring, berlatih dengan data contoh, dan berdiskusi dengan rekan yang lebih paham",
      "Tetap menggunakan cara lama dengan lembar kerja manual",
      "Mengikuti kursus daring hanya bila dibiayai instansi",
    ],
    scores: [3, 4, 5, 1, 2],
    pembahasan:
      "Skor 5: inisiatif belajar mandiri dan kolaboratif. Skor 4: mau belajar, tetapi menunggu. Skor 3: pekerjaan selesai, tetapi tidak berkembang. Skor 2: bersyarat. Skor 1: menolak perubahan teknologi.",
  },
]

/**
 * Sebar posisi opsi terbaik (skor 5) secara bergiliran A→E agar kunci tidak dapat
 * ditebak dari posisinya. Pertukaran dua opsi beserta bobotnya tidak mengubah isi
 * soal; pembahasan TKP sengaja tidak menyebut huruf opsi.
 */
export function balanceBestPosition(items: SeedTKP[]): SeedTKP[] {
  return items.map((q, i) => {
    const target = i % 5
    const best = q.scores.indexOf(5)
    if (best === target) return q
    const options = [...q.options] as SeedTKP["options"]
    const scores = [...q.scores] as SeedTKP["scores"]
    ;[options[best], options[target]] = [options[target], options[best]]
    ;[scores[best], scores[target]] = [scores[target], scores[best]]
    return { ...q, options, scores }
  })
}

export const TKP_QUESTIONS: SeedTKP[] = balanceBestPosition(RAW_TKP)
