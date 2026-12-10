import { balanceBestPosition } from "../seed-tkp"
import type { SeedTKP } from "../types"

/**
 * Paket 2 — 45 soal HOTS Tes Karakteristik Pribadi (TKP), kisi-kisi SKD CPNS 2026:
 * Pelayanan Publik 8 · Jejaring Kerja 7 · Sosial Budaya 7 · Profesionalisme 8
 * · Anti Radikalisme 7 · Adaptasi terhadap Perkembangan TIK 8.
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
      "Seorang warga datang dari pulau seberang untuk mengurus akta kelahiran anaknya, tetapi lupa membawa fotokopi kartu keluarga. Padahal, data kartu keluarga sebenarnya dapat dicek langsung di sistem kependudukan. Sikap Anda adalah ...",
    options: [
      "Menolak berkas dan meminta warga kembali membawa fotokopi kartu keluarga",
      "Memeriksa data kartu keluarga di sistem sesuai ketentuan, lalu memproses permohonan tanpa membebani warga",
      "Meminta warga mencari tempat fotokopi terdekat lalu kembali mengantre",
      "Menyarankan warga menitipkan berkas kepada kenalan di kota agar diurus kemudian",
      "Menerima berkas tidak lengkap itu dan memprosesnya tanpa pemeriksaan apa pun",
    ],
    scores: [2, 5, 4, 3, 1],
    pembahasan:
      "Pelayanan publik seharusnya memanfaatkan data yang sudah dimiliki pemerintah agar warga tidak dibebani syarat berulang. Skor 5: memverifikasi lewat sistem sesuai ketentuan dan menuntaskan layanan. Skor 4: tetap melayani, tetapi membebani warga. Skor 3: menunda melalui perantara. Skor 2: menolak secara kaku. Skor 1: memproses tanpa verifikasi (melanggar prosedur).",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Sebuah video yang menuduh Anda bersikap ketus kepada pemohon viral di media sosial. Video itu hanya memotong bagian ketika Anda menolak permintaan pemohon untuk melewati antrean. Tindakan Anda adalah ...",
    options: [
      "Membalas komentar warganet satu per satu dengan akun pribadi",
      "Melaporkan pengunggah video ke polisi atas pencemaran nama baik",
      "Melaporkan kejadian kepada atasan dan humas, memberi kronologi lengkap untuk klarifikasi resmi, serta mengevaluasi cara Anda berkomunikasi",
      "Mendiamkan saja karena nanti juga akan dilupakan orang",
      "Meminta maaf secara terbuka walaupun merasa tidak bersalah agar masalah cepat selesai",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Skor 5: menempuh klarifikasi lewat saluran resmi instansi sambil tetap introspeksi atas cara berkomunikasi. Skor 4: meredakan masalah, tetapi tanpa klarifikasi fakta. Skor 3: pasif. Skor 2: reaktif dan berisiko memperkeruh suasana. Skor 1: langsung menempuh jalur pidana tanpa klarifikasi.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang pejabat daerah datang ke loket Anda dan meminta dilayani lebih dahulu tanpa mengambil nomor antrean. Warga lain sudah menunggu lebih dari satu jam. Sikap Anda adalah ...",
    options: [
      "Langsung melayaninya karena ia pejabat",
      "Dengan sopan menjelaskan bahwa layanan diberikan sesuai urutan antrean dan mempersilakannya mengambil nomor",
      "Melayaninya diam-diam setelah jam layanan berakhir",
      "Menolaknya dengan keras di depan warga lain",
      "Meminta atasan yang memutuskan",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Asas pelayanan publik adalah persamaan perlakuan dan tidak diskriminatif. Skor 5: tegas tetapi santun dalam menegakkan aturan. Skor 4: melempar keputusan meskipun tidak melanggar aturan. Skor 3: benar secara aturan, tetapi caranya tidak santun. Skor 2: memberi keistimewaan secara tersembunyi. Skor 1: memberi keistimewaan secara terbuka.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Seorang warga lanjut usia hanya lancar berbahasa daerah dan tampak bingung dengan penjelasan Anda tentang syarat layanan. Anda sedikit memahami bahasa daerah tersebut. Tindakan Anda adalah ...",
    options: [
      "Meminta warga datang lagi bersama anggota keluarga yang lancar berbahasa Indonesia",
      "Mengulang penjelasan dalam bahasa Indonesia dengan suara lebih keras",
      "Memberikan brosur persyaratan dan mempersilakan warga membacanya sendiri",
      "Menjelaskan dengan bahasa daerah yang Anda pahami, dibantu gambar atau contoh berkas, dan meminta bantuan rekan yang lebih fasih bila perlu",
      "Melayani warga berikutnya terlebih dahulu sambil menunggu warga tersebut paham",
    ],
    scores: [3, 2, 4, 5, 1],
    pembahasan:
      "Skor 5: menyesuaikan cara berkomunikasi dengan kebutuhan warga dan memanfaatkan dukungan rekan. Skor 4: memberi informasi, tetapi kurang efektif bagi warga tersebut. Skor 3: menunda layanan. Skor 2: tidak menyesuaikan diri. Skor 1: mengabaikan warga.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 2,
    prompt:
      "Di tengah antrean panjang, seorang ibu yang menggendong bayi demam meminta agar urusannya dipercepat. Beberapa warga lain terlihat keberatan. Sikap Anda adalah ...",
    options: [
      "Meminta ibu itu tetap mengantre agar adil",
      "Memprioritaskan ibu tersebut sesuai ketentuan layanan bagi kelompok rentan sambil menjelaskan alasannya kepada warga lain",
      "Memintanya pulang dan datang kembali saat bayinya sudah sehat",
      "Mempersilakannya meminta izin kepada setiap warga di antrean",
      "Melayaninya lebih dahulu tanpa memberi penjelasan apa pun kepada warga lain",
    ],
    scores: [2, 5, 1, 3, 4],
    pembahasan:
      "Ibu dengan bayi termasuk kelompok rentan yang berhak mendapat perlakuan khusus. Skor 5: memberi prioritas sesuai aturan dan menjaga rasa keadilan warga lain melalui penjelasan. Skor 4: tepat sasaran, tetapi berpotensi menimbulkan kecemburuan. Skor 3: membebani ibu. Skor 2: kaku. Skor 1: menolak layanan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Sistem pendaftaran daring mengalami gangguan sejak pagi sehingga banyak warga datang langsung ke kantor dan meminta pendaftaran diproses manual. Belum ada arahan resmi tentang prosedur darurat. Tindakan Anda adalah ...",
    options: [
      "Menolak semua warga sampai sistem kembali normal",
      "Memproses secara manual tanpa pencatatan agar cepat",
      "Mencatat data warga secara tertib, meminta arahan atasan tentang prosedur darurat, dan memberi kepastian kapan data akan diproses",
      "Meminta warga memantau media sosial instansi untuk informasi selanjutnya",
      "Melaporkan gangguan kepada bagian TI lalu kembali ke pekerjaan lain",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Skor 5: menjaga layanan tetap berjalan secara tertib dan akuntabel sambil berkoordinasi dengan atasan. Skor 4: melaporkan masalah, tetapi warga tidak terlayani. Skor 3: memberi arahan informasi saja. Skor 2: melayani tanpa akuntabilitas. Skor 1: menolak layanan.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 3,
    prompt:
      "Anda mengetahui seorang rekan loket meminta \"uang administrasi\" kepada pemohon, padahal layanan tersebut gratis. Rekan itu senior dan cukup dekat dengan Anda. Sikap Anda adalah ...",
    options: [
      "Mengingatkan rekan tersebut dan melaporkan praktik itu melalui saluran pengaduan resmi bila terus berlanjut",
      "Membiarkannya karena bukan urusan Anda",
      "Ikut menerima bagian agar tidak dikucilkan",
      "Menegurnya dengan keras di depan pemohon",
      "Memasang pengumuman \"layanan gratis\" di loket tanpa berbicara kepada rekan tersebut",
    ],
    scores: [5, 2, 1, 3, 4],
    pembahasan:
      "Pungutan liar merusak kepercayaan publik. Skor 5: menegur secara pribadi lalu menempuh jalur resmi bila perlu. Skor 4: langkah pencegahan yang tepat, tetapi tidak menyentuh pelaku. Skor 3: benar secara substansi, tetapi caranya mempermalukan. Skor 2: membiarkan. Skor 1: terlibat dalam pelanggaran.",
  },
  {
    subtes: "TKP",
    topic: "Pelayanan Publik",
    difficulty: 1,
    prompt:
      "Seorang warga bertanya tentang prosedur pengajuan bantuan usaha mikro, padahal layanan itu dikelola dinas lain, bukan unit Anda. Sikap Anda adalah ...",
    options: [
      "Menjawab bahwa itu bukan urusan unit Anda",
      "Memberi informasi sebatas yang Anda ketahui walaupun belum pasti benar",
      "Menyarankan warga mencari informasinya di internet",
      "Mengarahkan warga ke dinas yang tepat, lengkap dengan alamat atau kontak layanannya, dan memastikan warga paham langkah berikutnya",
      "Meminta warga menunggu sampai Anda selesai melayani warga lain",
    ],
    scores: [1, 3, 2, 5, 4],
    pembahasan:
      "Skor 5: tidak melempar warga begitu saja, tetapi memberi rujukan yang jelas dan dapat ditindaklanjuti. Skor 4: bersedia membantu, tetapi menunda. Skor 3: membantu, tetapi berisiko memberi informasi keliru. Skor 2: kurang peduli. Skor 1: menolak.",
  },
  // ======================================================= Jejaring Kerja
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Program pengelolaan sampah di wilayah Anda membutuhkan dukungan sebuah komunitas lingkungan yang dikenal sangat kritis terhadap pemerintah. Sebagian rekan menyarankan agar komunitas itu tidak dilibatkan. Sikap Anda adalah ...",
    options: [
      "Mengikuti saran rekan agar program berjalan tanpa hambatan",
      "Mengundang komunitas itu berdialog, mendengar kritiknya, dan mengajaknya menjadi mitra dengan peran yang jelas",
      "Melibatkan komunitas itu hanya bila mereka berjanji tidak mengkritik",
      "Melibatkan komunitas lain yang lebih mendukung pemerintah",
      "Menyerahkan keputusan sepenuhnya kepada atasan",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Kritik dapat menjadi masukan berharga, dan komunitas yang kritis biasanya memiliki keahlian serta jejaring yang kuat. Skor 5: membangun kemitraan yang terbuka. Skor 4: tidak menolak, tetapi pasif. Skor 3: tetap berjejaring, tetapi selektif secara politis. Skor 2: bermitra dengan syarat yang membungkam. Skor 1: menutup diri.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Rekan dari instansi lain meminta data penerima bantuan yang dikelola unit Anda untuk program bersama. Data itu memuat informasi pribadi, sedangkan perjanjian berbagi data antarinstansi belum ditandatangani. Tindakan Anda adalah ...",
    options: [
      "Langsung mengirim data lengkap karena untuk kepentingan program pemerintah",
      "Menolak permintaan itu tanpa penjelasan",
      "Mengirim sebagian data melalui aplikasi pesan pribadi",
      "Menjelaskan perlunya dasar hukum berbagi data, membantu mempercepat penyusunan perjanjian, dan sementara memberikan data agregat yang tidak memuat identitas",
      "Meminta rekan tersebut mengajukan permintaan langsung kepada pimpinan",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Kolaborasi harus tetap patuh pada pelindungan data pribadi. Skor 5: menjaga aturan sekaligus menjaga kerja sama tetap berjalan. Skor 4: prosedural, tetapi kurang membantu. Skor 3: tampak membantu, tetapi melalui saluran yang tidak aman. Skor 2: menutup kerja sama. Skor 1: melanggar pelindungan data.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Anda baru bergabung dengan tim yang anggotanya sudah lama akrab. Dalam beberapa rapat, pendapat Anda seolah tidak didengar. Sikap Anda adalah ...",
    options: [
      "Diam saja dalam rapat berikutnya",
      "Meminta pindah ke tim lain",
      "Membangun hubungan dengan anggota tim di luar rapat, memahami cara kerja mereka, dan menyampaikan usulan dengan data yang kuat",
      "Mengadukan sikap tim kepada atasan",
      "Menyampaikan pendapat dengan lebih keras agar didengar",
    ],
    scores: [2, 1, 5, 4, 3],
    pembahasan:
      "Skor 5: proaktif membangun kepercayaan dan memperkuat kualitas usulan. Skor 4: mencari jalan keluar, tetapi melalui eskalasi. Skor 3: berusaha didengar, tetapi caranya kurang tepat. Skor 2: pasif. Skor 1: menghindar.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Dalam tim Anda, pegawai senior terbiasa dengan berkas cetak, sedangkan pegawai muda ingin semua dikerjakan melalui aplikasi daring. Perbedaan ini mulai memicu gesekan. Sebagai anggota tim, sikap Anda adalah ...",
    options: [
      "Mendukung pegawai muda karena cara digital lebih modern",
      "Mendukung pegawai senior karena lebih berpengalaman",
      "Mengusulkan cara kerja bersama yang memanfaatkan pengalaman senior dan keterampilan digital pegawai muda, termasuk saling mendampingi",
      "Tidak ikut campur dan bekerja dengan cara sendiri",
      "Meminta atasan membuat aturan tegas yang harus diikuti semua orang",
    ],
    scores: [3, 2, 5, 1, 4],
    pembahasan:
      "Skor 5: menjembatani perbedaan sehingga kekuatan kedua kelompok dimanfaatkan. Skor 4: solusi lewat aturan, tetapi kurang membangun kerja sama. Skor 3: berpihak pada cara yang lebih efisien, tetapi memecah tim. Skor 2: berpihak tanpa solusi. Skor 1: mengabaikan masalah tim.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 1,
    prompt:
      "Anda diundang mengikuti forum jejaring profesi lintas instansi yang diadakan sebulan sekali di luar jam kerja. Sikap Anda adalah ...",
    options: [
      "Menolak karena kegiatan di luar jam kerja tidak wajib",
      "Hadir sesekali bila tidak ada acara lain",
      "Hadir hanya bila mendapat uang transport",
      "Aktif hadir, berbagi pengalaman, dan memanfaatkan jejaring itu untuk meningkatkan kualitas kerja",
      "Hadir untuk mencari peluang pindah ke instansi lain",
    ],
    scores: [1, 4, 2, 5, 3],
    pembahasan:
      "Skor 5: memanfaatkan jejaring secara aktif untuk pengembangan diri dan organisasi. Skor 4: terbuka, tetapi kurang berkomitmen. Skor 3: berjejaring untuk kepentingan pribadi. Skor 2: bersikap transaksional. Skor 1: menutup diri.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 3,
    prompt:
      "Sebuah perusahaan ingin mendanai program CSR di unit Anda, tetapi meminta logo perusahaan ditampilkan sangat besar dan meminta \"kemudahan\" saat mengurus izin usahanya di instansi Anda. Sikap Anda adalah ...",
    options: [
      "Menerima semua syarat karena program sangat membutuhkan dana",
      "Menolak kerja sama dengan perusahaan mana pun",
      "Menerima dana tanpa memberi tahu atasan",
      "Menerima kemitraan dengan ketentuan yang wajar, menolak permintaan kemudahan izin, dan menuangkan kesepakatan secara transparan",
      "Meminta perusahaan menurunkan nilai bantuan agar tidak ada permintaan tambahan",
    ],
    scores: [1, 3, 2, 5, 4],
    pembahasan:
      "Kemitraan dengan swasta boleh dilakukan selama transparan dan bebas konflik kepentingan. Skor 5: menjaga kemitraan sekaligus integritas. Skor 4: berhati-hati, tetapi tidak menyentuh akar masalah. Skor 3: aman, tetapi kehilangan peluang kolaborasi. Skor 2: tidak transparan. Skor 1: menukar kewenangan dengan dana.",
  },
  {
    subtes: "TKP",
    topic: "Jejaring Kerja",
    difficulty: 2,
    prompt:
      "Sebagai ketua tim, Anda melihat dua anggota tim berselisih sehingga pekerjaan mereka saling menunggu dan tenggat proyek terancam. Tindakan Anda adalah ...",
    options: [
      "Mempertemukan keduanya, mendengar sudut pandang masing-masing, lalu menyepakati pembagian tugas dan cara berkomunikasi",
      "Memindahkan salah satu anggota ke tim lain",
      "Mengerjakan sendiri bagian yang tertunda",
      "Membiarkan mereka menyelesaikan masalahnya sendiri",
      "Melaporkan keduanya kepada atasan agar diberi teguran",
    ],
    scores: [5, 3, 4, 1, 2],
    pembahasan:
      "Skor 5: mengelola konflik secara langsung dan konstruktif sebagai pemimpin tim. Skor 4: menyelamatkan tenggat, tetapi konflik tidak selesai. Skor 3: solusi struktural tanpa penyelesaian masalah. Skor 2: eskalasi yang belum perlu. Skor 1: abai.",
  },
  // ======================================================= Sosial Budaya
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 1,
    prompt:
      "Di daerah penempatan, warga punya tradisi makan bersama secara lesehan yang berlangsung berjam-jam setiap selesai kerja bakti. Anda tidak terbiasa dengan tradisi itu. Sikap Anda adalah ...",
    options: [
      "Ikut serta dengan senang hati sambil memanfaatkannya untuk mengenal warga lebih dekat",
      "Hadir sebentar lalu pamit dengan alasan ada pekerjaan",
      "Tidak hadir karena bukan kebiasaan Anda",
      "Mengusulkan agar acara diganti dengan makan prasmanan yang lebih singkat",
      "Hadir, tetapi sibuk dengan ponsel",
    ],
    scores: [5, 4, 1, 3, 2],
    pembahasan:
      "Skor 5: beradaptasi dan memanfaatkan tradisi untuk membangun kedekatan sosial. Skor 4: menghargai meskipun belum sepenuhnya terlibat. Skor 3: mencoba mengubah tradisi setempat. Skor 2: hadir tetapi tidak menghargai. Skor 1: menutup diri.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Rekan kerja Anda yang berbeda agama meminta bertukar jadwal piket karena hari raya keagamaannya jatuh pada jadwal piketnya. Anda sebenarnya punya rencana pribadi pada hari itu. Sikap Anda adalah ...",
    options: [
      "Menolak karena jadwal sudah ditetapkan",
      "Menyarankannya meminta tolong kepada rekan lain",
      "Bersedia bertukar jadwal dan menyesuaikan rencana pribadi Anda",
      "Bersedia bertukar asalkan ia menggantikan dua jadwal Anda",
      "Mempertimbangkan dan mencari rekan lain yang bisa membantu bila Anda benar-benar tidak dapat mengubah rencana",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Skor 5: menunjukkan toleransi dan kepedulian dengan mengutamakan kebutuhan ibadah rekan. Skor 4: tetap berupaya membantu. Skor 3: melempar kepada orang lain. Skor 2: bersifat transaksional. Skor 1: tidak toleran.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Anda ditugaskan menjalankan program pertanian di sebuah desa. Warga cenderung curiga terhadap pendatang dan enggan menghadiri sosialisasi yang Anda adakan. Langkah Anda adalah ...",
    options: [
      "Melaporkan kepada atasan bahwa warga tidak kooperatif",
      "Mengadakan sosialisasi ulang dengan konsumsi yang lebih menarik",
      "Menemui tokoh masyarakat dan kelompok tani, ikut kegiatan warga, dan menyusun program bersama mereka",
      "Meminta kepala desa mewajibkan warga hadir",
      "Menjalankan program dengan warga yang mau saja",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Skor 5: membangun kepercayaan melalui pendekatan budaya dan partisipasi warga. Skor 4: program tetap berjalan, tetapi tidak inklusif. Skor 3: berusaha, tetapi tidak menyentuh akar ketidakpercayaan. Skor 2: memaksa. Skor 1: menyalahkan warga.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Dalam rapat resmi, seorang rekan menirukan logat daerah tertentu untuk membuat lelucon, dan sebagian peserta tertawa. Seorang peserta dari daerah tersebut terlihat tidak nyaman. Sikap Anda adalah ...",
    options: [
      "Ikut tertawa agar suasana tetap cair",
      "Diam saja karena hanya bercanda",
      "Menegur rekan tersebut dengan keras di depan peserta",
      "Mengalihkan pembicaraan kembali ke agenda, lalu secara pribadi mengingatkan rekan tersebut agar tidak menjadikan identitas daerah sebagai bahan lelucon",
      "Menghibur peserta yang tersinggung setelah rapat tanpa berbicara kepada rekan tersebut",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: menghentikan perilaku yang merendahkan secara bijak dan mencegah terulang. Skor 4: peduli kepada korban, tetapi tidak mencegah. Skor 3: tujuannya benar, tetapi caranya mempermalukan. Skor 2: membiarkan. Skor 1: ikut merendahkan.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Panitia kegiatan kantor, termasuk Anda, menjadwalkan acara pada waktu yang ternyata bertepatan dengan ibadah rutin beberapa rekan beragama minoritas. Undangan sudah tersebar. Tindakan Anda adalah ...",
    options: [
      "Mengusulkan penyesuaian jadwal atau susunan acara agar rekan tetap dapat beribadah dan mengikuti kegiatan",
      "Membiarkan jadwal karena mayoritas peserta dapat hadir",
      "Meminta rekan tersebut izin tidak hadir",
      "Mengirim materi acara kepada rekan yang tidak hadir",
      "Menjadwalkan ulang seluruh kegiatan tanpa berdiskusi dengan panitia",
    ],
    scores: [5, 1, 2, 4, 3],
    pembahasan:
      "Skor 5: inklusif dan solutif melalui panitia. Skor 4: tetap peduli agar rekan tidak tertinggal informasi. Skor 3: niatnya baik, tetapi mengabaikan kerja tim. Skor 2: mengeluarkan rekan dari kegiatan. Skor 1: mengabaikan kebutuhan kelompok minoritas.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 2,
    prompt:
      "Tetangga baru Anda berasal dari daerah dengan kebiasaan berbicara bersuara keras. Beberapa warga mulai menggunjingkannya dan menganggapnya kasar. Sikap Anda adalah ...",
    options: [
      "Ikut menjauhinya agar tidak dimusuhi warga",
      "Menyampaikan keluhan warga kepada tetangga tersebut melalui ketua RT",
      "Mengenalnya lebih dekat, lalu membantu warga memahami bahwa itu perbedaan gaya komunikasi, bukan sikap kasar",
      "Membela tetangga tersebut dengan menyalahkan warga yang menggunjing",
      "Tidak peduli karena bukan urusan Anda",
    ],
    scores: [1, 4, 5, 3, 2],
    pembahasan:
      "Skor 5: menjembatani perbedaan budaya sehingga prasangka berkurang. Skor 4: menempuh jalur yang tertib, tetapi belum membangun pemahaman. Skor 3: membela, tetapi memicu konflik baru. Skor 2: abai. Skor 1: ikut mengucilkan.",
  },
  {
    subtes: "TKP",
    topic: "Sosial Budaya",
    difficulty: 3,
    prompt:
      "Program pelatihan usaha bagi perempuan yang Anda kelola ditolak tokoh adat setempat karena dianggap mengubah peran perempuan dalam keluarga. Sikap Anda adalah ...",
    options: [
      "Membatalkan program agar tidak terjadi konflik",
      "Tetap menjalankan program tanpa memedulikan tokoh adat",
      "Meminta aparat keamanan mendampingi kegiatan",
      "Berdialog dengan tokoh adat untuk memahami kekhawatirannya, lalu menyesuaikan program agar selaras dengan nilai setempat tanpa menghilangkan tujuannya",
      "Memindahkan program ke desa lain yang lebih terbuka",
    ],
    scores: [2, 3, 1, 5, 4],
    pembahasan:
      "Skor 5: menghormati budaya sambil tetap mencapai tujuan pemberdayaan. Skor 4: program tetap berjalan di tempat lain, tetapi warga desa ini kehilangan manfaat. Skor 3: tetap bertujuan baik, tetapi memicu konflik. Skor 2: menyerah. Skor 1: pendekatan represif.",
  },
  // ======================================================= Profesionalisme
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda ditugaskan menyusun analisis anggaran, padahal latar belakang Anda bukan keuangan, dan tenggatnya satu minggu. Sikap Anda adalah ...",
    options: [
      "Menolak tugas karena bukan bidang Anda",
      "Menerima tugas, mempelajari materi dasar dengan cepat, berkonsultasi dengan rekan yang ahli, dan melaporkan kemajuan kepada atasan",
      "Menerima tugas lalu meminta rekan bagian keuangan mengerjakannya",
      "Mengerjakan seadanya sesuai pemahaman Anda",
      "Meminta tenggat diperpanjang sebelum mencoba mengerjakan",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Skor 5: menerima tantangan, cepat belajar, dan tetap menjaga kualitas melalui konsultasi. Skor 4: terbuka, tetapi kurang proaktif. Skor 3: bertanggung jawab, tetapi kualitasnya berisiko. Skor 2: melimpahkan tugas. Skor 1: menolak.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Anda melihat salah satu SOP di unit Anda sudah usang sehingga memperlambat proses kerja. Anda punya gagasan perbaikan, tetapi rekan-rekan merasa nyaman dengan cara lama. Sikap Anda adalah ...",
    options: [
      "Mengikuti cara lama agar tidak menimbulkan konflik",
      "Langsung memakai cara baru tanpa persetujuan",
      "Mengeluhkan SOP tersebut dalam rapat tanpa membawa usulan",
      "Menyusun usulan perbaikan beserta data perbandingan waktu, lalu mengajukannya kepada atasan dan mendiskusikannya dengan tim",
      "Menunggu ada pegawai lain yang mengusulkan perubahan",
    ],
    scores: [3, 2, 1, 5, 4],
    pembahasan:
      "Skor 5: inovatif dan tetap melalui mekanisme organisasi. Skor 4: tidak melanggar, tetapi pasif. Skor 3: menjaga harmoni, tetapi tidak berkembang. Skor 2: inovatif, tetapi melanggar prosedur. Skor 1: mengeluh tanpa solusi.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Dalam rapat, atasan memuji rekan Anda atas gagasan yang sebenarnya Anda susun dan bagikan kepadanya minggu lalu. Rekan itu diam saja. Sikap Anda adalah ...",
    options: [
      "Langsung memprotes di rapat bahwa itu gagasan Anda",
      "Membicarakan secara pribadi dengan rekan tersebut, lalu memastikan kontribusi didokumentasikan dengan jelas untuk pekerjaan berikutnya",
      "Membiarkannya dan tidak lagi mau berbagi gagasan",
      "Menceritakan kejadian itu kepada rekan-rekan lain",
      "Melaporkan rekan tersebut kepada atasan setelah rapat",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Skor 5: menyelesaikan masalah secara dewasa dan memperbaiki sistem kerja. Skor 4: menempuh jalur resmi, tetapi tanpa klarifikasi lebih dahulu. Skor 3: menghindari konflik, tetapi merugikan kerja sama tim. Skor 2: reaktif dan mempermalukan. Skor 1: bergunjing.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Seorang vendor yang sedang mengikuti pengadaan di instansi Anda menawari Anda pekerjaan sampingan sebagai konsultan dengan honor besar di luar jam kerja. Sikap Anda adalah ...",
    options: [
      "Menerima tawaran karena dikerjakan di luar jam kerja",
      "Menerima, tetapi merahasiakannya dari atasan",
      "Menolak tawaran karena berpotensi menimbulkan konflik kepentingan, dan melaporkannya kepada atasan atau unit kepatuhan",
      "Menunda jawaban sampai pengadaan selesai",
      "Menolak tawaran tanpa menceritakannya kepada siapa pun",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Skor 5: menghindari konflik kepentingan dan transparan kepada organisasi. Skor 4: menolak, tetapi tidak melapor sehingga potensi pelanggaran tidak terdeteksi. Skor 3: masih membuka peluang konflik kepentingan. Skor 2: menerima dengan dalih di luar jam kerja. Skor 1: menerima dan menyembunyikannya.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 1,
    prompt:
      "Pagi ini Anda harus mempresentasikan hasil kajian kepada pimpinan, tetapi Anda bangun dengan kondisi demam ringan. Sikap Anda adalah ...",
    options: [
      "Tidak masuk tanpa kabar",
      "Membatalkan presentasi dan meminta jadwal ulang tanpa penjelasan",
      "Mengabari atasan, menilai apakah masih mampu, lalu tetap presentasi atau menyiapkan rekan dengan bahan lengkap agar presentasi tetap berjalan",
      "Memaksakan diri hadir walaupun kondisi memburuk",
      "Meminta rekan menggantikan tanpa memberi bahan yang cukup",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Skor 5: bertanggung jawab atas tugas dengan tetap mempertimbangkan kondisi diri dan komunikasi yang baik. Skor 4: berkomitmen, tetapi berisiko bagi kesehatan dan kualitas. Skor 3: mencari pengganti, tetapi persiapannya kurang. Skor 2: membatalkan tanpa koordinasi yang baik. Skor 1: tidak bertanggung jawab.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Atasan menetapkan target penyelesaian berkas dua kali lipat dari biasanya untuk bulan ini. Menurut perhitungan Anda, target itu sulit dicapai dengan sumber daya yang ada. Sikap Anda adalah ...",
    options: [
      "Menerima target tanpa berkata apa-apa, lalu mengerjakan semampunya",
      "Menyampaikan analisis beban kerja kepada atasan disertai usulan prioritas atau dukungan tambahan, sambil tetap berupaya maksimal",
      "Menolak target karena tidak realistis",
      "Mengeluhkan target kepada rekan-rekan",
      "Mengejar target dengan memangkas tahapan pemeriksaan berkas",
    ],
    scores: [3, 5, 2, 1, 4],
    pembahasan:
      "Skor 5: berkomitmen sekaligus memberi masukan berbasis data. Skor 4: berorientasi target, tetapi mengorbankan kualitas. Skor 3: patuh, tetapi tanpa komunikasi. Skor 2: menolak tanpa solusi. Skor 1: mengeluh.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 2,
    prompt:
      "Seorang teman yang bekerja sebagai wartawan meminta salinan draf kebijakan instansi Anda yang belum diumumkan, dengan janji tidak akan menyebut sumbernya. Sikap Anda adalah ...",
    options: [
      "Memberikan draf karena publik berhak tahu",
      "Menceritakan isi pokoknya secara lisan tanpa memberikan dokumennya",
      "Menolak dengan sopan karena draf itu belum boleh dipublikasikan, lalu mengarahkannya ke humas instansi",
      "Memberikan draf dengan syarat diberitakan secara positif",
      "Menolak lalu memutus hubungan pertemanan dengannya",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "ASN wajib menjaga rahasia jabatan. Skor 5: menjaga kerahasiaan sekaligus tetap membantu melalui saluran resmi. Skor 4: menjaga rahasia, tetapi sikapnya berlebihan. Skor 3: tetap membocorkan, walaupun sebagian. Skor 2: membocorkan dengan imbalan pemberitaan. Skor 1: membocorkan dokumen.",
  },
  {
    subtes: "TKP",
    topic: "Profesionalisme",
    difficulty: 3,
    prompt:
      "Anda menyadari bahwa kesalahan input yang Anda lakukan minggu lalu menyebabkan beberapa izin warga tertunda. Belum ada yang mengetahui kesalahan tersebut. Tindakan Anda adalah ...",
    options: [
      "Memperbaiki data diam-diam tanpa memberi tahu siapa pun",
      "Membiarkan saja karena belum ada yang mengeluh",
      "Melapor kepada atasan, segera memperbaiki data, menghubungi warga yang terdampak, dan mengusulkan pemeriksaan ganda agar tidak terulang",
      "Menunggu sampai ada warga yang mengeluh baru memperbaikinya",
      "Menyalahkan sistem aplikasi yang sulit digunakan",
    ],
    scores: [4, 2, 5, 3, 1],
    pembahasan:
      "Skor 5: jujur, bertanggung jawab, memulihkan dampak, dan mencegah kesalahan berulang. Skor 4: memperbaiki, tetapi tidak transparan dan warga tidak mendapat kabar. Skor 3: reaktif. Skor 2: membiarkan kerugian berlanjut. Skor 1: melempar kesalahan.",
  },
  // ======================================================= Anti Radikalisme
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Sebuah kelompok kajian di lingkungan Anda mulai menyebarkan pandangan bahwa demokrasi dan pemilu haram serta mengajak warga golput dan menolak hormat kepada bendera. Sikap Anda adalah ...",
    options: [
      "Mengikuti kajian itu karena ingin memperdalam ilmu agama",
      "Diam saja karena setiap orang bebas berpendapat",
      "Membubarkan kegiatan kajian tersebut bersama warga lain",
      "Melaporkan kepada pengurus lingkungan dan tokoh agama setempat agar dilakukan pendekatan dan pembinaan, serta menyampaikan pemahaman kebangsaan yang moderat kepada warga",
      "Melarang keluarga Anda mengikuti kajian itu",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: menangkal paham antiPancasila melalui jalur sosial yang tepat dan edukasi. Skor 4: melindungi keluarga, tetapi tidak mencegah penyebaran. Skor 3: tujuannya menolak, tetapi caranya main hakim sendiri. Skor 2: pasif. Skor 1: terpapar.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Seorang rekan kerja menolak bekerja dalam tim yang sama dengan pegawai beragama lain dan menganggap bergaul dengan mereka dilarang. Sikap Anda adalah ...",
    options: [
      "Menghormati pilihannya dan mengatur tim agar ia tidak bertemu rekan beragama lain",
      "Mengajaknya berdiskusi secara pribadi tentang profesionalisme ASN dan nilai kebinekaan, lalu melibatkan atasan bila sikapnya mengganggu pelayanan",
      "Menjauhi rekan tersebut",
      "Menyindirnya di grup percakapan kantor",
      "Melaporkannya kepada pihak berwajib sebagai teroris",
    ],
    scores: [2, 5, 3, 1, 4],
    pembahasan:
      "Skor 5: pendekatan persuasif dengan eskalasi yang proporsional. Skor 4: waspada, tetapi berlebihan karena belum ada indikasi tindak pidana. Skor 3: menghindar. Skor 2: mengakomodasi sikap intoleran. Skor 1: memperkeruh suasana.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Anda mengetahui anak tetangga yang masih remaja sering menonton video kekerasan atas nama agama dan memuji pelaku teror di media sosialnya. Orang tuanya tampak tidak menyadari hal itu. Tindakan Anda adalah ...",
    options: [
      "Membiarkan karena urusan keluarga orang lain",
      "Menegur anak itu dengan keras",
      "Menyampaikan kekhawatiran secara bijak kepada orang tuanya dan menyarankan pendampingan, termasuk melibatkan tokoh agama atau konselor bila perlu",
      "Menyebarkan tangkapan layar unggahannya ke grup warga",
      "Melaporkan akun anak itu ke platform media sosial",
    ],
    scores: [1, 3, 5, 2, 4],
    pembahasan:
      "Skor 5: deteksi dini dan pencegahan melalui keluarga serta pendampingan yang tepat. Skor 4: menghentikan sebaran konten, tetapi anak tidak didampingi. Skor 3: peduli, tetapi caranya dapat membuat anak menutup diri. Skor 2: mempermalukan. Skor 1: abai.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Anda baru dijadikan admin sebuah grup diskusi daring. Belakangan Anda sadar grup itu rutin menyebarkan propaganda untuk mengganti dasar negara dengan sistem lain. Sikap Anda adalah ...",
    options: [
      "Tetap menjadi admin agar dapat memantau grup",
      "Keluar dari grup diam-diam",
      "Menghapus unggahan propaganda dan menegur anggota",
      "Keluar dari grup, mengamankan bukti, dan melaporkannya kepada pihak berwenang",
      "Mengajak anggota lain berdebat untuk membantah propaganda",
    ],
    scores: [1, 3, 4, 5, 2],
    pembahasan:
      "Skor 5: tidak terlibat dan membantu penanganan melalui pihak berwenang. Skor 4: menahan penyebaran, tetapi tetap berada di lingkungan berisiko. Skor 3: menjauh, tetapi tidak mencegah. Skor 2: niatnya baik, tetapi berisiko terseret. Skor 1: tetap terlibat sebagai pengelola grup.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Setelah sebuah serangan bom, seorang kenalan mengunggah komentar bahwa para korban \"pantas mendapatkannya\" karena berbeda keyakinan. Unggahan itu mulai dibagikan banyak orang. Sikap Anda adalah ...",
    options: [
      "Ikut membagikan unggahan itu untuk menunjukkan betapa kejamnya pengunggah",
      "Membalas komentar dengan makian",
      "Mengabaikannya",
      "Melaporkan unggahan ke platform dan kanal aduan konten resmi, serta mengingatkan kenalan itu secara pribadi",
      "Menghapus pertemanan dengan kenalan tersebut",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Skor 5: menghentikan penyebaran narasi kekerasan melalui kanal resmi dan pendekatan pribadi. Skor 4: menjaga diri, tetapi tidak mencegah penyebaran. Skor 3: pasif. Skor 2: reaktif. Skor 1: justru memperluas penyebaran.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 3,
    prompt:
      "Sebagai alumni yang diminta membantu panitia seminar kampus, Anda mengetahui salah satu pembicara yang diundang dikenal kerap menyampaikan ceramah intoleran dan merendahkan kelompok lain. Sikap Anda adalah ...",
    options: [
      "Membiarkan karena seminar adalah wewenang mahasiswa",
      "Menyampaikan rekam jejak pembicara kepada panitia dan pihak kampus, lalu mengusulkan narasumber lain yang kompeten dan moderat",
      "Tidak menghadiri seminar tersebut",
      "Mengajak warganet memprotes seminar di media sosial",
      "Mengusulkan agar seminar dibatalkan seluruhnya",
    ],
    scores: [1, 5, 2, 3, 4],
    pembahasan:
      "Skor 5: mencegah penyebaran paham intoleran secara konstruktif dengan memberi alternatif. Skor 4: mencegah, tetapi menghilangkan manfaat kegiatan. Skor 3: menekan lewat media sosial, sehingga berisiko memicu polarisasi. Skor 2: menghindar. Skor 1: membiarkan.",
  },
  {
    subtes: "TKP",
    topic: "Anti Radikalisme",
    difficulty: 2,
    prompt:
      "Anda melihat stiker dan bendera kecil berlambang organisasi yang telah dinyatakan terlarang oleh pemerintah di meja kerja seorang rekan. Sikap Anda adalah ...",
    options: [
      "Mencopot atribut itu diam-diam",
      "Menanyakan maksudnya kepada rekan secara baik-baik, mengingatkan bahwa organisasi itu terlarang, dan melapor kepada atasan bila ia tetap mempertahankannya",
      "Memotretnya lalu menyebarkannya di media sosial",
      "Membiarkan karena itu hak pribadinya",
      "Langsung melaporkannya kepada atasan",
    ],
    scores: [2, 5, 1, 3, 4],
    pembahasan:
      "Skor 5: klarifikasi dan pembinaan terlebih dahulu, kemudian eskalasi bila perlu. Skor 4: tepat melapor, tetapi tanpa klarifikasi. Skor 3: membiarkan pelanggaran. Skor 2: bertindak sepihak tanpa menyelesaikan masalah. Skor 1: mempermalukan rekan dan memperkeruh suasana.",
  },
  // ======================================================= Adaptasi terhadap Perkembangan TIK
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — AI Generatif",
    difficulty: 3,
    prompt:
      "Atasan meminta Anda memakai AI generatif untuk menyusun balasan atas surat keberatan warga. Draf yang dihasilkan AI terdengar meyakinkan, tetapi mengutip pasal peraturan yang tidak dapat Anda temukan. Tindakan Anda adalah ...",
    options: [
      "Mengirim draf itu karena gaya bahasanya sudah sangat baik",
      "Menghapus kutipan pasal lalu langsung mengirim draf",
      "Memverifikasi setiap rujukan ke sumber resmi, memperbaiki isi yang keliru, lalu mengajukan draf akhir kepada atasan untuk disetujui",
      "Berhenti memakai AI dan menulis ulang seluruh surat secara manual",
      "Meminta AI memperbaiki rujukannya, lalu mengirim hasilnya",
    ],
    scores: [1, 3, 5, 4, 2],
    pembahasan:
      "AI generatif dapat berhalusinasi, sehingga keluarannya wajib diverifikasi manusia, terutama untuk dokumen resmi. Skor 5: memanfaatkan AI dengan verifikasi dan persetujuan. Skor 4: aman, tetapi tidak memanfaatkan teknologi. Skor 3: mengurangi kesalahan, tetapi dasar jawaban menjadi lemah. Skor 2: tetap tanpa verifikasi manusia. Skor 1: mengirim informasi palsu.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — AI Generatif",
    difficulty: 2,
    prompt:
      "Seorang rekan membuat video deepfake yang menampilkan pimpinan instansi berbicara lucu, lalu mengunggahnya ke grup kantor sebagai candaan. Beberapa rekan mulai meneruskannya ke luar grup. Sikap Anda adalah ...",
    options: [
      "Ikut tertawa karena hanya candaan",
      "Meneruskan video itu ke grup keluarga",
      "Mengingatkan rekan untuk menghapus video, meminta anggota grup tidak menyebarkannya, dan melaporkannya kepada atasan bila sudah tersebar keluar",
      "Keluar dari grup kantor",
      "Menegur rekan tersebut di grup dengan kata-kata kasar",
    ],
    scores: [2, 1, 5, 3, 4],
    pembahasan:
      "Deepfake tokoh publik dapat menyesatkan, merusak reputasi, dan melanggar hukum. Skor 5: menghentikan penyebaran dan menangani dampaknya. Skor 4: menegur, tetapi caranya tidak etis. Skor 3: menghindar. Skor 2: membiarkan. Skor 1: ikut menyebarkan.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — AI Generatif",
    difficulty: 2,
    prompt:
      "Instansi Anda belum memiliki pedoman penggunaan AI. Anda menemukan bahwa AI generatif dapat mempercepat analisis data statistik publik yang tidak memuat data pribadi. Sikap Anda adalah ...",
    options: [
      "Tidak menggunakan AI sama sekali sampai ada pedoman resmi",
      "Menggunakan AI untuk semua data, termasuk data internal yang bersifat rahasia",
      "Menggunakan AI untuk data publik dengan memverifikasi hasilnya, lalu berbagi pengalaman dan mengusulkan penyusunan pedoman kepada atasan",
      "Menggunakan AI diam-diam agar pekerjaan terlihat cepat",
      "Menyarankan rekan-rekan memakai AI tanpa memberi catatan risiko",
    ],
    scores: [3, 1, 5, 4, 2],
    pembahasan:
      "Skor 5: adaptif terhadap teknologi, hati-hati terhadap data, dan mendorong tata kelola. Skor 4: memanfaatkan secara aman, tetapi tidak transparan. Skor 3: aman, tetapi tidak adaptif. Skor 2: mendorong pemakaian tanpa kesadaran risiko. Skor 1: membocorkan data rahasia ke layanan eksternal.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 1,
    prompt:
      "Anda menerima pesan WhatsApp dari nomor tidak dikenal berisi berkas bernama \"Undangan_Pernikahan.apk\" dengan pesan \"tolong dibuka, ya\". Tindakan Anda adalah ...",
    options: [
      "Membuka berkas karena mungkin dari kenalan",
      "Meneruskan berkas ke rekan untuk menanyakan apakah aman",
      "Tidak membuka berkas, menghapus pesan, memblokir dan melaporkan nomor tersebut, lalu mengingatkan rekan dan keluarga tentang modus ini",
      "Membalas pesan untuk menanyakan identitas pengirim",
      "Tidak membuka berkas, tetapi membiarkan pesan tetap tersimpan",
    ],
    scores: [1, 2, 5, 3, 4],
    pembahasan:
      "Berkas .apk dari sumber tidak dikenal adalah modus pencurian data dan pembobolan rekening yang umum. Skor 5: mencegah, melaporkan, dan mengedukasi. Skor 4: aman, tetapi belum tuntas. Skor 3: berinteraksi dengan pelaku. Skor 2: menyebarkan risiko kepada orang lain. Skor 1: membuka malware.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 2,
    prompt:
      "Anda menemukan sebuah flashdisk tanpa nama di area parkir kantor. Rekan menyarankan untuk mencolokkannya ke komputer kantor agar pemiliknya dapat diketahui. Tindakan Anda adalah ...",
    options: [
      "Mencolokkannya ke komputer kantor untuk mencari nama pemilik",
      "Mencolokkannya ke laptop pribadi agar komputer kantor aman",
      "Membuangnya ke tempat sampah",
      "Tidak mencolokkannya ke perangkat mana pun dan menyerahkannya kepada pengelola TI atau keamanan kantor",
      "Menyimpannya sendiri sampai ada yang mencari",
    ],
    scores: [1, 2, 3, 5, 4],
    pembahasan:
      "Perangkat penyimpanan tak dikenal sering dipakai untuk menyebarkan malware (serangan umpan atau baiting). Skor 5: menyerahkannya kepada pihak yang berwenang menangani. Skor 4: aman, tetapi tidak dilaporkan. Skor 3: aman, tetapi barang orang lain hilang dan ancaman tidak terdeteksi. Skor 2: tetap berisiko. Skor 1: membahayakan jaringan kantor.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Keamanan Siber",
    difficulty: 1,
    prompt:
      "Anda melihat rekan menempelkan kertas berisi kata sandi aplikasi kepegawaian di tepi monitornya karena sering lupa. Sikap Anda adalah ...",
    options: [
      "Membiarkannya karena itu urusan rekan",
      "Mengingatkannya bahwa hal itu berisiko dan membantunya memakai cara aman, misalnya pengelola kata sandi atau autentikasi dua faktor",
      "Mencoba kata sandi itu untuk membuktikan bahwa akunnya mudah dibobol",
      "Melapor kepada bagian TI tanpa berbicara kepada rekan",
      "Mencabut kertas itu diam-diam",
    ],
    scores: [2, 5, 1, 4, 3],
    pembahasan:
      "Skor 5: peduli dan memberi solusi keamanan yang praktis. Skor 4: tepat, tetapi kurang membangun kesadaran rekan. Skor 3: menghilangkan risiko sesaat tanpa edukasi. Skor 2: abai. Skor 1: mengakses akun orang lain tanpa izin.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 2,
    prompt:
      "Instansi Anda mulai menerbitkan dokumen layanan dengan tanda tangan elektronik dan kode QR. Banyak warga lansia ragu dokumen itu sah karena tidak ada cap basah. Sikap Anda adalah ...",
    options: [
      "Menambahkan cap basah atas permintaan warga walaupun tidak sesuai prosedur",
      "Menjelaskan bahwa dokumen bertanda tangan elektronik sah secara hukum, menunjukkan cara memverifikasi kode QR, dan menyiapkan panduan sederhana bagi warga",
      "Meminta warga mencari informasinya sendiri di situs web",
      "Mengatakan bahwa warga harus mengikuti perkembangan zaman",
      "Mengusulkan agar instansi kembali memakai tanda tangan basah",
    ],
    scores: [2, 5, 4, 3, 1],
    pembahasan:
      "Transformasi digital harus disertai pendampingan agar inklusif. Skor 5: memberi kepastian, edukasi, dan alat bantu. Skor 4: memberi rujukan, tetapi kurang peka terhadap kebutuhan lansia. Skor 3: benar, tetapi tidak empatik. Skor 2: melanggar prosedur. Skor 1: menolak transformasi.",
  },
  {
    subtes: "TKP",
    topic: "Adaptasi TIK — Transformasi Digital",
    difficulty: 3,
    prompt:
      "Pemerintah mendorong integrasi data antarinstansi melalui Satu Data dan SPBE, tetapi unit Anda masih menyimpan data di banyak lembar kerja terpisah dengan format berbeda-beda. Sikap Anda adalah ...",
    options: [
      "Tetap memakai lembar kerja lama karena sudah terbiasa",
      "Menunggu bagian TI menyelesaikan semuanya",
      "Mengusulkan dan ikut menyusun standar format data, membersihkan data unit Anda, serta berkoordinasi dengan pengelola Satu Data untuk proses integrasi",
      "Menggabungkan semua lembar kerja menjadi satu berkas besar",
      "Mengikuti pelatihan integrasi data bila diwajibkan",
    ],
    scores: [1, 2, 5, 4, 3],
    pembahasan:
      "Skor 5: proaktif menyiapkan data yang berkualitas dan berkolaborasi untuk integrasi. Skor 4: berinisiatif, tetapi belum memenuhi standar interoperabilitas. Skor 3: mau belajar, tetapi menunggu kewajiban. Skor 2: pasif. Skor 1: menolak perubahan.",
  },
]

export const TKP_QUESTIONS: SeedTKP[] = balanceBestPosition(RAW_TKP)
