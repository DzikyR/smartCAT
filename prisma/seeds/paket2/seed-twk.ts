import type { SeedPG } from "../types"

/**
 * Paket 2 — 30 soal HOTS Tes Wawasan Kebangsaan (TWK), kisi-kisi SKD CPNS 2026:
 * Nasionalisme (4) · Integritas (4) · Bela Negara (4) · Pancasila (3) · UUD 1945 (4)
 * · NKRI (3) · Bhinneka Tunggal Ika (3) · Bahasa Indonesia (5).
 * Skenario berbeda dari Paket 1. Benar = 5, salah/kosong = 0.
 */
export const TWK_QUESTIONS: SeedPG[] = [
  // ---------------------------------------------------------------- Nasionalisme
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Seorang peneliti Indonesia bekerja di laboratorium ternama di luar negeri. Sebagian warganet menyebutnya \"tidak nasionalis\" karena tidak pulang ke tanah air. Selama di sana, ia rutin membimbing mahasiswa Indonesia, membuka akses kolaborasi riset dengan kampus dalam negeri, dan memperkenalkan produk riset Indonesia di forum internasional.\n\nPenilaian yang paling tepat terhadap sikap peneliti tersebut adalah ...",
    options: [
      "Tidak nasionalis, karena nasionalisme hanya dapat diwujudkan dengan tinggal dan bekerja di Indonesia",
      "Nasionalis hanya apabila ia bersedia melepaskan kontraknya dan segera kembali ke Indonesia",
      "Mencerminkan nasionalisme, karena cinta tanah air dapat diwujudkan melalui kontribusi nyata bagi kemajuan bangsa di mana pun berada",
      "Netral, karena urusan karier pribadi tidak berkaitan dengan nasionalisme",
      "Mencerminkan nasionalisme hanya bila ia memperoleh penghargaan atas nama Indonesia",
    ],
    key: "C",
    pembahasan:
      "Nasionalisme diukur dari kesetiaan dan kontribusi bagi kemajuan bangsa, bukan semata lokasi tempat tinggal. Membimbing mahasiswa Indonesia, membuka kolaborasi riset, dan mempromosikan karya bangsa adalah wujud nyata cinta tanah air. Opsi A dan B mempersempit makna nasionalisme, opsi D menafikan kontribusinya, dan opsi E menjadikan penghargaan sebagai syarat.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 2,
    prompt:
      "Sebuah tarian tradisional Indonesia ditampilkan dalam iklan pariwisata negara lain seolah-olah berasal dari negara tersebut. Warganet geram, dan sekelompok peretas berencana melumpuhkan situs pemerintah negara itu sebagai balasan.\n\nRespons yang paling mencerminkan nasionalisme yang bertanggung jawab adalah ...",
    options: [
      "Mendukung peretasan karena negara lain telah lebih dahulu merugikan bangsa Indonesia",
      "Mengabaikan masalah tersebut karena budaya adalah milik bersama umat manusia",
      "Menyerukan pemutusan hubungan diplomatik dengan negara tersebut",
      "Menyebarkan ujaran kebencian terhadap warga negara tersebut di media sosial",
      "Mendokumentasikan dan mencatatkan warisan budaya itu secara resmi, menempuh protes melalui jalur diplomatik, serta aktif melestarikannya",
    ],
    key: "E",
    pembahasan:
      "Nasionalisme yang bertanggung jawab ditempuh secara bermartabat dan sesuai hukum: inventarisasi dan pencatatan warisan budaya (termasuk pengusulan ke UNESCO), protes lewat jalur diplomatik, dan pelestarian aktif. Peretasan dan ujaran kebencian (A, D) melanggar hukum dan merusak citra bangsa; opsi B bersikap abai; opsi C berlebihan dan tidak proporsional.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Dalam sebuah diskusi, muncul pendapat bahwa pemain tim nasional hasil naturalisasi tidak mungkin memiliki rasa kebangsaan Indonesia karena tidak lahir dari orang tua Indonesia dan tidak dibesarkan di Indonesia.\n\nBerdasarkan konsep kebangsaan yang dirujuk para pendiri bangsa, tanggapan yang paling tepat adalah ...",
    options: [
      "Pendapat itu keliru, karena bangsa terbentuk dari kehendak untuk bersatu dan kesetiaan pada cita-cita bersama, bukan semata keturunan",
      "Pendapat itu benar, karena kebangsaan ditentukan oleh hubungan darah",
      "Pendapat itu benar, karena rasa kebangsaan hanya tumbuh melalui pendidikan sejak kecil di tanah air",
      "Pendapat itu keliru, karena kewarganegaraan dapat dibeli oleh siapa saja yang mampu",
      "Pendapat itu tidak dapat dinilai karena olahraga tidak berkaitan dengan kebangsaan",
    ],
    key: "A",
    pembahasan:
      "Soekarno dalam pidato 1 Juni 1945 merujuk Ernest Renan (bangsa lahir dari le désir d'être ensemble, kehendak untuk hidup bersama) dan Otto Bauer (persamaan watak karena persamaan nasib). Kebangsaan Indonesia tidak didasarkan pada ras atau keturunan, sehingga warga naturalisasi yang setia dan berkomitmen pada cita-cita bangsa dapat memiliki rasa kebangsaan Indonesia. Opsi D keliru karena naturalisasi menempuh syarat hukum, tidak dibeli.",
  },
  {
    subtes: "TWK",
    topic: "Nasionalisme",
    difficulty: 3,
    prompt:
      "Pemerintah membatasi ekspor bijih mineral mentah dan mewajibkan pengolahan di dalam negeri (hilirisasi). Kebijakan ini digugat sejumlah negara mitra dagang, tetapi pemerintah tetap mempertahankannya dengan alasan nilai tambah harus dinikmati rakyat Indonesia.\n\nKebijakan tersebut paling tepat dipahami sebagai wujud ...",
    options: [
      "Proteksionisme yang bertentangan dengan semangat kerja sama internasional",
      "Chauvinisme ekonomi karena menempatkan kepentingan bangsa di atas bangsa lain",
      "Upaya menarik sebanyak-banyaknya investasi asing tanpa syarat",
      "Nasionalisme ekonomi yang sejalan dengan amanat Pasal 33 UUD NRI 1945 agar kekayaan alam dipergunakan untuk sebesar-besar kemakmuran rakyat",
      "Kebijakan yang hanya menguntungkan pengusaha besar di dalam negeri",
    ],
    key: "D",
    pembahasan:
      "Pasal 33 ayat (3) UUD NRI 1945 menyatakan bumi, air, dan kekayaan alam dikuasai negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. Hilirisasi bertujuan agar nilai tambah sumber daya alam dinikmati di dalam negeri: membuka lapangan kerja, mendorong industri, dan meningkatkan penerimaan negara. Hal ini merupakan nasionalisme ekonomi yang sah, bukan chauvinisme, karena tidak merendahkan bangsa lain dan tetap ditempuh melalui mekanisme hukum internasional.",
  },
  // ---------------------------------------------------------------- Integritas
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Anda mengetahui beberapa rekan memakai aplikasi pemalsu lokasi (fake GPS) agar presensi daring tercatat \"hadir di kantor\" padahal mereka berada di rumah. Mereka beralasan pekerjaan tetap selesai dan semua orang melakukannya.\n\nTindakan yang paling mencerminkan integritas adalah ...",
    options: [
      "Ikut memakai aplikasi itu agar tidak dianggap berbeda oleh rekan",
      "Mengingatkan rekan secara langsung dan, bila praktik itu berlanjut, melaporkannya melalui saluran pengaduan resmi instansi",
      "Membiarkannya karena pekerjaan tetap selesai",
      "Menyebarkan nama-nama rekan tersebut di media sosial agar jera",
      "Meminta bagian TI menghapus fitur presensi daring",
    ],
    key: "B",
    pembahasan:
      "Memalsukan presensi adalah ketidakjujuran yang merugikan negara, karena tunjangan dibayar berdasarkan kehadiran. Integritas menuntut keberanian menegur dan, bila perlu, melapor melalui jalur resmi (whistleblowing system), bukan ikut-ikutan (A), membiarkan (C), mempermalukan di ruang publik (D), atau menghindari masalah (E).",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Seorang ASN menerima kiriman uang dalam amplop di acara pernikahannya dari rekanan yang sedang mengerjakan proyek di unit kerjanya. Ia ragu karena menolak langsung di depan tamu dianggap tidak sopan.\n\nBerdasarkan ketentuan pemberantasan tindak pidana korupsi, tindakan yang paling tepat adalah ...",
    options: [
      "Menyimpan pemberian itu karena hadiah pernikahan merupakan bagian dari adat",
      "Mengembalikan pemberian itu setahun kemudian ketika proyek sudah selesai",
      "Melaporkan penerimaan tersebut kepada KPK paling lambat 30 hari kerja sejak diterima",
      "Menyumbangkan pemberian itu ke panti asuhan tanpa melapor agar tidak menimbulkan masalah",
      "Membagi pemberian itu secara merata kepada seluruh pegawai di unitnya",
    ],
    key: "C",
    pembahasan:
      "Gratifikasi kepada pegawai negeri yang berhubungan dengan jabatan dianggap suap, kecuali dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima (Pasal 12B dan 12C UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001). Pemberian dari rekanan yang sedang mengerjakan proyek jelas berkaitan dengan jabatan. Menyumbangkan atau membagikannya tanpa laporan tidak menghapus unsur gratifikasi.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 2,
    prompt:
      "Seorang ASN sedang menyusun kajian kebijakan sebagai syarat kenaikan jabatan. Karena tenggat sudah dekat, ia menemukan kajian serupa milik instansi lain di internet dan berniat mengganti nama instansinya saja.\n\nTindakan yang paling sesuai dengan nilai integritas adalah ...",
    options: [
      "Menyalin kajian itu karena sama-sama dokumen milik pemerintah",
      "Menyalin sebagian besar isinya tanpa menyebut sumber, asalkan formatnya diubah",
      "Meminta orang lain menuliskan kajian dengan imbalan",
      "Meminta perpanjangan tenggat dengan alasan sakit",
      "Menyusun kajian sendiri, memakai kajian instansi lain sebagai rujukan yang dicantumkan sumbernya, dan menyelesaikan sesuai kemampuan",
    ],
    key: "E",
    pembahasan:
      "Mengakui karya orang lain sebagai karya sendiri adalah plagiarisme, sekalipun dokumen itu milik instansi pemerintah. Integritas berarti jujur dalam proses, yakni mengerjakan sendiri dan mencantumkan sumber rujukan. Opsi D memakai alasan palsu, sehingga juga tidak jujur.",
  },
  {
    subtes: "TWK",
    topic: "Integritas",
    difficulty: 3,
    prompt:
      "Menjelang evaluasi kinerja akhir tahun, capaian program unit Anda baru 70% dari target. Seorang pejabat meminta tim \"menyesuaikan\" data agar tercatat 100% supaya unit tidak mendapat penilaian buruk dan anggaran tahun depan tidak dipotong.\n\nSikap yang paling mencerminkan integritas adalah ...",
    options: [
      "Mengikuti permintaan itu karena merupakan perintah atasan",
      "Menaikkan data menjadi 85% sebagai jalan tengah",
      "Menolak terlibat tanpa memberi penjelasan apa pun",
      "Menyampaikan bahwa data harus dilaporkan sesuai fakta, disertai analisis penyebab dan rencana perbaikan yang realistis",
      "Melaporkan pejabat tersebut ke media massa sebelum berbicara dengannya",
    ],
    key: "D",
    pembahasan:
      "Laporan kinerja menjadi dasar keputusan anggaran, sehingga manipulasi data merugikan negara dan masyarakat. Integritas berarti melaporkan fakta apa adanya, sambil bersikap konstruktif dengan menjelaskan penyebab dan menawarkan perbaikan. Opsi A dan B tetap memalsukan data, opsi C pasif, dan opsi E melompati jalur internal yang semestinya ditempuh terlebih dahulu.",
  },
  // ---------------------------------------------------------------- Bela Negara
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Seorang pemuda di daerah rawan gempa menjaga kebugaran tubuh, mengikuti pelatihan tanggap bencana, menguasai pertolongan pertama, dan rutin menjadi relawan simulasi evakuasi di desanya.\n\nBerdasarkan nilai dasar bela negara dalam UU No. 23 Tahun 2019, sikap pemuda tersebut paling menonjol mencerminkan nilai ...",
    options: [
      "Setia pada Pancasila sebagai ideologi negara",
      "Kemampuan awal bela negara",
      "Sadar berbangsa dan bernegara",
      "Rela berkorban untuk bangsa dan negara",
      "Cinta tanah air",
    ],
    key: "B",
    pembahasan:
      "Pasal 7 ayat (3) UU No. 23 Tahun 2019 menyebut lima nilai dasar bela negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila sebagai ideologi negara, rela berkorban untuk bangsa dan negara, serta memiliki kemampuan awal bela negara. Kemampuan awal bela negara mencakup kesiapan psikis dan fisik, misalnya kebugaran, keterampilan tanggap bencana, dan pertolongan pertama, sebagaimana yang dilakukan pemuda tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Ancaman terhadap negara saat ini tidak hanya berupa serangan militer, tetapi juga perang informasi, pencurian data, dan disinformasi yang memecah belah masyarakat.\n\nWujud bela negara yang paling relevan bagi seorang ASN dalam menghadapi ancaman tersebut adalah ...",
    options: [
      "Mendaftar menjadi anggota TNI agar dapat membela negara secara langsung",
      "Menghindari penggunaan media sosial sama sekali",
      "Membalas setiap kritik terhadap pemerintah dengan komentar keras",
      "Membagikan semua informasi tentang kebijakan instansi kepada publik tanpa penyaringan",
      "Menjaga kerahasiaan data negara, menerapkan keamanan siber dalam bekerja, dan menangkal disinformasi dengan informasi yang terverifikasi",
    ],
    key: "E",
    pembahasan:
      "Ancaman nonmiliter dihadapi dengan bela negara nonmiliter sesuai profesi masing-masing. Bagi ASN, wujudnya adalah melindungi data dan informasi negara, disiplin keamanan siber, serta menjadi sumber informasi yang tepercaya. Opsi A tidak sesuai profesi, opsi B menghindar, opsi C tidak membangun, dan opsi D justru membahayakan kerahasiaan negara.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 3,
    prompt:
      "Seorang pejabat daerah mengusulkan agar seluruh ASN di wilayahnya diwajibkan mendaftar sebagai Komponen Cadangan dan diberi sanksi bila menolak, dengan alasan \"semua warga negara wajib membela negara\".\n\nAnalisis yang paling tepat terhadap usulan tersebut adalah ...",
    options: [
      "Usulan itu tidak tepat, karena keikutsertaan warga negara dalam Komponen Cadangan bersifat sukarela, meskipun hak dan kewajiban bela negara tetap melekat pada setiap warga",
      "Usulan itu tepat, karena Pasal 30 UUD NRI 1945 mewajibkan seluruh warga negara menjadi anggota TNI",
      "Usulan itu tepat, karena ASN merupakan bagian dari komponen utama pertahanan",
      "Usulan itu tidak tepat, karena ASN tidak memiliki kewajiban bela negara",
      "Usulan itu tepat asalkan ditetapkan dengan peraturan daerah",
    ],
    key: "A",
    pembahasan:
      "Menurut UU No. 23 Tahun 2019, warga negara ikut serta dalam Komponen Cadangan secara sukarela, sedangkan komponen utama pertahanan adalah TNI. Bela negara tetap merupakan hak dan kewajiban setiap warga negara (Pasal 27 ayat (3) dan Pasal 30 UUD NRI 1945), tetapi dapat diwujudkan melalui banyak bentuk, bukan hanya Komponen Cadangan. Pertahanan negara juga merupakan urusan pemerintah pusat, sehingga tidak dapat diwajibkan lewat peraturan daerah.",
  },
  {
    subtes: "TWK",
    topic: "Bela Negara",
    difficulty: 2,
    prompt:
      "Saat Indonesia kalah dalam pertandingan final, sekelompok suporter menyerbu akun media sosial wasit asing dengan ancaman dan makian. Mereka menyebut tindakan itu \"membela kehormatan bangsa\".\n\nPenilaian yang paling tepat terhadap tindakan suporter tersebut adalah ...",
    options: [
      "Termasuk bela negara karena dilakukan demi nama baik Indonesia",
      "Termasuk bela negara asalkan tidak diikuti kekerasan fisik",
      "Bukan bela negara, karena justru mencoreng citra bangsa; dukungan dapat disampaikan secara sportif dan keberatan diajukan melalui jalur resmi",
      "Bukan bela negara, karena olahraga tidak berkaitan dengan kehormatan bangsa",
      "Wajar dilakukan karena wasit adalah warga negara lain",
    ],
    key: "C",
    pembahasan:
      "Bela negara menjaga kehormatan bangsa melalui sikap dan tindakan yang beradab. Perundungan dan ancaman di dunia maya melanggar hukum dan justru merusak nama baik Indonesia. Dukungan yang sportif dan protes melalui federasi resmi adalah cara yang tepat. Opsi D keliru karena prestasi olahraga memang turut membawa nama bangsa.",
  },
  // ---------------------------------------------------------------- Pancasila
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 3,
    prompt:
      "Pemerintah menyusun aturan baru tentang ekonomi digital, seperti perlindungan pekerja platform daring dan pajak transaksi elektronik, yang tidak dikenal pada masa perumusan Pancasila.\n\nPernyataan yang paling tepat mengenai kedudukan Pancasila dalam penyusunan aturan tersebut adalah ...",
    options: [
      "Pancasila tidak dapat dijadikan acuan karena lahir sebelum era digital",
      "Pancasila perlu diubah agar sesuai dengan perkembangan teknologi",
      "Aturan tersebut cukup mengikuti praktik terbaik negara maju",
      "Sebagai ideologi terbuka, nilai dasar Pancasila tetap, sedangkan nilai instrumentalnya dapat dikembangkan dalam aturan baru sesuai perkembangan zaman",
      "Pancasila hanya mengatur kehidupan beragama dan bernegara, bukan perekonomian",
    ],
    key: "D",
    pembahasan:
      "Pancasila sebagai ideologi terbuka memiliki tiga tingkatan nilai: nilai dasar (tetap, tidak berubah), nilai instrumental (dijabarkan dalam peraturan dan kebijakan, dapat berkembang), dan nilai praksis (pelaksanaan sehari-hari). Aturan ekonomi digital adalah nilai instrumental yang dijiwai nilai dasar, misalnya keadilan sosial (sila kelima) dalam perlindungan pekerja platform.",
  },
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 2,
    prompt:
      "Rapat warga membahas lokasi pembangunan pos ronda. Setelah dua kali musyawarah, warga tetap terbelah antara dua lokasi dan belum tercapai mufakat, sementara pembangunan harus segera dimulai.\n\nLangkah yang paling sesuai dengan nilai sila keempat Pancasila adalah ...",
    options: [
      "Ketua RT memutuskan sendiri lokasi tanpa meminta pendapat warga lagi",
      "Mengambil keputusan dengan suara terbanyak secara jujur, lalu semua pihak menerima dan melaksanakan hasilnya dengan iktikad baik",
      "Menunda pembangunan tanpa batas waktu sampai semua warga setuju",
      "Menyerahkan keputusan kepada warga yang memberikan sumbangan dana terbesar",
      "Membangun dua pos ronda sekaligus agar tidak ada pihak yang kecewa, walaupun dananya tidak cukup",
    ],
    key: "B",
    pembahasan:
      "Sila keempat mengutamakan musyawarah untuk mufakat. Bila mufakat tidak tercapai, pemungutan suara (voting) dapat ditempuh, dan hasilnya wajib diterima serta dilaksanakan secara bertanggung jawab. Opsi A mengabaikan musyawarah, opsi C tidak menyelesaikan masalah, opsi D bersifat plutokratis, dan opsi E tidak rasional.",
  },
  {
    subtes: "TWK",
    topic: "Pancasila",
    difficulty: 2,
    prompt:
      "Pemerintah memberikan kuota khusus beasiswa perguruan tinggi bagi pelajar dari daerah tertinggal, terdepan, dan terluar (3T). Sebagian pihak menilai kebijakan ini tidak adil bagi pelajar kota yang nilainya lebih tinggi.\n\nKebijakan tersebut paling tepat dipandang sebagai wujud pengamalan ...",
    options: [
      "Sila pertama, karena pendidikan merupakan perintah agama",
      "Sila kedua, karena semua pelajar diperlakukan sama tanpa pengecualian",
      "Sila ketiga, karena pelajar dari berbagai daerah belajar di kampus yang sama",
      "Sila keempat, karena kuota ditetapkan berdasarkan musyawarah",
      "Sila kelima, karena keadilan sosial menuntut perlakuan khusus bagi kelompok yang tertinggal agar memperoleh kesempatan yang setara",
    ],
    key: "E",
    pembahasan:
      "Keadilan sosial tidak selalu berarti perlakuan yang sama. Kelompok yang kesempatannya timpang akibat letak geografis membutuhkan kebijakan afirmatif agar dapat bersaing secara setara. Hal ini sejalan dengan sila kelima, \"Keadilan sosial bagi seluruh rakyat Indonesia\". Opsi B justru bertentangan dengan konsep afirmasi.",
  },
  // ---------------------------------------------------------------- UUD 1945
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 3,
    prompt:
      "Sekelompok warga menilai sebuah peraturan daerah tentang retribusi bertentangan dengan undang-undang tentang pajak daerah dan retribusi daerah. Mereka ingin menempuh jalur pengujian peraturan.\n\nLembaga yang berwenang menguji peraturan daerah tersebut adalah ...",
    options: [
      "Mahkamah Agung, karena berwenang menguji peraturan di bawah undang-undang terhadap undang-undang",
      "Mahkamah Konstitusi, karena berwenang menguji seluruh peraturan perundang-undangan",
      "Dewan Perwakilan Rakyat, karena undang-undang dibentuk oleh DPR",
      "Komisi Yudisial, karena bertugas mengawasi lembaga peradilan",
      "Pengadilan Tata Usaha Negara, karena peraturan daerah merupakan keputusan pejabat tata usaha negara",
    ],
    key: "A",
    pembahasan:
      "Pasal 24A ayat (1) UUD NRI 1945: Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang. Mahkamah Konstitusi (Pasal 24C) hanya menguji undang-undang terhadap UUD. Komisi Yudisial menjaga kehormatan hakim, sedangkan PTUN mengadili keputusan (beschikking), bukan peraturan.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 3,
    prompt:
      "Sebuah undang-undang melarang setiap orang menyebarkan data pribadi orang lain tanpa persetujuan. Seorang warganet memprotes bahwa larangan itu melanggar hak kebebasan berekspresi yang dijamin konstitusi.\n\nTanggapan yang paling tepat berdasarkan UUD NRI 1945 adalah ...",
    options: [
      "Larangan itu inkonstitusional karena kebebasan berekspresi tidak boleh dibatasi dalam keadaan apa pun",
      "Larangan itu sah hanya bila disetujui melalui referendum",
      "Larangan itu sah karena Pasal 28J ayat (2) membolehkan pembatasan hak dengan undang-undang untuk menjamin penghormatan atas hak dan kebebasan orang lain",
      "Larangan itu hanya berlaku bagi pejabat negara",
      "Larangan itu sah karena hak asasi manusia tidak diatur dalam UUD NRI 1945",
    ],
    key: "C",
    pembahasan:
      "Pasal 28J ayat (2) UUD NRI 1945 menyatakan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang, dengan maksud semata-mata untuk menjamin pengakuan serta penghormatan atas hak dan kebebasan orang lain. Hak atas perlindungan diri pribadi juga dijamin Pasal 28G ayat (1). Opsi E keliru karena HAM diatur dalam Bab XA.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 2,
    prompt:
      "Dalam pembahasan APBD, sebagian anggota DPRD mengusulkan memangkas anggaran pendidikan menjadi 12% dari APBD agar dana dapat dialihkan ke pembangunan gedung perkantoran.\n\nPenilaian yang paling tepat terhadap usulan tersebut adalah ...",
    options: [
      "Tepat, karena DPRD berwenang penuh menentukan besaran setiap pos anggaran",
      "Tepat, karena gedung perkantoran juga menunjang pelayanan publik",
      "Tepat, asalkan disetujui kepala daerah",
      "Tidak tepat, karena Pasal 31 ayat (4) UUD NRI 1945 mengamanatkan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD",
      "Tidak tepat, karena anggaran pendidikan sepenuhnya menjadi tanggung jawab pemerintah pusat",
    ],
    key: "D",
    pembahasan:
      "Pasal 31 ayat (4) UUD NRI 1945: negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN serta dari APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional. Ketentuan konstitusi ini mengikat pusat maupun daerah, sehingga kewenangan DPRD dan kepala daerah tidak dapat menurunkannya.",
  },
  {
    subtes: "TWK",
    topic: "UUD 1945",
    difficulty: 3,
    prompt:
      "Dalam keadaan krisis keuangan global yang mendesak, Presiden menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu). Pada masa sidang berikutnya, DPR menolak memberikan persetujuan.\n\nKonsekuensi yang tepat menurut UUD NRI 1945 adalah ...",
    options: [
      "Perppu tetap berlaku sampai Mahkamah Konstitusi membatalkannya",
      "Perppu tersebut harus dicabut",
      "Perppu otomatis berubah menjadi peraturan pemerintah",
      "Presiden dapat menetapkan kembali Perppu yang sama tanpa batas",
      "Perppu tetap berlaku karena merupakan hak prerogatif Presiden",
    ],
    key: "B",
    pembahasan:
      "Pasal 22 UUD NRI 1945: dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu (ayat 1). Perppu harus mendapat persetujuan DPR dalam persidangan berikutnya (ayat 2), dan jika tidak mendapat persetujuan, Perppu itu harus dicabut (ayat 3).",
  },
  // ---------------------------------------------------------------- NKRI
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 3,
    prompt:
      "Sebuah kabupaten menerbitkan peraturan daerah yang menetapkan tafsir resmi atas ajaran salah satu agama dan melarang tafsir lain di wilayahnya, dengan alasan menjaga ketertiban.\n\nAnalisis yang paling tepat dalam kerangka otonomi daerah NKRI adalah ...",
    options: [
      "Sah, karena otonomi daerah memberi kewenangan seluas-luasnya kepada kabupaten",
      "Sah, asalkan disetujui mayoritas penduduk kabupaten",
      "Sah, karena ketertiban umum merupakan urusan pemerintahan daerah",
      "Tidak sah, karena urusan agama hanya boleh diatur oleh tokoh agama",
      "Tidak sah, karena agama termasuk urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan pemerintah pusat",
    ],
    key: "E",
    pembahasan:
      "UU No. 23 Tahun 2014 tentang Pemerintahan Daerah menetapkan enam urusan pemerintahan absolut yang menjadi kewenangan pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Otonomi daerah dijalankan dalam bingkai negara kesatuan, sehingga daerah tidak dapat mengatur urusan absolut tersebut.",
  },
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 2,
    prompt:
      "Pemerintah membangun Pos Lintas Batas Negara (PLBN) yang modern di beberapa wilayah perbatasan darat, lengkap dengan pasar, layanan kesehatan, dan fasilitas umum bagi warga setempat.\n\nMakna kebijakan tersebut yang paling tepat bagi keutuhan NKRI adalah ...",
    options: [
      "Memperketat penjagaan agar warga perbatasan tidak dapat bepergian ke negara tetangga",
      "Menjadikan wilayah perbatasan sebagai kawasan militer tertutup",
      "Menegaskan kehadiran negara dan menjadikan perbatasan sebagai beranda depan negara yang menyejahterakan warganya",
      "Mengalihkan pembangunan dari pusat ke daerah perbatasan sepenuhnya",
      "Menarik investor asing untuk mengelola wilayah perbatasan",
    ],
    key: "C",
    pembahasan:
      "Paradigma pembangunan perbatasan berubah dari halaman belakang menjadi beranda depan negara. Pelayanan dan kesejahteraan di perbatasan memperkuat rasa memiliki warga terhadap NKRI, menegaskan kedaulatan, dan mengurangi ketergantungan pada negara tetangga. Kebijakan ini bukan untuk menutup akses warga (A, B), menelantarkan pembangunan di wilayah lain (D), atau menyerahkan pengelolaan kepada asing (E).",
  },
  {
    subtes: "TWK",
    topic: "NKRI",
    difficulty: 3,
    prompt:
      "Seorang mahasiswa berpendapat bahwa pemberian otonomi khusus kepada Aceh dan Papua serta keistimewaan kepada Daerah Istimewa Yogyakarta bertentangan dengan prinsip negara kesatuan karena memperlakukan daerah secara berbeda.\n\nTanggapan yang paling tepat adalah ...",
    options: [
      "Pendapat itu keliru, karena Pasal 18B ayat (1) UUD NRI 1945 mengakui dan menghormati satuan pemerintahan daerah yang bersifat khusus atau istimewa dalam bingkai NKRI",
      "Pendapat itu benar, karena negara kesatuan mewajibkan semua daerah diperlakukan seragam",
      "Pendapat itu benar, sehingga status khusus dan istimewa perlu dicabut",
      "Pendapat itu keliru, karena daerah khusus dan istimewa berada di luar NKRI",
      "Pendapat itu keliru, karena daerah khusus dan istimewa berbentuk negara bagian",
    ],
    key: "A",
    pembahasan:
      "Pasal 18B ayat (1) UUD NRI 1945: negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang. Desentralisasi asimetris ini tetap berada dalam NKRI dan menjadi cara negara mengakomodasi sejarah, budaya, dan kebutuhan daerah tertentu, bukan bentuk federasi.",
  },
  // ---------------------------------------------------------------- Bhinneka Tunggal Ika
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 3,
    prompt:
      "Sebagian warga sebuah kelurahan menolak rencana pembangunan rumah ibadah agama minoritas walaupun panitia mengaku telah memenuhi persyaratan administratif. Situasi mulai memanas di media sosial.\n\nLangkah yang paling tepat untuk menyelesaikan masalah ini dalam semangat Bhinneka Tunggal Ika adalah ...",
    options: [
      "Membatalkan rencana pembangunan agar mayoritas warga tidak tersinggung",
      "Membiarkan kedua kelompok menyelesaikan masalah sendiri",
      "Memindahkan seluruh warga minoritas ke kelurahan lain",
      "Memfasilitasi dialog melalui Forum Kerukunan Umat Beragama (FKUB) dan pemerintah daerah dengan berpegang pada aturan yang berlaku serta jaminan kebebasan beribadah",
      "Mengizinkan pembangunan tanpa memeriksa persyaratan karena hak beribadah bersifat mutlak",
    ],
    key: "D",
    pembahasan:
      "Pasal 29 ayat (2) UUD NRI 1945 menjamin kemerdekaan tiap penduduk untuk beribadat menurut agamanya. Pendirian rumah ibadah diatur Peraturan Bersama Menteri Agama dan Menteri Dalam Negeri No. 9 dan 8 Tahun 2006, yang melibatkan FKUB. Penyelesaian melalui dialog yang berpijak pada aturan menjaga persatuan tanpa mengorbankan hak minoritas. Opsi A dan C diskriminatif, opsi B membiarkan konflik, dan opsi E mengabaikan aturan.",
  },
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 2,
    prompt:
      "Algoritma media sosial cenderung menampilkan konten yang sesuai dengan pandangan pengguna, sehingga banyak orang hanya berinteraksi dengan kelompok yang sepaham dan makin mudah berprasangka terhadap kelompok lain.\n\nSikap yang paling tepat untuk menjaga semangat Bhinneka Tunggal Ika dalam kondisi tersebut adalah ...",
    options: [
      "Hanya mengikuti akun dari kelompok sendiri agar terhindar dari konflik",
      "Secara sadar membuka diri terhadap beragam sudut pandang, memeriksa kebenaran informasi, dan berinteraksi secara santun dengan kelompok yang berbeda",
      "Berhenti menggunakan media sosial secara total",
      "Membalas setiap konten dari kelompok lain dengan sanggahan yang keras",
      "Melaporkan semua akun yang berbeda pandangan sebagai akun penyebar kebencian",
    ],
    key: "B",
    pembahasan:
      "Ruang gema (echo chamber) memperkuat prasangka antarkelompok. Bhinneka Tunggal Ika menuntut sikap terbuka, saling memahami, dan kritis terhadap informasi. Opsi A justru memperkuat ruang gema, opsi C menghindar, opsi D memperuncing perbedaan, dan opsi E menyalahgunakan fitur pelaporan.",
  },
  {
    subtes: "TWK",
    topic: "Bhinneka Tunggal Ika",
    difficulty: 2,
    prompt:
      "Masjid Menara Kudus memiliki menara bercorak candi berbahan bata merah dengan ornamen khas Jawa pra-Islam. Bangunan itu tetap berfungsi sebagai tempat ibadah umat Islam sejak abad ke-16.\n\nNilai yang paling tepat dipetik dari bangunan tersebut bagi kehidupan berbangsa saat ini adalah ...",
    options: [
      "Budaya baru harus menggantikan budaya lama secara menyeluruh",
      "Unsur budaya lokal sebaiknya dihilangkan dari bangunan keagamaan",
      "Setiap kelompok sebaiknya mempertahankan budayanya tanpa berinteraksi dengan kelompok lain",
      "Perbedaan budaya selalu menimbulkan konflik yang harus dihindari",
      "Perjumpaan budaya dapat melahirkan akulturasi yang harmonis tanpa menghilangkan identitas masing-masing, sehingga keberagaman menjadi kekuatan",
    ],
    key: "E",
    pembahasan:
      "Menara Kudus adalah contoh akulturasi: unsur budaya Hindu-Jawa berpadu dengan fungsi bangunan Islam secara harmonis. Hal ini sejalan dengan makna Bhinneka Tunggal Ika, yakni berbeda-beda tetapi tetap satu, ketika keberagaman dirangkai menjadi kekuatan bersama tanpa saling meniadakan.",
  },
  // ---------------------------------------------------------------- Bahasa Indonesia
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 2,
    prompt:
      "Bacalah teks berikut.\n\n\"Sejak kantong plastik sekali pakai dilarang di pasar modern Kota Y, penggunaannya di pasar modern turun drastis. Namun, survei dinas lingkungan menunjukkan volume sampah plastik kota secara keseluruhan hanya turun 3%. Sebagian besar sampah plastik ternyata berasal dari pasar tradisional dan kemasan makanan daring yang tidak tercakup aturan tersebut.\"\n\nSimpulan yang paling tepat berdasarkan teks tersebut adalah ...",
    options: [
      "Larangan kantong plastik di pasar modern gagal total dan sebaiknya dicabut",
      "Pasar modern merupakan penyumbang sampah plastik terbesar di Kota Y",
      "Larangan efektif pada sasarannya, tetapi dampaknya terhadap sampah plastik kota terbatas karena sumber utama sampah plastik berada di luar cakupan aturan",
      "Warga Kota Y tidak peduli terhadap masalah sampah plastik",
      "Volume sampah plastik Kota Y akan turun drastis tahun depan",
    ],
    key: "C",
    pembahasan:
      "Teks menyatakan dua hal: penggunaan plastik di pasar modern turun drastis (aturan efektif pada sasarannya), tetapi total sampah plastik kota hanya turun 3% karena sumber utamanya tidak tercakup aturan. Opsi A terlalu ekstrem, opsi B bertentangan dengan teks, opsi D tidak didukung data, dan opsi E berupa ramalan tanpa dasar.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Penalaran Bacaan",
    difficulty: 3,
    prompt:
      "Bacalah argumen berikut.\n\n\"Kantor X menerapkan kerja dari rumah dua hari seminggu. Sejak itu, jumlah dokumen yang diselesaikan per pegawai naik 15%. Jadi, kerja dari rumah meningkatkan produktivitas pegawai.\"\n\nPernyataan yang paling MELEMAHKAN argumen tersebut adalah ...",
    options: [
      "Pada periode yang sama, Kantor X juga mulai memakai aplikasi tanda tangan elektronik yang memangkas waktu pemrosesan dokumen",
      "Sebagian besar pegawai Kantor X menyukai kebijakan kerja dari rumah",
      "Kantor lain yang menerapkan kerja dari rumah juga melaporkan peningkatan produktivitas",
      "Biaya listrik Kantor X turun sejak kebijakan diterapkan",
      "Pegawai Kantor X tetap hadir dalam rapat daring tepat waktu",
    ],
    key: "A",
    pembahasan:
      "Argumen menyimpulkan sebab-akibat dari kebetulan waktu. Bila ada faktor lain yang muncul bersamaan dan dapat menjelaskan kenaikan produktivitas, seperti tanda tangan elektronik yang mempercepat pemrosesan dokumen, kesimpulan bahwa kerja dari rumah adalah penyebabnya menjadi lemah. Opsi C justru menguatkan argumen, sedangkan opsi B, D, dan E tidak relevan dengan hubungan sebab-akibat tersebut.",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — Kalimat Efektif",
    difficulty: 2,
    prompt: "Di antara kalimat berikut, kalimat yang paling efektif adalah ...",
    options: [
      "Para hadirin-hadirin dimohon berdiri untuk menyanyikan lagu kebangsaan.",
      "Kepada peserta yang terlambat tidak diperkenankan memasuki ruang ujian.",
      "Kita harus saling bantu-membantu dalam menyelesaikan pekerjaan.",
      "Peserta yang terlambat tidak diperkenankan memasuki ruang ujian.",
      "Dia adalah merupakan pegawai teladan tahun ini.",
    ],
    key: "D",
    pembahasan:
      "Opsi D memiliki subjek yang jelas (peserta yang terlambat) dan tidak mubazir. Opsi A memuat jamak ganda (para + hadirin-hadirin; hadirin sudah bermakna jamak). Opsi B kehilangan subjek karena diawali kata depan \"kepada\". Opsi C mubazir (saling + bantu-membantu). Opsi E memakai dua kata kerja kopula berturut-turut (adalah merupakan).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 2,
    prompt: "Kalimat berikut yang penulisan huruf kapitalnya sesuai dengan EYD Edisi V adalah ...",
    options: [
      "Rapat koordinasi itu dihadiri oleh Gubernur Jawa Tengah dan para bupati.",
      "Kantor kami berada di jalan Diponegoro Nomor 5, Semarang.",
      "Pelatihan itu dibuka langsung oleh Bapak Kepala dinas.",
      "Seluruh Peserta diharapkan hadir pada hari senin pukul 08.00.",
      "Ia meraih gelar Sarjana Hukum dari universitas Indonesia.",
    ],
    key: "A",
    pembahasan:
      "Huruf kapital dipakai pada nama jabatan yang diikuti nama tempat (Gubernur Jawa Tengah), sedangkan nama jabatan yang tidak merujuk pada orang atau tempat tertentu ditulis kecil (para bupati). Kesalahan opsi lain: B, unsur nama jalan ditulis kapital (Jalan Diponegoro); C, unsur jabatan lengkap ditulis kapital (Kepala Dinas); D, kata \"peserta\" tidak perlu kapital, sedangkan nama hari harus kapital (Senin); E, nama lembaga ditulis kapital (Universitas Indonesia).",
  },
  {
    subtes: "TWK",
    topic: "Bahasa Indonesia — EYD V",
    difficulty: 3,
    prompt: "Kalimat berikut yang penulisan bilangan dan lambangnya sesuai dengan EYD Edisi V adalah ...",
    options: [
      "Sebanyak 5 orang peserta tidak hadir dalam ujian tadi pagi.",
      "Lima belas pegawai mengikuti pelatihan daring pekan lalu.",
      "Rapat itu diikuti oleh 3 orang direktur dari kantor pusat.",
      "Gedung itu dibangun pada abad ke XXI oleh pemerintah kota.",
      "Uang sebesar Rp. 50.000 diserahkan kepada panitia.",
    ],
    key: "B",
    pembahasan:
      "Bilangan di awal kalimat ditulis dengan huruf, dan bilangan yang dapat dinyatakan dengan satu atau dua kata juga ditulis dengan huruf (lima belas). Opsi A dan C seharusnya memakai \"lima\" dan \"tiga\". Opsi D seharusnya \"abad XXI\" atau \"abad ke-21\". Opsi E keliru karena lambang rupiah ditulis tanpa titik dan tanpa spasi (Rp50.000).",
  },
]
