import { balanceBestPosition } from "../seed-tkp"
import type { SeedTKP } from "../types"

/**
 * Paket 5 — Prediksi Ujian Akhir: 45 soal TKP tingkat kesulitan maksimal (dilema berlapis, opsi skor 4–5 berdekatan):
 * Pelayanan Publik 8 · Jejaring Kerja 7 · Sosial Budaya 7 · Adaptasi TIK 8 · Profesionalisme 8 · Anti Radikalisme 7.
 * Bobot A–E bernilai 1–5, tiap nilai tepat satu kali; kosong = 0.
 * Pembahasan tidak menyebut huruf opsi karena posisi opsi skor 5 dirotasi.
 */
const RAW_TKP: SeedTKP[] = [
  // ======================================================= Pelayanan Publik
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Lima menit sebelum layanan tutup, datang seorang warga yang membutuhkan surat keterangan untuk berobat ke rumah sakit rujukan besok pagi. Sistem aplikasi sedang lambat, dan rekan Anda sudah bersiap pulang. Sikap Anda adalah ...",
    options: [
      "Meminta warga datang besok pagi saat layanan baru dibuka",
      "Melayani warga sampai selesai karena keperluannya mendesak, lalu menyampaikan kendala sistem yang lambat kepada pengelola aplikasi",
      "Melayani warga, tetapi meminta rekan ikut menunggu",
      "Membuatkan surat secara manual tanpa mencatatnya di sistem",
      "Menerima berkas dan berjanji mengantar surat ke rumah warga besok",
    ],
    scores: [1, 5, 4, 2, 3],
    pembahasan:
      "Pelayanan prima mempertimbangkan urgensi kebutuhan warga. Skor 5: menuntaskan layanan dan menindaklanjuti kendala sistem. Skor 4: melayani, tetapi membebani rekan tanpa keperluan. Skor 3: berniat baik, tetapi berisiko terlambat untuk kebutuhan besok pagi. Skor 2: cepat, tetapi melanggar prosedur pencatatan. Skor 1: mengabaikan urgensi.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Seorang pemohon izin usaha mengeluh bahwa persyaratan di laman instansi berbeda dengan yang diminta petugas loket. Setelah Anda periksa, laman instansi belum diperbarui sejak peraturan berubah. Sikap Anda adalah ...",
    options: [
      "Meminta pemohon mengikuti persyaratan dari petugas loket karena itulah yang berlaku",
      "Meminta maaf, membantu pemohon melengkapi persyaratan yang berlaku dengan kelonggaran waktu yang wajar, dan segera meminta pengelola laman memperbarui informasi",
      "Memproses permohonan dengan persyaratan lama agar pemohon tidak dirugikan",
      "Melaporkan perbedaan informasi kepada atasan",
      "Meminta pengelola laman memperbarui informasi",
    ],
    scores: [2, 5, 1, 3, 4],
    pembahasan:
      "Kesalahan informasi dari instansi tidak boleh membebani warga. Skor 5: meminta maaf, membantu pemohon, dan memperbaiki sumber masalah. Skor 4: memperbaiki sumber, tetapi pemohon belum terbantu. Skor 3: melapor tanpa tindakan langsung. Skor 2: membebankan kesalahan kepada warga. Skor 1: melanggar ketentuan yang berlaku.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Anda petugas layanan pengaduan. Seorang warga terus-menerus menelepon dengan nada kasar mengenai bantuan sosial yang belum cair, padahal namanya memang tidak memenuhi kriteria berdasarkan hasil verifikasi. Sikap Anda adalah ...",
    options: [
      "Memblokir nomor warga agar tidak mengganggu layanan lain",
      "Menjelaskan sekali lagi dengan tenang dasar keputusan dan hasil verifikasinya, serta menginformasikan mekanisme sanggah atau usulan verifikasi ulang bila keadaannya berubah",
      "Menyampaikan bahwa keputusan sudah final dan tidak dapat diubah",
      "Menyerahkan penanganan warga kepada atasan",
      "Menjanjikan akan memperjuangkan agar warga mendapat bantuan",
    ],
    scores: [1, 5, 3, 4, 2],
    pembahasan:
      "Menghadapi warga yang emosional membutuhkan ketenangan, kejelasan, dan saluran tindak lanjut yang sah. Skor 5: menjelaskan dasar keputusan dan memberi informasi mekanisme sanggah. Skor 4: eskalasi yang wajar, tetapi belum memberi kejelasan. Skor 3: tegas, tetapi menutup saluran yang sah. Skor 2: janji yang tidak dapat dipenuhi. Skor 1: menutup akses layanan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Saat banjir melanda, ratusan warga datang ke posko untuk mengurus dokumen kependudukan yang hilang. Prosedur normal mewajibkan surat keterangan hilang dari kepolisian, padahal kantor polisi setempat juga terendam. Sikap Anda adalah ...",
    options: [
      "Menolak semua permohonan sampai warga membawa surat dari kepolisian",
      "Menerbitkan dokumen pengganti tanpa verifikasi apa pun karena keadaan darurat",
      "Mengusulkan kepada atasan penerapan prosedur layanan darurat bencana yang berlaku, misalnya verifikasi melalui basis data kependudukan dan surat pernyataan, lalu melaksanakannya setelah disetujui",
      "Mencatat data warga dan meminta mereka kembali setelah banjir surut",
      "Meminta warga mengurus surat keterangan hilang ke kantor polisi di kabupaten lain",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Dalam keadaan darurat, pelayanan perlu fleksibel tetapi tetap akuntabel. Skor 5: mengusulkan dan menjalankan prosedur darurat yang sah dengan verifikasi alternatif. Skor 4: menjaga kepastian data, tetapi warga menunggu lama. Skor 3: membebani warga korban bencana. Skor 2: kaku. Skor 1: membuka risiko penyalahgunaan dokumen.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Hasil survei kepuasan masyarakat menunjukkan layanan unit Anda dinilai \"berbelit\". Rekan-rekan menganggap hasil survei tidak valid karena respondennya sedikit. Sikap Anda adalah ...",
    options: [
      "Setuju dengan rekan dan mengabaikan hasil survei",
      "Mengusulkan survei ulang dengan responden yang lebih banyak sebelum melakukan perbaikan",
      "Menelaah alur layanan bersama tim untuk menemukan tahapan yang memang dapat dipangkas, sambil memperbaiki metode survei berikutnya",
      "Meminta warga yang puas mengisi survei agar nilainya naik",
      "Menyusun laporan yang menjelaskan keterbatasan survei",
    ],
    scores: [1, 4, 5, 2, 3],
    pembahasan:
      "Masukan masyarakat, meskipun tidak sempurna, menjadi bahan perbaikan layanan. Skor 5: menelaah alur layanan sambil memperbaiki metode survei. Skor 4: objektif, tetapi menunda perbaikan. Skor 3: berfokus membela diri. Skor 2: memanipulasi hasil. Skor 1: menolak masukan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang pejabat daerah menghubungi Anda dan meminta agar berkas izin milik kenalannya didahulukan dari antrean. Sikap Anda adalah ...",
    options: [
      "Mendahulukan berkas tersebut karena permintaan datang dari pejabat",
      "Menyampaikan dengan santun bahwa semua berkas diproses sesuai urutan dan standar waktu layanan, serta menawarkan informasi status berkas tersebut",
      "Menolak permintaan dan melaporkan pejabat tersebut kepada media",
      "Memproses berkas itu di luar jam kerja agar tidak mengganggu antrean",
      "Menunda menjawab sampai pejabat tersebut menghubungi lagi",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Pelayanan publik harus adil dan tidak diskriminatif. Skor 5: menolak dengan santun sambil tetap memberikan informasi yang menjadi hak pemohon. Skor 4: tidak melanggar, tetapi menghindar. Skor 3: tetap memberi perlakuan istimewa secara terselubung. Skor 2: tegas, tetapi tidak proporsional. Skor 1: diskriminatif.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Anda menemukan bahwa banyak warga lanjut usia di kecamatan Anda gagal memperbarui data jaminan sosial karena verifikasi wajah di aplikasi sering gagal. Mereka terancam kehilangan haknya bulan depan. Tindakan Anda adalah ...",
    options: [
      "Menyarankan warga mencoba lagi berulang kali sampai berhasil",
      "Mendata warga yang gagal, membantu verifikasi melalui layanan tatap muka yang tersedia, dan melaporkan pola kegagalan kepada pengelola aplikasi agar diperbaiki",
      "Melaporkan kegagalan aplikasi kepada pengelola",
      "Membantu verifikasi dengan memakai wajah anggota keluarga mereka",
      "Mendatangi warga satu per satu untuk membantu memotret wajah mereka di aplikasi",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Pelayanan yang baik melindungi hak warga rentan sekaligus memperbaiki sistem. Skor 5: membantu melalui jalur alternatif dan melaporkan pola masalah. Skor 4: proaktif, tetapi belum menyelesaikan akar masalah. Skor 3: memperbaiki sistem, tetapi warga belum terbantu. Skor 2: membebani warga. Skor 1: memalsukan verifikasi.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Unit Anda diminta menurunkan waktu layanan izin dari 14 hari menjadi 5 hari. Setelah dianalisis, sebagian besar waktu habis untuk menunggu rekomendasi teknis dari instansi lain. Sikap Anda adalah ...",
    options: [
      "Menyatakan target tidak mungkin tercapai karena bergantung pada instansi lain",
      "Memangkas tahapan pemeriksaan internal agar total waktu berkurang",
      "Mengusulkan kesepakatan standar waktu dan sistem rekomendasi elektronik bersama instansi terkait, sambil menyederhanakan tahapan internal yang memang tidak perlu",
      "Mengerjakan tahapan internal lebih cepat",
      "Mencatat waktu tunggu instansi lain secara terpisah agar laporan waktu layanan unit tampak lebih singkat",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Percepatan layanan perlu menyasar penyebab terbesar keterlambatan secara kolaboratif. Skor 5: menyepakati standar waktu lintas instansi dan menyederhanakan tahapan internal. Skor 4: berupaya, tetapi dampaknya kecil. Skor 3: berisiko mengorbankan kualitas pemeriksaan. Skor 2: pesimis. Skor 1: memanipulasi ukuran kinerja.",
  },

  // ======================================================= Jejaring Kerja
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Anda baru dipindahkan ke unit yang anggotanya sudah lama bekerja bersama dan cenderung tertutup terhadap pegawai baru. Sikap Anda adalah ...",
    options: [
      "Bekerja sendiri dan menunggu mereka membuka diri",
      "Menunjukkan kemampuan dengan mengambil alih tugas-tugas penting",
      "Mempelajari cara kerja tim, menawarkan bantuan pada pekerjaan yang sedang mereka hadapi, dan membangun komunikasi secara bertahap",
      "Meminta atasan memperkenalkan Anda secara resmi kepada tim",
      "Mengajak anggota tim makan siang bersama",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Membangun jejaring di tim baru membutuhkan inisiatif yang menghargai cara kerja yang sudah ada. Skor 5: belajar, menawarkan bantuan nyata, dan berkomunikasi bertahap. Skor 4: membangun keakraban, tetapi belum dalam konteks pekerjaan. Skor 3: formal dan bergantung pada atasan. Skor 2: berpotensi menimbulkan resistensi. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Dalam proyek bersama, mitra dari instansi lain terlambat menyerahkan bagian pekerjaannya dua kali berturut-turut sehingga jadwal proyek terganggu. Sikap Anda adalah ...",
    options: [
      "Mengerjakan bagian mitra tersebut agar proyek tidak terlambat",
      "Melaporkan keterlambatan mitra kepada pimpinan instansinya",
      "Membicarakan kendala yang dihadapi mitra, menyepakati ulang jadwal dan titik pemantauan, serta menawarkan dukungan yang memungkinkan",
      "Mengingatkan mitra melalui pesan tertulis setiap hari",
      "Mencatat keterlambatan untuk evaluasi akhir proyek",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Kerja sama yang efektif menyelesaikan kendala bersama-sama. Skor 5: mencari tahu kendala, menyepakati ulang jadwal, dan memberi dukungan. Skor 4: menjaga komunikasi, tetapi kurang menyentuh kendala. Skor 3: proyek berjalan, tetapi tanggung jawab tidak jelas. Skor 2: eskalasi yang merusak hubungan. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Tim Anda harus memutuskan lokasi program dengan cepat. Dua anggota senior berbeda pendapat, dan masing-masing meminta dukungan Anda secara pribadi. Sikap Anda adalah ...",
    options: [
      "Mendukung anggota yang lebih senior",
      "Tidak memihak dan menyerahkan keputusan kepada ketua tim",
      "Mengusulkan agar kedua pendapat dibahas dalam rapat tim menggunakan kriteria dan data yang disepakati bersama",
      "Mendukung pendapat yang paling banyak pendukungnya",
      "Menyampaikan pendapat Anda sendiri kepada masing-masing secara pribadi",
    ],
    scores: [1, 4, 5, 2, 3],
    pembahasan:
      "Perbedaan pendapat dalam tim diselesaikan secara terbuka dan berbasis data. Skor 5: membawa perbedaan ke forum tim dengan kriteria yang disepakati. Skor 4: netral, tetapi pasif. Skor 3: berpendapat, tetapi di luar forum. Skor 2: mengikuti suara terbanyak tanpa menilai substansi. Skor 1: berdasarkan senioritas.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Anda bertanggung jawab atas program bersama dengan sebuah organisasi kemasyarakatan. Organisasi itu mulai menggunakan kegiatan program untuk mempromosikan calon legislatif tertentu. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena organisasi tersebut berjasa dalam program",
      "Menghentikan kerja sama secara sepihak",
      "Menyampaikan secara tegas kepada pengurus bahwa kegiatan program harus netral sesuai kesepakatan kerja sama, menghentikan atribut kampanye dalam kegiatan, dan melaporkan kepada atasan",
      "Ikut hadir tanpa berkomentar agar hubungan tetap baik",
      "Meminta organisasi mempromosikan semua calon secara bergantian",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Program pemerintah tidak boleh menjadi sarana kampanye, dan ASN wajib menjaga netralitas. Skor 5: menegakkan kesepakatan secara tegas, menghentikan kampanye, dan melapor. Skor 4: berupaya adil, tetapi tetap menjadikan program sarana politik. Skor 3: tegas, tetapi tanpa dialog. Skor 2: membiarkan sambil hadir. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Anda memiliki data dan pengalaman yang dibutuhkan unit lain untuk menyusun kebijakan, tetapi atasan Anda kurang suka jika unit Anda \"membantu tanpa diminta resmi\". Sikap Anda adalah ...",
    options: [
      "Tidak membantu agar tidak berselisih dengan atasan",
      "Membantu unit lain secara diam-diam",
      "Menyampaikan kepada atasan manfaat berbagi data tersebut bagi organisasi dan mengusulkan agar unit lain mengajukan permintaan resmi",
      "Menyarankan unit lain mencari data dari sumber lain",
      "Mengirimkan data tanpa sepengetahuan atasan, lalu memberitahunya kemudian",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Kerja sama antarunit perlu dibangun melalui saluran yang tepat. Skor 5: meyakinkan atasan dan menyiapkan jalur resmi. Skor 4: tidak melanggar, tetapi kurang membantu. Skor 3: membantu, tetapi tidak transparan. Skor 2: pasif. Skor 1: melangkahi atasan.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Dalam rapat lintas instansi, usulan Anda ditolak mentah-mentah oleh peserta dari instansi lain dengan nada merendahkan. Padahal Anda yakin usulan itu didukung data yang kuat. Sikap Anda adalah ...",
    options: [
      "Membalas dengan nada yang sama agar dihargai",
      "Diam dan tidak lagi mengajukan usulan dalam rapat tersebut",
      "Menanggapi dengan tenang, menanyakan bagian mana yang dianggap lemah, dan menawarkan pemaparan data lebih rinci",
      "Meminta pimpinan rapat menegur peserta tersebut",
      "Mengirimkan data pendukung kepada semua peserta setelah rapat",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Kematangan dalam berjejaring ditunjukkan dengan tetap tenang dan berfokus pada substansi. Skor 5: tenang, membuka dialog, dan menawarkan data. Skor 4: berbasis data, tetapi menunda dialog. Skor 3: bergantung pada pihak lain dan berpotensi memperuncing suasana. Skor 2: menarik diri. Skor 1: konfrontatif.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Setelah kegiatan bersama selesai, Anda menyadari bahwa kontribusi besar seorang staf honorer dari instansi mitra tidak disebut sama sekali dalam laporan dan ucapan terima kasih. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena laporan sudah dikirim",
      "Mengucapkan terima kasih secara pribadi kepada staf tersebut",
      "Mengucapkan terima kasih kepadanya, menyampaikan kontribusinya kepada atasan instansi mitra, dan memastikan namanya dicantumkan dalam laporan atau publikasi berikutnya",
      "Mencantumkan namanya pada laporan kegiatan berikutnya",
      "Menyampaikan kepada rekan-rekan bahwa staf itu sebenarnya berjasa besar",
    ],
    scores: [1, 4, 5, 3, 2],
    pembahasan:
      "Menghargai kontribusi semua pihak, tanpa memandang status kepegawaian, memperkuat hubungan kerja. Skor 5: berterima kasih, menyampaikan kepada atasannya, dan memperbaiki pengakuan formal. Skor 4: tulus, tetapi tidak formal. Skor 3: perbaikan yang terlambat. Skor 2: hanya menjadi pembicaraan. Skor 1: abai.",
  },

  // ======================================================= Sosial Budaya
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Anda memimpin tim yang anggotanya beragam suku dan agama. Menjelang hari raya salah satu agama, sebagian anggota mengajukan cuti bersamaan sehingga pekerjaan menumpuk pada anggota lain, yang kemudian mengeluh. Sikap Anda adalah ...",
    options: [
      "Menolak sebagian permohonan cuti agar beban kerja merata",
      "Menyetujui semua cuti dan meminta anggota lain memaklumi",
      "Menyetujui cuti sesuai ketentuan, menyusun pembagian tugas dan jadwal pengganti bersama tim, serta menerapkan pola saling menggantikan yang sama pada hari raya agama lainnya",
      "Meminta anggota yang cuti menyelesaikan pekerjaan sebelum berangkat",
      "Menunda pekerjaan yang tidak mendesak sampai semua anggota kembali",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Pemimpin tim yang beragam menghormati hak beribadah sambil menjaga keadilan beban kerja. Skor 5: menyetujui cuti, mengatur pengganti, dan menerapkan pola timbal balik yang adil. Skor 4: bertanggung jawab, tetapi berpotensi memberatkan. Skor 3: menghormati, tetapi tidak menyelesaikan keluhan. Skor 2: menunda pekerjaan. Skor 1: membatasi hak beribadah.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Anda bertugas di daerah yang masyarakatnya memiliki tradisi menyambut tamu dengan jamuan dan pemberian hasil bumi. Setelah selesai melakukan verifikasi bantuan di sebuah desa, kepala desa memberikan sekarung hasil panen kepada Anda. Sikap Anda adalah ...",
    options: [
      "Menerima karena menolak dapat menyinggung adat setempat",
      "Menolak dengan tegas karena pemberian tersebut merupakan gratifikasi",
      "Menghargai jamuan sewajarnya, menolak pemberian dengan santun disertai penjelasan tentang aturan bagi petugas verifikasi, dan menyarankan hasil panen dibagikan kepada warga yang membutuhkan",
      "Menerima, lalu melaporkannya sebagai gratifikasi",
      "Menerima sebagian kecil sebagai bentuk penghormatan",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Kepekaan budaya dan integritas dapat berjalan bersama. Pemberian kepada petugas yang baru memverifikasi bantuan berkaitan langsung dengan jabatannya. Skor 5: menghargai adat dalam batas wajar, menolak dengan penjelasan santun, dan memberi alternatif. Skor 4: tetap akuntabel, tetapi pemberian dari pihak yang diverifikasi sebaiknya ditolak sejak awal bila memungkinkan. Skor 3: tegas, tetapi kurang peka budaya. Skor 2 dan 1: menerima pemberian.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Seorang rekan penyandang disabilitas netra baru bergabung di unit Anda. Beberapa rekan bermaksud baik dengan selalu mengerjakan tugas-tugasnya, sehingga ia merasa tidak dianggap mampu. Sikap Anda adalah ...",
    options: [
      "Ikut membantu mengerjakan tugasnya agar ia tidak kesulitan",
      "Membiarkan karena rekan-rekan bermaksud baik",
      "Menanyakan langsung kepadanya bentuk dukungan yang ia perlukan, mengusulkan perangkat bantu yang sesuai, dan mengajak rekan lain memperlakukannya setara",
      "Mengusulkan kepada atasan agar ia diberi tugas yang lebih ringan",
      "Menyampaikan kepada rekan-rekan agar tidak lagi membantunya",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Inklusi berarti memberi akomodasi yang tepat dan memperlakukan setiap orang sebagai rekan yang setara. Skor 5: bertanya langsung, menyediakan akomodasi, dan mengubah sikap tim. Skor 4: mendukung kemandirian, tetapi tanpa akomodasi. Skor 3: tetap memandangnya kurang mampu. Skor 2: memperkuat sikap merendahkan meski bermaksud baik. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Dalam diskusi daring, sebuah komentar Anda yang bermaksud bercanda tentang makanan khas suatu daerah ditanggapi sebagai penghinaan oleh warganet dari daerah tersebut. Sikap Anda adalah ...",
    options: [
      "Menghapus komentar tanpa penjelasan",
      "Menjelaskan bahwa itu hanya candaan dan warganet terlalu sensitif",
      "Meminta maaf secara terbuka tanpa membela diri, menghapus komentar, dan lebih berhati-hati dalam bercanda tentang identitas budaya",
      "Menonaktifkan akun media sosial sementara",
      "Meminta maaf secara pribadi kepada beberapa warganet yang paling marah",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Kepekaan budaya mencakup kesediaan mengakui dampak perkataan, bukan hanya niatnya. Skor 5: meminta maaf secara terbuka, memperbaiki, dan belajar. Skor 4: meminta maaf, tetapi terbatas. Skor 3: menghentikan dampak, tetapi tanpa pengakuan. Skor 2: menghindar. Skor 1: menyalahkan pihak yang tersinggung.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Lingkungan perumahan Anda dihuni warga dari berbagai daerah. Sebagian warga mengusulkan agar kegiatan perayaan kemerdekaan hanya menampilkan kesenian dari daerah asal mayoritas warga. Sikap Anda adalah ...",
    options: [
      "Menyetujui karena mayoritas warga berasal dari daerah tersebut",
      "Tidak ikut campur dalam kepanitiaan",
      "Mengusulkan agar setiap kelompok warga dapat menampilkan kesenian daerahnya sehingga perayaan mencerminkan keberagaman",
      "Mengusulkan agar tidak ada penampilan kesenian daerah sama sekali",
      "Menampilkan kesenian daerah Anda sendiri secara terpisah",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Perayaan kebangsaan menjadi ruang merayakan keberagaman. Skor 5: membuka ruang bagi semua kelompok. Skor 4: menambah keberagaman, tetapi terpisah. Skor 3: menghindari masalah dengan menghilangkan keberagaman. Skor 2: mengikuti mayoritas. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Anda ditugaskan menyosialisasikan program imunisasi di sebuah kampung. Seorang tokoh agama setempat menolak karena meragukan kehalalan vaksin, dan banyak warga mengikuti sikapnya. Sikap Anda adalah ...",
    options: [
      "Melanjutkan imunisasi bagi warga yang bersedia saja",
      "Meminta aparat desa mewajibkan imunisasi",
      "Mengajak tokoh agama berdialog bersama tenaga kesehatan dan tokoh agama lain yang dihormatinya, dengan membawa informasi resmi tentang status kehalalan dan manfaat vaksin",
      "Membagikan brosur tentang manfaat vaksin kepada warga",
      "Menunda program sampai tokoh agama itu berubah pikiran",
    ],
    scores: [3, 1, 5, 4, 2],
    pembahasan:
      "Keberhasilan program di masyarakat religius bergantung pada kepercayaan kepada tokoh agama. Skor 5: berdialog dengan menghadirkan pihak yang dipercaya dan informasi resmi. Skor 4: informatif, tetapi kurang menyentuh sumber keraguan. Skor 3: berjalan sebagian. Skor 2: pasif. Skor 1: memaksa.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Seorang rekan dari daerah lain sering salah memahami maksud Anda karena perbedaan gaya bicara: Anda terbiasa berbicara lugas, sedangkan ia terbiasa dengan bahasa yang halus dan tidak langsung. Sikap Anda adalah ...",
    options: [
      "Meminta rekan menyesuaikan diri dengan gaya bicara Anda",
      "Mengurangi komunikasi dengan rekan tersebut",
      "Menyesuaikan cara berkomunikasi, memastikan pemahaman bersama, dan membicarakan perbedaan gaya bicara secara terbuka agar saling memahami",
      "Berkomunikasi melalui pesan tertulis saja",
      "Meminta rekan lain menjadi perantara",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Komunikasi lintas budaya menuntut kesediaan saling menyesuaikan. Skor 5: menyesuaikan diri dan membicarakan perbedaan secara terbuka. Skor 4: mengurangi salah paham, tetapi menghindari interaksi langsung. Skor 3: bergantung pada orang lain. Skor 2: menuntut pihak lain berubah. Skor 1: menghindar.",
  },

  // ======================================================= Adaptasi TIK
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 3,
    prompt:
      "Sistem informasi instansi Anda terkena serangan ransomware: berkas terenkripsi dan pelaku meminta tebusan dalam mata uang kripto. Atasan bertanya kepada Anda, sebagai pengelola TI, apakah sebaiknya tebusan dibayar agar layanan cepat pulih. Saran Anda adalah ...",
    options: [
      "Membayar tebusan karena layanan publik harus segera pulih",
      "Mencoba menegosiasikan tebusan yang lebih kecil",
      "Tidak membayar tebusan, mengisolasi sistem yang terdampak, melaporkan insiden kepada tim tanggap insiden siber berwenang, dan memulihkan layanan dari cadangan data",
      "Mematikan seluruh sistem dan menunggu instruksi lebih lanjut",
      "Memulihkan dari cadangan data tanpa melaporkan insiden agar reputasi instansi terjaga",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Membayar tebusan tidak menjamin data kembali dan mendanai kejahatan. Skor 5: isolasi, pelaporan, dan pemulihan dari cadangan. Skor 4: memulihkan layanan, tetapi menutupi insiden sehingga penanganan dan pencegahan tidak menyeluruh. Skor 3: aman, tetapi pasif. Skor 2 dan 1: melayani pelaku kejahatan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Literasi Digital",
    difficulty: 3,
    prompt:
      "Seorang warga mengunggah video yang menuduh petugas di unit Anda meminta pungutan liar. Video itu viral, tetapi setelah ditelusuri ternyata terpotong dari kejadian sebenarnya. Sikap Anda sebagai pengelola media sosial instansi adalah ...",
    options: [
      "Mengunggah tanggapan yang menyerang pengunggah video",
      "Melaporkan pengunggah ke polisi tanpa memberi klarifikasi",
      "Menyampaikan klarifikasi berbasis fakta dan bukti secara tenang, membuka saluran pengaduan bagi warga, serta tetap menindaklanjuti dengan pemeriksaan internal yang transparan",
      "Diam saja sampai berita itu mereda",
      "Mengunggah video utuh tanpa penjelasan tambahan",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Menghadapi konten viral membutuhkan klarifikasi yang tenang, transparan, dan tetap terbuka terhadap kemungkinan pelanggaran. Skor 5: klarifikasi berbasis bukti, saluran pengaduan, dan pemeriksaan internal. Skor 4: berbasis fakta, tetapi kurang komunikatif. Skor 3: pasif. Skor 2: represif. Skor 1: konfrontatif.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Anda diminta memimpin peralihan dari aplikasi lama ke aplikasi baru dalam satu bulan. Data di aplikasi lama banyak yang tidak lengkap, dan pengguna khawatir data hilang. Langkah Anda adalah ...",
    options: [
      "Memindahkan semua data apa adanya agar tepat waktu",
      "Menunda peralihan sampai seluruh data lengkap",
      "Menyusun rencana migrasi bertahap: membersihkan data prioritas, melakukan uji coba, menjalankan kedua aplikasi berdampingan sementara, dan melatih pengguna",
      "Meminta pengguna memasukkan ulang semua data di aplikasi baru",
      "Memindahkan data dan memperbaiki kekurangannya setelah aplikasi baru berjalan",
    ],
    scores: [2, 3, 5, 1, 4],
    pembahasan:
      "Transformasi digital memerlukan pengelolaan perubahan dan mutu data. Skor 5: migrasi bertahap dengan pembersihan data, uji coba, masa transisi, dan pelatihan. Skor 4: realistis, tetapi berisiko. Skor 3: aman, tetapi menghambat. Skor 2: memindahkan masalah. Skor 1: membebani pengguna.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Rekan kerja Anda menuliskan kata sandi berbagai aplikasi dinas pada kertas yang ditempel di monitor karena sulit mengingatnya. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena itu tanggung jawab rekan sendiri",
      "Mencabut kertas tersebut diam-diam",
      "Mengingatkan rekan tentang risikonya dan membantu mengatur pengelola kata sandi atau autentikasi yang disediakan instansi",
      "Melaporkan rekan kepada tim TI",
      "Menyarankan rekan memakai satu kata sandi yang sama untuk semua aplikasi",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Keamanan siber dimulai dari kebiasaan sehari-hari. Skor 5: mengingatkan dan memberi solusi yang aman. Skor 4: tepat, tetapi tanpa pendekatan langsung. Skor 3: menghilangkan risiko sementara tanpa solusi. Skor 2: abai. Skor 1: saran yang justru meningkatkan risiko.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Literasi Digital",
    difficulty: 3,
    prompt:
      "Seorang rekan menyusun laporan analisis dengan bantuan aplikasi kecerdasan artifisial. Anda menemukan bahwa beberapa data dan rujukan peraturan dalam laporan itu ternyata tidak ada. Laporan akan dibahas pimpinan besok. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena laporan bukan tanggung jawab Anda",
      "Melaporkan rekan kepada pimpinan karena memakai AI",
      "Segera memberi tahu rekan, membantu memverifikasi dan memperbaiki data serta rujukan sebelum laporan dibahas, dan mengusulkan pedoman pemeriksaan hasil AI di unit",
      "Memperbaiki laporan sendiri tanpa memberi tahu rekan",
      "Memberi tahu rekan tentang kesalahan tersebut",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "AI dapat menghasilkan data atau rujukan fiktif, sehingga verifikasi wajib dilakukan. Skor 5: memberi tahu, membantu memperbaiki tepat waktu, dan mengusulkan pedoman. Skor 4: tepat, tetapi kurang membantu. Skor 3: memperbaiki, tetapi tidak transparan. Skor 2: mempersoalkan alat, bukan kesalahannya. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Unit Anda masih menyusun rekap data bulanan secara manual dengan menyalin angka dari banyak berkas. Anda memiliki kemampuan membuat otomatisasi sederhana pada lembar kerja. Sikap Anda adalah ...",
    options: [
      "Tetap bekerja manual karena sudah terbiasa",
      "Membuat otomatisasi untuk pekerjaan Anda sendiri",
      "Membuat otomatisasi, mengujinya bersama rekan, menyusun panduan singkat, dan mengusulkannya kepada atasan untuk dipakai seluruh unit",
      "Mengusulkan kepada atasan agar unit membeli aplikasi baru",
      "Menunggu instruksi atasan untuk melakukan otomatisasi",
    ],
    scores: [1, 4, 5, 3, 2],
    pembahasan:
      "Adaptasi teknologi yang baik memberi manfaat bagi tim. Skor 5: membuat, menguji, mendokumentasikan, dan mengusulkan penerapan bersama. Skor 4: inovatif, tetapi manfaatnya terbatas. Skor 3: belum memanfaatkan kemampuan yang ada. Skor 2: pasif. Skor 1: menolak perubahan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 3,
    prompt:
      "Anda menerima tautan rapat daring dari nomor yang mengaku sebagai staf kementerian, berisi berkas aplikasi berekstensi .apk berjudul \"Undangan Rapat\". Beberapa rekan sudah membukanya dan ponselnya mulai mengirim pesan aneh. Tindakan Anda adalah ...",
    options: [
      "Membuka berkas untuk memastikan isinya",
      "Menghapus pesan dan tidak memberi tahu siapa pun",
      "Tidak membuka berkas, segera memperingatkan rekan agar tidak membukanya, meminta rekan yang terdampak memutus koneksi dan melapor kepada tim TI, serta melaporkan nomor tersebut",
      "Meminta rekan yang terdampak mengganti ponsel",
      "Memperingatkan rekan agar tidak membuka berkas tersebut",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Berkas aplikasi berkedok undangan adalah modus pembajakan ponsel. Skor 5: mencegah penyebaran, menangani yang terdampak, dan melapor. Skor 4: mencegah, tetapi tidak menangani yang terdampak. Skor 3: tidak tepat sasaran. Skor 2: membiarkan penyebaran. Skor 1: membuka diri terhadap serangan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Pimpinan meminta unit Anda membuat dasbor kinerja yang menampilkan nama pegawai dengan kinerja terendah setiap minggu kepada seluruh pegawai, dengan tujuan memotivasi. Anda khawatir hal itu mempermalukan pegawai dan memicu manipulasi data. Sikap Anda adalah ...",
    options: [
      "Membuat dasbor sesuai permintaan",
      "Menolak membuat dasbor",
      "Menyampaikan kekhawatiran secara santun dengan alternatif: dasbor kinerja tim di ruang bersama, sementara data individu hanya dapat dilihat oleh pegawai bersangkutan dan atasannya",
      "Membuat dasbor, tetapi menyamarkan nama dengan inisial",
      "Membuat dasbor dan menunggu umpan balik pegawai",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Pemanfaatan teknologi perlu mempertimbangkan dampak terhadap martabat pegawai dan kualitas data. Skor 5: memberi masukan dengan alternatif yang tetap memenuhi tujuan pimpinan. Skor 4: mengurangi dampak, tetapi belum menyelesaikan masalah. Skor 3: menunggu masalah muncul. Skor 2: patuh tanpa pertimbangan. Skor 1: menolak tanpa solusi.",
  },

  // ======================================================= Profesionalisme
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Atasan memerintahkan Anda menandatangani berita acara serah terima barang, padahal barang belum diterima seluruhnya. Atasan beralasan anggaran harus terserap sebelum akhir tahun. Sikap Anda adalah ...",
    options: [
      "Menandatangani karena itu perintah atasan",
      "Menandatangani dengan catatan kecil bahwa barang belum lengkap",
      "Menolak menandatangani sebelum barang diterima lengkap, menjelaskan risikonya secara santun kepada atasan, dan mengusulkan mekanisme yang sah",
      "Menolak, lalu melaporkan atasan kepada inspektorat tanpa berbicara dengannya",
      "Meminta rekan lain yang menandatangani",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "Berita acara harus sesuai fakta; menandatangani dokumen yang tidak benar dapat menimbulkan kerugian negara. Skor 5: menolak, menjelaskan risikonya, dan mengusulkan jalan keluar yang sah. Skor 4: tegas, tetapi melewatkan komunikasi. Skor 3: tetap ikut menandatangani dokumen yang tidak sesuai. Skor 2: melempar risiko kepada rekan. Skor 1: patuh pada perintah yang keliru.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda mendapat tugas tambahan dari pimpinan yang lebih tinggi daripada atasan langsung Anda, dan tugas itu bertabrakan dengan tenggat dari atasan langsung. Sikap Anda adalah ...",
    options: [
      "Mendahulukan tugas dari pimpinan yang lebih tinggi tanpa memberi tahu atasan langsung",
      "Mendahulukan tugas atasan langsung dan menunda tugas pimpinan",
      "Menyampaikan kedua tugas kepada atasan langsung untuk menyepakati prioritas, lalu mengomunikasikan perkiraan waktu kepada pimpinan",
      "Mengerjakan keduanya dengan lembur tanpa membicarakannya",
      "Menolak tugas tambahan karena sudah memiliki tugas lain",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Profesionalisme mencakup pengelolaan prioritas dan komunikasi dalam rantai komando. Skor 5: berkoordinasi dengan atasan langsung dan mengomunikasikan waktu kepada pimpinan. Skor 4: bertanggung jawab, tetapi tanpa koordinasi. Skor 3: sepihak. Skor 2: melewati atasan langsung. Skor 1: menolak tugas.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda menjadi anggota panitia seleksi pegawai. Seorang teman lama meminta bocoran tema wawancara untuk adiknya yang menjadi peserta, dengan alasan \"sekadar gambaran umum\". Sikap Anda adalah ...",
    options: [
      "Memberikan gambaran umum karena tidak menyebut soal secara langsung",
      "Menyarankan adiknya membaca materi seleksi yang diumumkan secara resmi",
      "Menolak dengan santun, menjelaskan kewajiban menjaga kerahasiaan seleksi, menyatakan adanya hubungan dengan peserta kepada ketua panitia, dan tidak menilai peserta tersebut",
      "Menolak permintaan tersebut",
      "Mengarahkan teman menghubungi anggota panitia lain",
    ],
    scores: [1, 4, 5, 3, 2],
    pembahasan:
      "Kerahasiaan seleksi dan penghindaran konflik kepentingan adalah bagian dari profesionalisme. Skor 5: menolak, menjelaskan, mengungkapkan hubungan, dan menarik diri dari penilaian. Skor 4: tidak membocorkan dan memberi arahan sah, tetapi konflik kepentingan belum dinyatakan. Skor 3: menolak tanpa langkah lanjutan. Skor 2: membuka jalan kebocoran lewat pihak lain. Skor 1: membocorkan informasi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda baru saja menyelesaikan pelatihan yang dibiayai kantor. Materinya sangat bermanfaat bagi pekerjaan tim, tetapi rekan-rekan tidak berkesempatan mengikutinya. Sikap Anda adalah ...",
    options: [
      "Menyimpan materi untuk keperluan Anda sendiri",
      "Mengirimkan berkas materi kepada rekan-rekan",
      "Menerapkan hasil pelatihan dalam pekerjaan dan menyelenggarakan sesi berbagi pengetahuan bagi tim",
      "Menunggu diminta berbagi oleh atasan",
      "Menceritakan pengalaman pelatihan secara singkat dalam rapat",
    ],
    scores: [1, 4, 5, 2, 3],
    pembahasan:
      "Pengembangan diri yang dibiayai organisasi semestinya memberi manfaat bagi organisasi. Skor 5: menerapkan dan menularkan pengetahuan. Skor 4: berbagi, tetapi kurang mendalam. Skor 3: sekilas. Skor 2: pasif. Skor 1: individualis.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Hasil evaluasi menunjukkan program yang Anda rancang tidak mencapai sasaran, sementara Anda yakin penyebab utamanya adalah anggaran yang dipotong di tengah jalan. Dalam rapat evaluasi, sikap Anda adalah ...",
    options: [
      "Menegaskan bahwa kegagalan sepenuhnya disebabkan pemotongan anggaran",
      "Diam dan menerima penilaian apa adanya",
      "Mengakui kelemahan rancangan yang memang ada, memaparkan data dampak pemotongan anggaran secara objektif, dan mengusulkan perbaikan untuk periode berikutnya",
      "Mengusulkan agar program dihentikan",
      "Meminta waktu tambahan untuk membuktikan program berhasil",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Profesionalisme berarti objektif terhadap kinerja sendiri dan berorientasi pada perbaikan. Skor 5: mengakui kelemahan, menyampaikan data secara objektif, dan mengusulkan perbaikan. Skor 4: optimis, tetapi tanpa refleksi. Skor 3: menyerah. Skor 2: defensif. Skor 1: pasif.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda mengetahui sebuah kebijakan baru akan diumumkan minggu depan dan berpotensi menaikkan harga tanah di suatu wilayah. Kerabat Anda bertanya apakah sebaiknya ia membeli tanah di wilayah itu sekarang. Sikap Anda adalah ...",
    options: [
      "Menyarankan kerabat segera membeli tanah",
      "Memberikan petunjuk secara tersirat tanpa menyebut kebijakan",
      "Tidak memberikan informasi atau saran apa pun yang bersumber dari rencana kebijakan yang belum diumumkan, dan menjelaskan bahwa Anda wajib menjaga kerahasiaan informasi jabatan",
      "Menyarankan kerabat menunggu pengumuman resmi tanpa penjelasan",
      "Menyarankan kerabat bertanya kepada agen properti",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Menyalahgunakan informasi jabatan yang belum dipublikasikan untuk keuntungan pribadi atau keluarga melanggar kode etik. Skor 5: menjaga kerahasiaan dan menjelaskan alasannya. Skor 4: tidak membocorkan, tetapi kurang tegas dan masih bisa dibaca sebagai isyarat. Skor 3: mengalihkan. Skor 2 dan 1: membocorkan informasi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Pada hari kerja, Anda mendapat kabar anak Anda sakit dan harus dibawa ke dokter, padahal siang itu Anda dijadwalkan menjadi pemateri rapat. Sikap Anda adalah ...",
    options: [
      "Tetap memberi materi dan meminta tetangga membawa anak ke dokter",
      "Pulang tanpa memberi tahu siapa pun",
      "Segera memberi tahu atasan, menyerahkan bahan paparan beserta catatannya kepada rekan yang memahami materi, dan mengusulkan sesi tanya jawab susulan bila diperlukan",
      "Meminta rapat dibatalkan",
      "Memberi tahu atasan dan meminta izin pulang",
    ],
    scores: [3, 1, 5, 2, 4],
    pembahasan:
      "Profesionalisme termasuk mengelola keadaan darurat pribadi tanpa menelantarkan tanggung jawab. Skor 5: berkomunikasi, mengatur pengganti, dan menyiapkan tindak lanjut. Skor 4: komunikatif, tetapi tanpa pengaturan pengganti. Skor 3: bertanggung jawab pada pekerjaan, tetapi mengabaikan kebutuhan keluarga yang mendesak. Skor 2: mengganggu banyak pihak. Skor 1: tidak bertanggung jawab.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Menjelang pemilu, atasan Anda meminta Anda mendata pegawai yang menghadiri kegiatan kampanye pasangan calon tertentu, dengan alasan \"untuk keperluan pembinaan\". Anda menduga data itu akan dipakai untuk menekan pegawai. Sikap Anda adalah ...",
    options: [
      "Mendata sesuai perintah",
      "Mendata, tetapi tidak menyerahkan datanya",
      "Menanyakan dasar dan tujuan pendataan, mengingatkan dengan santun bahwa penanganan dugaan pelanggaran netralitas memiliki mekanisme resmi, dan menolak bila pendataan tidak sesuai ketentuan",
      "Menolak tanpa penjelasan",
      "Melaporkan atasan kepada pengawas pemilu tanpa klarifikasi",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Netralitas ASN juga berarti tidak menjadi alat tekanan politik. Skor 5: klarifikasi, mengingatkan mekanisme resmi, dan menolak bila tidak sesuai. Skor 4: menolak, tetapi tanpa komunikasi. Skor 3: langsung eskalasi tanpa klarifikasi. Skor 2: tetap terlibat. Skor 1: patuh pada perintah yang berpotensi menyalahgunakan wewenang.",
  },

  // ======================================================= Anti Radikalisme
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Seorang rekan kerja yang dikenal ramah belakangan mulai menolak bersalaman dengan rekan berbeda agama, menyebut upacara bendera sebagai syirik, dan menghabiskan waktu di forum daring tertutup. Sikap Anda adalah ...",
    options: [
      "Menjauhinya agar tidak ikut terpengaruh",
      "Langsung melaporkannya sebagai teroris kepada aparat",
      "Tetap menjalin pertemanan, mengajaknya berdialog secara personal, menyampaikan pengamatan kepada atasan atau pembina pegawai agar mendapat pendampingan, dan melapor kepada pihak berwenang bila muncul tanda kekerasan",
      "Mengajaknya berdebat tentang ajaran agama di depan rekan-rekan",
      "Membiarkan karena itu urusan keyakinan pribadi",
    ],
    scores: [3, 2, 5, 4, 1],
    pembahasan:
      "Gejala awal paparan paham radikal perlu ditangani dengan merangkul, bukan mengucilkan. Skor 5: tetap dekat, berdialog, melibatkan pembina, dan waspada terhadap tanda kekerasan. Skor 4: peduli, tetapi konfrontatif di depan umum. Skor 3: menjauhi sehingga yang bersangkutan makin terisolasi. Skor 2: tuduhan berlebihan tanpa dasar. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Seorang mahasiswa yang Anda bimbing dalam program magang mengirim pesan berisi kekaguman terhadap kelompok yang melakukan aksi teror dan bertanya bagaimana cara \"bergabung dengan perjuangan mereka\". Sikap Anda adalah ...",
    options: [
      "Memutus komunikasi dengan mahasiswa tersebut",
      "Menegurnya dengan keras dan mengancam mengeluarkannya dari program magang",
      "Mengajaknya berdialog untuk memahami latar belakangnya, menjelaskan bahaya dan dampak terorisme, berkoordinasi dengan kampus, dan melaporkan kepada pihak berwenang karena ada indikasi niat bergabung",
      "Menyarankan ia membaca buku tentang toleransi",
      "Melaporkan kepada kampus saja",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Pernyataan niat bergabung dengan kelompok teror adalah tanda bahaya yang memerlukan penanganan serius dan merangkul. Skor 5: dialog, edukasi, koordinasi dengan kampus, dan pelaporan kepada pihak berwenang. Skor 4: melibatkan pihak terkait, tetapi belum memadai mengingat indikasi niat bergabung. Skor 3: terlalu ringan. Skor 2: represif sehingga mahasiswa makin menjauh. Skor 1: memutus kesempatan pencegahan.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Di sebuah aplikasi video pendek, beredar konten bergaya lucu yang menyisipkan simbol kelompok teror dan narasi bahwa demokrasi bertentangan dengan agama. Konten itu digemari remaja di lingkungan Anda. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena hanya hiburan",
      "Membagikan ulang konten dengan keterangan \"hati-hati, ini propaganda\"",
      "Melaporkan konten ke platform, lalu bersama tokoh pemuda dan sekolah menyelenggarakan kegiatan literasi digital yang mengajak remaja mengenali propaganda dan membuat konten tandingan yang positif",
      "Melaporkan konten ke platform",
      "Melarang remaja di lingkungan Anda memakai aplikasi tersebut",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Propaganda radikal kini dikemas dalam format populer, sehingga pencegahan perlu menjangkau remaja dengan cara yang dekat dengan mereka. Skor 5: melapor dan membangun literasi serta narasi tandingan bersama komunitas. Skor 4: tepat, tetapi belum menyentuh remaja yang sudah terpapar. Skor 3: pembatasan yang sulit diterapkan. Skor 2: ikut menyebarkan. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Anda diminta menjadi narasumber dalam forum pemuda lintas agama. Seorang peserta menyatakan bahwa negara tidak memberi keadilan kepada kelompoknya sehingga kekerasan \"bisa dimaklumi\". Sikap Anda adalah ...",
    options: [
      "Menghentikan pembicaraan peserta tersebut",
      "Membenarkan sebagian pendapatnya agar forum tidak memanas",
      "Mendengarkan keluhannya dengan empati, mengakui bahwa ketidakadilan perlu diperjuangkan, lalu menjelaskan bahwa kekerasan tidak dapat dibenarkan dan menunjukkan saluran perjuangan yang sah",
      "Menyatakan bahwa pendapatnya salah tanpa penjelasan",
      "Mengalihkan pembahasan ke topik lain",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Narasi ketidakadilan sering dimanfaatkan untuk membenarkan kekerasan. Respons terbaik memvalidasi perasaan tanpa membenarkan kekerasan. Skor 5: empati, penegasan penolakan kekerasan, dan saluran yang sah. Skor 4: menghindari konflik, tetapi kehilangan momen edukasi. Skor 3: tegas, tetapi tidak meyakinkan. Skor 2: membungkam. Skor 1: memberi ruang pembenaran kekerasan.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Sebuah yayasan yang menawarkan bantuan pendidikan gratis di desa binaan Anda ternyata mewajibkan anak-anak mengikuti kegiatan malam yang tertutup bagi orang tua dan mengajarkan penolakan terhadap Pancasila. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena yayasan membantu pendidikan anak-anak",
      "Mengusir pengurus yayasan dari desa bersama warga",
      "Mengumpulkan informasi, berkoordinasi dengan pemerintah desa, dinas pendidikan, dan pihak berwenang untuk menelusuri legalitas serta kegiatan yayasan, sambil menyiapkan alternatif bantuan pendidikan bagi anak-anak",
      "Melarang anak-anak mengikuti kegiatan yayasan",
      "Melaporkan yayasan kepada pihak berwenang",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Penyebaran paham anti-Pancasila melalui bantuan pendidikan perlu ditangani melalui jalur resmi tanpa menelantarkan kebutuhan pendidikan anak. Skor 5: menelusuri melalui pihak berwenang dan menyiapkan alternatif. Skor 4: melapor, tetapi belum memperhatikan kebutuhan anak. Skor 3: melindungi anak, tetapi tanpa penanganan sistemik. Skor 2: main hakim sendiri. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Di kantor Anda, beberapa pegawai membentuk kelompok kajian yang mulai mengharuskan anggotanya hanya bergaul dengan sesama anggota dan menganggap pegawai lain \"tidak sejalan\". Sikap Anda adalah ...",
    options: [
      "Ikut bergabung agar tidak dikucilkan",
      "Membiarkan karena kegiatan kajian adalah hak pegawai",
      "Menyampaikan kekhawatiran tentang sikap eksklusif tersebut kepada pembina kegiatan keagamaan atau atasan, dan tetap menjalin hubungan baik dengan anggota kelompok",
      "Menyindir kelompok itu di grup percakapan kantor",
      "Mengajak rekan-rekan mengucilkan anggota kelompok tersebut",
    ],
    scores: [2, 3, 5, 4, 1],
    pembahasan:
      "Sikap eksklusif yang memisahkan diri dan memandang orang lain sebagai \"bukan bagian\" dapat menjadi gejala awal intoleransi. Skor 5: menyampaikan kepada pembina sambil tetap merangkul. Skor 4: bersuara, tetapi dengan cara yang tidak membangun. Skor 3: abai. Skor 2: ikut terbawa. Skor 1: membalas eksklusivitas dengan pengucilan.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Setelah terjadi aksi teror di kota lain, sebagian warga di lingkungan Anda mulai mencurigai dan menolak keluarga yang berpakaian mirip dengan pelaku. Sikap Anda adalah ...",
    options: [
      "Ikut waspada terhadap keluarga tersebut",
      "Diam agar tidak dianggap membela",
      "Mengingatkan warga bahwa terorisme tidak identik dengan agama atau cara berpakaian tertentu, mengajak tokoh agama dan pengurus lingkungan menjaga kerukunan, serta tetap bersikap ramah kepada keluarga tersebut",
      "Menyarankan keluarga tersebut mengubah cara berpakaian agar aman",
      "Bersikap ramah kepada keluarga tersebut secara pribadi",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Mencegah radikalisme juga berarti mencegah stigma yang memecah belah dan dapat menyuburkan radikalisasi. Skor 5: meluruskan pemahaman warga, melibatkan tokoh, dan merangkul keluarga. Skor 4: baik, tetapi terbatas. Skor 3: membebani korban stigma. Skor 2: membiarkan diskriminasi. Skor 1: ikut menstigma.",
  },
]

export const TKP_QUESTIONS: SeedTKP[] = balanceBestPosition(RAW_TKP)
