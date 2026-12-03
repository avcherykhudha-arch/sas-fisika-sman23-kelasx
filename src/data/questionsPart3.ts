import { PhysicsQuestion } from '../types/physics';

export const QUESTIONS_PART_3: PhysicsQuestion[] = [
  // INDIKATOR 11 — Membaca Jangka Sorong Berdasarkan Hasil Pengukuran
  {
    id: 21,
    indicatorNumber: 11,
    indicatorTitle: 'Membaca Jangka Sorong Berdasarkan Hasil Pengukuran',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Dalam praktikum pengukuran mekanik di SMA Negeri 23 Batam, seorang siswa mengukur diameter luar sebuah ring baja menggunakan jangka sorong berketelitian $0{,}01\\ \\text{cm}$. Data hasil pengamatan menunjukkan angka nol skala nonius berada di antara $3{,}4\\ \\text{cm}$ dan $3{,}5\\ \\text{cm}$ pada skala utama, serta garis skala nonius ke-$7$ berimpit lurus dengan salah satu garis skala utama.',
    visual: {
      kind: 'diagram',
      title: 'Rekap Pengamatan Skala Jangka Sorong Ring Baja',
      variant: 'lab-measurement',
      formulas: ['\\text{Hasil} = \\text{SU} + (\\text{SN} \\times 0{,}01\\ \\text{cm})'],
      diagramNotes: [
        'Posisi angka $0$ nonius: melewati $3{,}4\\ \\text{cm}$ dan sebelum $3{,}5\\ \\text{cm}$',
        'Garis skala nonius yang berimpit: garis ke-$7$',
        'Ketelitian alat ukur: $0{,}01\\ \\text{cm}$',
      ],
      caption: 'Hitung nilai pengukuran lalu cocokkan dengan ilustrasi skala jangka sorong pada pilihan A–E.',
    },
    question:
      'Nilai hasil pengukuran diameter ring baja tersebut dan gambar skala jangka sorong yang paling sesuai adalah ...',
    options: {
      A: '$3{,}37\\ \\text{cm}$',
      B: '$3{,}43\\ \\text{cm}$',
      C: '$3{,}57\\ \\text{cm}$',
      D: '$3{,}40\\ \\text{cm}$',
      E: '$3{,}47\\ \\text{cm}$',
    },
    optionVisuals: {
      A: { kind: 'caliper', readingCm: 3.37 },
      B: { kind: 'caliper', readingCm: 3.43 },
      C: { kind: 'caliper', readingCm: 3.57 },
      D: { kind: 'caliper', readingCm: 3.40 },
      E: { kind: 'caliper', readingCm: 3.47 },
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Hasil pembacaan jangka sorong sama dengan nilai skala utama tepat di sebelah kiri angka nol nonius ditambah perkalian indeks garis nonius yang berimpit dengan ketelitian $0{,}01\\ \\text{cm}$.',
    explanation: {
      basicConcept:
        'Posisi angka nol nonius menentukan nilai skala utama ($\text{SU}$), sedangkan garis nonius yang tepat sejajar dengan skala utama menentukan angka perseratusan sentimeter.',
      knownInfo: [
        'Skala Utama ($\\text{SU}$) $= 3{,}4\\ \\text{cm}$',
        'Skala Nonius berimpit ($\\text{SN}$) $= 7$',
        'Nilai skala terkecil ($\\text{NST}$) $= 0{,}01\\ \\text{cm}$',
      ],
      askedInfo: 'Hasil pengukuran ring baja dan gambar jangka sorong yang cocok.',
      mainFormula: 'x = \\text{SU} + (\\text{SN} \\times 0{,}01\\ \\text{cm})',
      systematicSteps: [
        'Tentukan skala utama terdekat di kiri angka $0$ nonius: $3{,}4\\ \\text{cm}$.',
        'Kalikan garis nonius yang berimpit ($7$) dengan $0{,}01\\ \\text{cm}$ menjadi $0{,}07\\ \\text{cm}$.',
        'Jumlahkan kedua nilai dan cocokkan gambar yang angka $0$ noniusnya berada sedikit melewati $3{,}4\\ \\text{cm}$ dengan garis ke-$7$ sejajar skala utama ($4{,}1\\ \\text{cm}$).',
      ],
      substitution: '$$x = 3{,}4\\ \\text{cm} + (7 \\times 0{,}01\\ \\text{cm})$$',
      calculation: '$$x = 3{,}4\\ \\text{cm} + 0{,}07\\ \\text{cm} = 3{,}47\\ \\text{cm}$$',
      finalResult: '$3{,}47\\ \\text{cm}$ dengan gambar pada Opsi E.',
      optionAnalysis: {
        A: 'Salah, gambar menunjukkan posisi skala utama $3{,}3\\ \\text{cm}$ ($3{,}37\\ \\text{cm}$).',
        B: 'Salah, gambar menunjukkan garis nonius ke-$3$ yang berimpit ($3{,}43\\ \\text{cm}$).',
        C: 'Salah, gambar menunjukkan angka $0$ nonius sudah melewati $3{,}5\\ \\text{cm}$ ($3{,}57\\ \\text{cm}$).',
        D: 'Salah, gambar menunjukkan garis nol nonius tepat berimpit di $3{,}40\\ \\text{cm}$.',
        E: 'Benar, nilai $3{,}47\\ \\text{cm}$ dan posisi garis skala pada gambar cocok sempurna.',
      },
      formulaHighlights: [
        '$x = \\text{SU} + (\\text{SN} \\times 0{,}01\\ \\text{cm})$',
        'Pada $3{,}47\\ \\text{cm}$, garis nonius ke-$7$ sejajar tepat di $3{,}47 + 7(0{,}09) = 4{,}10\\ \\text{cm}$',
      ],
      mrJoReminder:
        'Selalu periksa dua hal: pertama, di mana letak angka nol nonius pada skala utama; kedua, garis nonius mana yang paling lurus membentuk satu garis vertikal dengan skala utama!',
    },
    narratorQuestionScript:
      'Soal nomor 21. Seorang siswa mengukur diameter luar ring baja menggunakan jangka sorong ketelitian 0,01 sentimeter. Angka nol nonius terletak di antara 3,4 dan 3,5 sentimeter, dan garis nonius ke-7 berimpit lurus dengan skala utama. Berapakah hasil pengukurannya dan gambar jangka sorong manakah yang paling sesuai?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Skala utama di sebelah kiri nol nonius adalah 3,4 sentimeter. Ditambah skala nonius 7 dikali 0,01 sentimeter sama dengan 0,07 sentimeter, sehingga hasil totalnya adalah 3,47 sentimeter, yang cocok dengan gambar pada opsi E.',
  },
  {
    id: 22,
    indicatorNumber: 11,
    indicatorTitle: 'Membaca Jangka Sorong Berdasarkan Hasil Pengukuran',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Seorang siswa mengamati gambar jangka sorong saat mengukur ketebalan plat besi tipis di bengkel praktik. Teman sebangkunya mengira hasil bacaan adalah $2{,}75\\ \\text{cm}$ karena melihat angka $2{,}7\\ \\text{cm}$ berada di dekat skala nonius, padahal posisi angka nol nonius sebenarnya belum mencapai garis $2{,}7\\ \\text{cm}$.',
    visual: {
      kind: 'caliper',
      title: 'Ilustrasi Jangka Sorong Pengukuran Plat Besi',
      readingCm: 2.65,
      caption: 'Amati posisi angka 0 skala nonius relatif terhadap garis 2,6 cm dan 2,7 cm pada skala utama.',
    },
    question:
      'Analisis kesalahan pembacaan yang dilakukan teman siswa tersebut berdasarkan posisi skala utama dan skala nonius pada gambar adalah ...',
    options: {
      A: 'Pembacaan $2{,}75\\ \\text{cm}$ sudah benar karena angka $2{,}7\\ \\text{cm}$ merupakan garis skala utama terdekat dengan garis nonius ke-$5$.',
      B: 'Skala utama seharusnya dibaca $2{,}5\\ \\text{cm}$ karena angka $2{,}6\\ \\text{cm}$ belum terlewati oleh ujung kiri pelat nonius.',
      C: 'Skala utama harus dibaca tepat di sebelah kiri angka $0$ nonius yaitu $2{,}6\\ \\text{cm}$ (bukan $2{,}7\\ \\text{cm}$), sehingga bersama garis nonius ke-$5$ yang berimpit hasil sebenarnya adalah $2{,}65\\ \\text{cm}$.',
      D: 'Garis nonius ke-$5$ bernilai $0{,}5\\ \\text{cm}$, sehingga hasil pembacaan seharusnya adalah $2{,}6 + 0{,}5 = 3{,}1\\ \\text{cm}$.',
      E: 'Pembacaan harus melihat ujung kanan skala nonius ($10$) yang berada di $3{,}55\\ \\text{cm}$, bukan angka nol nonius.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Titik acuan pembacaan skala utama pada jangka sorong adalah garis skala utama yang tepat berada di sebelah KIRI angka $0$ skala nonius, bukan pinggir kiri pelat geser dan bukan garis sebelah kanannya.',
    explanation: {
      basicConcept:
        'Kesalahan paling sering terjadi saat siswa membaca garis skala utama yang tepat berada di kanan nol nonius atau membaca tepi kiri badan geser pelat nonius.',
      knownInfo: [
        'Posisi angka $0$ nonius berada antara $2{,}6\\ \\text{cm}$ dan $2{,}7\\ \\text{cm}$',
        'Garis nonius ke-$5$ berimpit lurus dengan skala utama ($3{,}1\\ \\text{cm}$)',
      ],
      askedInfo: 'Analisis letak kesalahan dan nilai pembacaan yang tepat.',
      mainFormula: 'x = \\text{SU}_{\\text{kiri nol}} + (\\text{SN} \\times 0{,}01\\ \\text{cm})',
      systematicSteps: [
        'Amati posisi angka $0$ nonius: sudah melewati $2{,}6\\ \\text{cm}$ namun belum sampai $2{,}7\\ \\text{cm}$.',
        'Tetapkan $\\text{SU} = 2{,}6\\ \\text{cm}$.',
        'Amati garis nonius yang sejajar lurus: garis ke-$5$ ($0{,}05\\ \\text{cm}$).',
        'Hasil sebenarnya $= 2{,}6 + 0{,}05 = 2{,}65\\ \\text{cm}$.',
      ],
      substitution: '$$x = 2{,}6\\ \\text{cm} + (5 \\times 0{,}01\\ \\text{cm})$$',
      calculation: '$$x = 2{,}65\\ \\text{cm}$$',
      finalResult: 'Nilai skala utama di kiri nol nonius adalah $2{,}6\\ \\text{cm}$ sehingga hasil benar $2{,}65\\ \\text{cm}$ (Opsi C).',
      optionAnalysis: {
        A: 'Salah, angka $2{,}7\\ \\text{cm}$ belum dilewati angka nol nonius.',
        B: 'Salah, patokannya adalah garis angka $0$ nonius, bukan tepi kiri pelat logam.',
        C: 'Benar, mengidentifikasi kesalahan acuan skala utama dan memberi hasil akurat $2{,}65\\ \\text{cm}$.',
        D: 'Salah, setiap 1 skala nonius bernilai $0{,}01\\ \\text{cm}$, bukan $0{,}1\\ \\text{cm}$.',
        E: 'Salah, garis $10$ nonius tidak menjadi patokan pembacaan skala utama.',
      },
      formulaHighlights: [
        'Patokan Skala Utama = Garis terakhir di KIRI angka $0$ nonius',
        '1 skala nonius = $0{,}01\\ \\text{cm}$',
      ],
      mrJoReminder:
        'Ingat hukum besi membaca jangka sorong dari MR JO: selalu bidik tepat angka NOL pada nonius, bukan tepi pelat besinya!',
    },
    narratorQuestionScript:
      'Soal nomor 22. Perhatikan gambar jangka sorong untuk pengukuran plat besi. Seorang teman mengira hasil bacaan adalah 2,75 sentimeter karena melihat garis 2,7 di dekat nonius. Analisis manakah yang paling tepat menjelaskan kesalahan pembacaan tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Untuk membaca skala utama, kita harus melihat garis terakhir di sebelah kiri angka nol skala nonius. Pada gambar, angka nol nonius telah melewati 2,6 sentimeter namun belum mencapai 2,7 sentimeter, sementara garis nonius ke-5 berimpit lurus. Jadi hasil sebenarnya adalah 2,65 sentimeter.',
  },

  // INDIKATOR 12 — Selisih Dua Pengukuran Jangka Sorong
  {
    id: 23,
    indicatorNumber: 12,
    indicatorTitle: 'Selisih Dua Pengukuran Jangka Sorong',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Di bengkel teknik otomotif Batam, siswa melakukan kontrol kualitas terhadap dua komponen silinder rem: silinder P dan silinder Q menggunakan jangka sorong berketelitian $0{,}01\\ \\text{cm}$.',
    visual: {
      kind: 'caliper',
      title: 'Perbandingan Pengukuran Diameter Silinder P dan Q',
      mode: 'compare',
      readingCm: 4.26,
      secondReadingCm: 2.83,
      labelA: 'Silinder P',
      labelB: 'Silinder Q',
      caption: 'Baca masing-masing jangka sorong secara cermat untuk menentukan selisih diameternya.',
    },
    question:
      'Berdasarkan kedua gambar pengukuran jangka sorong tersebut, selisih diameter antara Silinder P dan Silinder Q adalah ...',
    options: {
      A: '$1{,}43\\ \\text{cm}$ (atau $14{,}3\\ \\text{mm}$)',
      B: '$1{,}37\\ \\text{cm}$ (atau $13{,}7\\ \\text{mm}$)',
      C: '$1{,}49\\ \\text{cm}$ (atau $14{,}9\\ \\text{mm}$)',
      D: '$1{,}53\\ \\text{cm}$ (atau $15{,}3\\ \\text{mm}$)',
      E: '$2{,}43\\ \\text{cm}$ (atau $24{,}3\\ \\text{mm}$)',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Selisih dua pengukuran diperoleh dengan membaca nilai masing-masing instrumen secara independen hingga perseratusan sentimeter ($0{,}01\\ \\text{cm}$), lalu menghitung $|x_1 - x_2|$.',
    explanation: {
      basicConcept:
        'Setiap jangka sorong dibaca secara teliti melalui penjumlahan skala utama dan nonius berimpit sebelum dicari selisihnya.',
      knownInfo: [
        'Silinder P: $\\text{SU}_P = 4{,}2\\ \\text{cm}$, $\\text{SN}_P = 6$',
        'Silinder Q: $\\text{SU}_Q = 2{,}8\\ \\text{cm}$, $\\text{SN}_Q = 3$',
      ],
      askedInfo: 'Selisih diameter $\\Delta d = d_P - d_Q$.',
      mainFormula: '\\Delta d = d_P - d_Q',
      systematicSteps: [
        'Baca Silinder P: $4{,}2\\ \\text{cm} + 0{,}06\\ \\text{cm} = 4{,}26\\ \\text{cm}$.',
        'Baca Silinder Q: $2{,}8\\ \\text{cm} + 0{,}03\\ \\text{cm} = 2{,}83\\ \\text{cm}$.',
        'Hitung selisihnya dalam $\\text{cm}$ dan konversikan ke $\\text{mm}$.',
      ],
      substitution: '$$\\Delta d = 4{,}26\\ \\text{cm} - 2{,}83\\ \\text{cm}$$',
      calculation: '$$\\Delta d = 1{,}43\\ \\text{cm} = 14{,}3\\ \\text{mm}$$',
      finalResult: 'Selisih diameter adalah $1{,}43\\ \\text{cm}$ atau $14{,}3\\ \\text{mm}$ (Opsi A).',
      optionAnalysis: {
        A: 'Benar, $4{,}26 - 2{,}83 = 1{,}43\\ \\text{cm}$.',
        B: 'Salah, kemungkinan keliru membaca nonius Q sebagai $9$ ($4{,}26 - 2{,}89$).',
        C: 'Salah, kemungkinan keliru menukar angka nonius atau penjumlahan nonius.',
        D: 'Salah, kesalahan pengurangan desimal pada angka persepuluhan.',
        E: 'Salah, kesalahan pengurangan angka satuan $4 - 2$.',
      },
      formulaHighlights: [
        '$d_P = 4{,}26\\ \\text{cm},\\quad d_Q = 2{,}83\\ \\text{cm}$',
        '$\\Delta d = 1{,}43\\ \\text{cm} = 14{,}3\\ \\text{mm}$',
      ],
      mrJoReminder:
        'Jangan lupa cek satuan akhir di pilihan ganda! $1{,}43\\ \\text{cm}$ setara dengan $14{,}3\\ \\text{mm}$.',
    },
    narratorQuestionScript:
      'Soal nomor 23. Pada bengkel otomotif Batam, dilakukan pengukuran diameter silinder P dan silinder Q menggunakan jangka sorong. Perhatikan kedua skala pada gambar, lalu hitunglah selisih diameter antara silinder P dan silinder Q!',
    narratorExplanationScript:
      'Jawaban benar adalah A. Pembacaan jangka sorong silinder P menunjukkan skala utama 4,2 sentimeter dan nonius ke-6 berimpit sehingga nilainya 4,26 sentimeter. Silinder Q menunjukkan skala utama 2,8 sentimeter dan nonius ke-3 berimpit sehingga nilainya 2,83 sentimeter. Selisihnya adalah 4,26 dikurangi 2,83 sama dengan 1,43 sentimeter atau 14,3 milimeter.',
  },
  {
    id: 24,
    indicatorNumber: 12,
    indicatorTitle: 'Selisih Dua Pengukuran Jangka Sorong',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Dua siswa mengukur ketebalan dua keping logam berbeda, Keping A dan Keping B, menggunakan jangka sorong yang sama. Sekilas angka nol nonius pada kedua pengukuran sama-sama berada di antara angka $2{,}0\\ \\text{cm}$ dan $3{,}0\\ \\text{cm}$, namun kedua pengukuran ternyata memiliki selisih sebesar $0{,}45\\ \\text{cm}$.',
    visual: {
      kind: 'caliper',
      title: 'Ilustrasi Dua Pembacaan Jangka Sorong pada Rentang 2–3 cm',
      mode: 'compare',
      readingCm: 2.38,
      secondReadingCm: 2.83,
      labelA: 'Pengukuran Keping A',
      labelB: 'Pengukuran Keping B',
      caption: 'Bandingkan posisi nol nonius dan garis yang berimpit pada Keping A serta Keping B.',
    },
    question:
      'Pernyataan analisis manakah yang paling tepat menjelaskan perbedaan hasil kedua pengukuran pada ilustrasi tersebut?',
    options: {
      A: 'Kedua pengukuran sebenarnya menghasilkan nilai sama ($2{,}38\\ \\text{cm}$) karena sama-sama berada pada rentang $2\\ \\text{cm}$ hingga $3\\ \\text{cm}$.',
      B: 'Keping A memiliki skala utama $2{,}3\\ \\text{cm}$ dengan nonius ke-$8$ berimpit ($2{,}38\\ \\text{cm}$), sedangkan Keping B bergeser melewati $2{,}8\\ \\text{cm}$ dengan nonius ke-$3$ berimpit ($2{,}83\\ \\text{cm}$), sehingga perbedaan posisi skala utama dan nonius inilah yang menimbulkan selisih $0{,}45\\ \\text{cm}$.',
      C: 'Perbedaan hasil terjadi karena Keping B dibaca menggunakan skala inci, sementara Keping A menggunakan skala sentimeter.',
      D: 'Keping A lebih tebal daripada Keping B karena garis nonius yang berimpit pada Keping A ($8$) lebih besar daripada pada Keping B ($3$).',
      E: 'Selisih pengukuran tidak dapat ditentukan dari gambar karena kedua jangka sorong tidak memiliki garis nol yang sejajar satu sama lain.',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Nilai besar skala nonius yang berimpit hanya menentukan digit kedua di belakang koma ($0{,}01\\ \\text{cm}$), bukan menentukan lebih besar atau lebih kecilnya ukuran benda secara keseluruhan jika skala utamanya berbeda.',
    explanation: {
      basicConcept:
        'Analisis visual harus mendahulukan pembacaan skala utama (digit satuan dan persepuluhan) sebelum membandingkan angka nonius (digit perseratusan).',
      knownInfo: [
        'Keping A: $2{,}38\\ \\text{cm}$ ($\text{SU} = 2{,}3\\ \\text{cm}$, $\\text{SN} = 8$)',
        'Keping B: $2{,}83\\ \\text{cm}$ ($\text{SU} = 2{,}8\\ \\text{cm}$, $\\text{SN} = 3$)',
      ],
      askedInfo: 'Penjelasan logis mengenai perbedaan hasil pembacaan dua gambar jangka sorong.',
      mainFormula: '\\Delta x = |2{,}83 - 2{,}38| = 0{,}45\\ \\text{cm}',
      systematicSteps: [
        'Identifikasi posisi skala utama Keping A ($2{,}3\\ \\text{cm}$) vs Keping B ($2{,}8\\ \\text{cm}$).',
        'Verifikasi bahwa angka nonius lebih besar ($8 > 3$) tidak membuat Keping A lebih tebal karena skala utama Keping B jauh lebih besar.',
        'Hitung selisih $2{,}83 - 2{,}38 = 0{,}45\\ \\text{cm}$.',
      ],
      substitution: '$$\\Delta x = 2{,}83\\ \\text{cm} - 2{,}38\\ \\text{cm} = 0{,}45\\ \\text{cm}$$',
      calculation: 'Perbedaan dominan berasal dari pergeseran posisi angka nol pada skala utama.',
      finalResult: 'Penjelasan lengkap ditunjukkan pada Opsi B.',
      optionAnalysis: {
        A: 'Salah, berada dalam rentang cm yang sama tidak berarti nilainya sama.',
        B: 'Benar, menguraikan pembacaan masing-masing skala dan menjelaskan selisih $0{,}45\\ \\text{cm}$.',
        C: 'Salah, kedua gambar menggunakan skala sentimeter (ketelitian $0{,}01\\ \\text{cm}$).',
        D: 'Salah, miskonsepsi umum: membandingkan angka nonius tanpa melihat skala utama.',
        E: 'Salah, setiap pembacaan berdiri sendiri dan dapat langsung diselisihkan.',
      },
      formulaHighlights: [
        'Urutan prioritas perbandingan: Skala Utama dulu, baru Skala Nonius!',
      ],
      mrJoReminder:
        'Jangan pernah menilai benda lebih tebal hanya karena angka noniusnya lebih besar! Lihat dulu skala utamanya: $2{,}83\\ \\text{cm}$ jelas lebih besar daripada $2{,}38\\ \\text{cm}$.',
    },
    narratorQuestionScript:
      'Soal nomor 24. Perhatikan ilustrasi pengukuran keping A dan keping B pada rentang 2 hingga 3 sentimeter. Pernyataan analisis manakah yang paling tepat menjelaskan perbedaan hasil kedua pengukuran tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah B. Keping A menunjukkan skala utama 2,3 sentimeter dan nonius ke-8 berimpit, sehingga terbaca 2,38 sentimeter. Keping B menunjukkan skala utama 2,8 sentimeter dan nonius ke-3 berimpit, sehingga terbaca 2,83 sentimeter. Selisih kedua pengukuran tersebut adalah 0,45 sentimeter.',
  },

  // INDIKATOR 13 — Membaca Hasil Pengukuran Jangka Sorong
  {
    id: 25,
    indicatorNumber: 13,
    indicatorTitle: 'Membaca Hasil Pengukuran Jangka Sorong',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Seorang siswa SMA Negeri 23 Batam mengukur tebal sebuah blok kalibrasi standar di laboratorium menggunakan jangka sorong berketelitian $\\text{NST} = 0{,}01\\ \\text{cm}$. Untuk laporan ilmiah sesuai aturan ketidakpastian tunggal ($\\Delta x = \\frac{1}{2} \\text{NST}$), hasil pengukuran harus ditulis dalam format $(x_0 \\pm \\Delta x)\\ \\text{cm}$.',
    visual: {
      kind: 'caliper',
      title: 'Pembacaan Jangka Sorong Blok Kalibrasi Laboratorium',
      readingCm: 5.28,
      caption: 'Tentukan skala utama dan garis nonius berimpit, lalu laporkan beserta ketidakpastian pengukurannya.',
    },
    question:
      'Berdasarkan pembacaan skala utama dan skala nonius pada gambar, hasil pengukuran tebal blok kalibrasi beserta ketidakpastiannya yang tepat adalah ...',
    options: {
      A: '$(5{,}20 \\pm 0{,}01)\\ \\text{cm}$',
      B: '$(5{,}28 \\pm 0{,}01)\\ \\text{cm}$',
      C: '$(5{,}38 \\pm 0{,}005)\\ \\text{cm}$',
      D: '$(5{,}28 \\pm 0{,}005)\\ \\text{cm}$',
      E: '$(5{,}82 \\pm 0{,}005)\\ \\text{cm}$',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Pembacaan jangka sorong: $x_0 = \\text{SU} + (\\text{SN} \\times \\text{NST})$. Ketidakpastian pengukuran tunggal adalah $\\Delta x = \\frac{1}{2} \\times \\text{NST} = \\frac{1}{2} \\times 0{,}01\\ \\text{cm} = 0{,}005\\ \\text{cm}$.',
    explanation: {
      basicConcept:
        'Pelaporan hasil ukur tunggal dalam Fisika Kelas X Kurikulum Merdeka menuntut penulisan nilai terbaca $x_0$ disertai setengah nilai skala terkecil ($\\frac{1}{2}\\text{NST}$).',
      knownInfo: [
        'Skala utama di kiri nol nonius $= 5{,}2\\ \\text{cm}$',
        'Garis nonius berimpit $=$ garis ke-$8$',
        '$\\text{NST} = 0{,}01\\ \\text{cm}$',
      ],
      askedInfo: 'Penulisan hasil ukur lengkap $(x_0 \\pm \\Delta x)\\ \\text{cm}$.',
      mainFormula: 'x_0 = \\text{SU} + (\\text{SN} \\times 0{,}01\\ \\text{cm}),\\qquad \\Delta x = \\frac{1}{2} \\times \\text{NST}',
      systematicSteps: [
        'Baca skala utama di kiri nol nonius: $5{,}2\\ \\text{cm}$.',
        'Baca garis nonius yang sejajar dengan skala utama ($6{,}0\\ \\text{cm}$): garis ke-$8$ ($0{,}08\\ \\text{cm}$).',
        'Jumlahkan: $x_0 = 5{,}2 + 0{,}08 = 5{,}28\\ \\text{cm}$.',
        'Hitung ketidakpastian tunggal: $\\Delta x = \\frac{1}{2} \\times 0{,}01 = 0{,}005\\ \\text{cm}$.',
      ],
      substitution: '$$x_0 = 5{,}2 + 0{,}08,\\qquad \\Delta x = \\frac{1}{2} \\times 0{,}01$$',
      calculation: '$$x = (5{,}28 \\pm 0{,}005)\\ \\text{cm}$$',
      finalResult: '$(5{,}28 \\pm 0{,}005)\\ \\text{cm}$ (Opsi D).',
      optionAnalysis: {
        A: 'Salah, mengabaikan skala nonius ke-8 dan ketidakpastian bukan $\\frac{1}{2}\\text{NST}$.',
        B: 'Salah, nilai $0{,}01\\ \\text{cm}$ adalah NST, bukan setengah NST.',
        C: 'Salah, angka nol nonius belum melewati $5{,}3\\ \\text{cm}$.',
        D: 'Benar, pembacaan $5{,}28\\ \\text{cm}$ dan ketidakpastian $\\pm 0{,}005\\ \\text{cm}$ tepat.',
        E: 'Salah, tertukar antara angka persepuluhan dan perseratusan.',
      },
      formulaHighlights: [
        '$\\Delta x_{\\text{tunggal}} = \\frac{1}{2} \\times \\text{NST} = 0{,}005\\ \\text{cm}$',
      ],
      mrJoReminder:
        'Untuk pengukuran tunggal jangka sorong dengan $\\text{NST} = 0{,}01\\ \\text{cm}$, nilai ketidakpastiannya selalu setengahnya, yaitu $0{,}005\\ \\text{cm}$!',
    },
    narratorQuestionScript:
      'Soal nomor 25. Perhatikan gambar jangka sorong pengukuran blok kalibrasi dengan nilai skala terkecil 0,01 sentimeter. Tentukan hasil pengukuran lengkap beserta ketidakpastian pengukuran tunggalnya!',
    narratorExplanationScript:
      'Jawaban benar adalah D. Skala utama di sebelah kiri nol nonius adalah 5,2 sentimeter dan garis nonius ke-8 berimpit lurus, sehingga nilai terbacanya 5,28 sentimeter. Karena ketidakpastian pengukuran tunggal adalah setengah kali nilai skala terkecil, yaitu setengah kali 0,01 sama dengan 0,005 sentimeter, maka penulisan yang benar adalah 5,28 plus minus 0,005 sentimeter.',
  },
  {
    id: 26,
    indicatorNumber: 13,
    indicatorTitle: 'Membaca Hasil Pengukuran Jangka Sorong',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Saat praktikum berlangsung, seorang siswa melihat skala jangka sorong seperti pada gambar berikut. Ia ingin memastikan prosedur pembacaan berurutan yang bebas dari kesalahan paralaks dan salah tafsir garis berimpit.',
    visual: {
      kind: 'caliper',
      title: 'Analisis Prosedur Pembacaan Jangka Sorong',
      readingCm: 1.84,
      caption: 'Perhatikan posisi angka 0 nonius dan garis nonius ke-4 terhadap skala utama.',
    },
    question:
      'Urutan langkah analisis pembacaan jangka sorong yang paling tepat sesuai gambar tersebut adalah ...',
    options: {
      A: 'Melihat garis angka $10$ pada nonius terlebih dahulu ($2{,}74\\ \\text{cm}$), lalu menguranginya dengan $1{,}0\\ \\text{cm}$ sehingga terbaca $1{,}74\\ \\text{cm}$.',
      B: 'Membaca garis skala utama tepat di sebelah kiri angka $0$ nonius yaitu $1{,}8\\ \\text{cm}$, kemudian mencari satu garis nonius yang paling sejajar lurus dengan garis skala utama (garis ke-$4$, bernilai $0{,}04\\ \\text{cm}$) tegak lurus dari atas skala, lalu menjumlahkannya menjadi $1{,}84\\ \\text{cm}$.',
      C: 'Membaca garis skala utama tepat di sebelah kanan angka $0$ nonius ($1{,}9\\ \\text{cm}$), lalu menguranginya dengan garis nonius yang berimpit ($0{,}04\\ \\text{cm}$) menjadi $1{,}86\\ \\text{cm}$.',
      D: 'Mencari garis nonius yang berimpit di posisi $2{,}2\\ \\text{cm}$ pada skala utama sehingga hasil pengukurannya langsung dibaca $2{,}20\\ \\text{cm}$.',
      E: 'Membaca skala utama sebesar $1{,}8\\ \\text{cm}$ dan menganggap seluruh garis nonius ke-$4$ bernilai $0{,}4\\ \\text{cm}$ sehingga hasilnya $2{,}2\\ \\text{cm}$.',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Pembacaan yang benar dilakukan secara tegak lurus mata terhadap skala (menghindari paralaks), membaca SU di sebelah kiri nol nonius, lalu menambahkan pembacaan garis nonius yang paling sejajar.',
    explanation: {
      basicConcept:
        'Ketepatan membaca jangka sorong bergantung pada posisi pandang tegak lurus dan aturan pembacaan dua tahap: Skala Utama + Skala Nonius.',
      knownInfo: [
        'Angka $0$ nonius berada antara $1{,}8\\ \\text{cm}$ dan $1{,}9\\ \\text{cm}$',
        'Garis nonius ke-$4$ tepat sejajar dengan garis $2{,}2\\ \\text{cm}$ pada skala utama',
      ],
      askedInfo: 'Prosedur pembacaan jangka sorong yang benar sesuai gambar.',
      mainFormula: 'x = 1{,}8\\ \\text{cm} + (4 \\times 0{,}01\\ \\text{cm}) = 1{,}84\\ \\text{cm}',
      systematicSteps: [
        'Arahkan pandangan mata tegak lurus bidang skala untuk menghindari kesalahan paralaks.',
        'Catat garis skala utama tepat di sebelah kiri nol nonius: $1{,}8\\ \\text{cm}$.',
        'Cari satu garis nonius yang membentuk satu garis lurus dengan skala utama: garis ke-$4$.',
        'Jumlahkan $1{,}8 + 0{,}04 = 1{,}84\\ \\text{cm}$.',
      ],
      substitution: '$$x = 1{,}8\\ \\text{cm} + 0{,}04\\ \\text{cm}$$',
      calculation: '$$x = 1{,}84\\ \\text{cm}$$',
      finalResult: 'Langkah pada Opsi B benar seluruhnya dan menghasilkan $1{,}84\\ \\text{cm}$.',
      optionAnalysis: {
        A: 'Salah, bukan prosedur standar pembacaan jangka sorong.',
        B: 'Benar, langkah-langkah akurat, bebas paralaks, dan hasil $1{,}84\\ \\text{cm}$ tepat.',
        C: 'Salah, skala utama tidak dibaca di sebelah kanan lalu dikurangi.',
        D: 'Salah, nilai $2{,}2\\ \\text{cm}$ adalah titik berimpitnya garis ke-4, bukan ukuran benda.',
        E: 'Salah, garis ke-4 nonius bernilai $0{,}04\\ \\text{cm}$, bukan $0{,}4\\ \\text{cm}$.',
      },
      formulaHighlights: [
        'Anti-paralaks: Mata wajib tegak lurus bidang skala',
        'Nilai pada titik berimpit di skala utama ($2{,}2\\ \\text{cm}$) BUKAN hasil ukur!',
      ],
      mrJoReminder:
        'Awas jebakan! Angka $2{,}2\\ \\text{cm}$ tempat garis berimpit itu bukan hasil pengukuran, melainkan titik pertemuan garis. Hasil ukur tetap dimulai dari posisi angka NOL nonius!',
    },
    narratorQuestionScript:
      'Soal nomor 26. Perhatikan gambar jangka sorong berikut ini. Manakah urutan langkah analisis pembacaan jangka sorong yang paling tepat sesuai gambar tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah B. Pertama, arahkan pandangan mata tegak lurus untuk mencegah kesalahan paralaks dan baca skala utama tepat di sebelah kiri angka nol nonius yaitu 1,8 sentimeter. Kedua, cari garis nonius yang paling lurus sejajar dengan skala utama yaitu garis ke-4 bernilai 0,04 sentimeter, lalu jumlahkan menjadi 1,84 sentimeter.',
  },

  // INDIKATOR 14 — Fungsi Bagian Jangka Sorong
  {
    id: 27,
    indicatorNumber: 14,
    indicatorTitle: 'Fungsi Bagian Jangka Sorong',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Di laboratorium fisika, seorang siswa mengukur sebuah pipa logam berongga menggunakan jangka sorong. Pengukuran diameter luar pipa memakai bagian (1) menghasilkan $3{,}24\\ \\text{cm}$, pengukuran diameter dalam lubang pipa memakai bagian (2) menghasilkan $2{,}64\\ \\text{cm}$, dan pengukuran kedalaman celah pipa memakai bagian (3) menghasilkan $4{,}50\\ \\text{cm}$.',
    visual: {
      kind: 'caliper',
      title: 'Bagian-Bagian Jangka Sorong Bernomor 1–5',
      readingCm: 3.24,
      numberedParts: true,
      caption: 'Amati posisi nomor 1, 2, 3, 4, dan 5 pada skema jangka sorong di bagian atas.',
    },
    question:
      'Berdasarkan penggunaan bagian-bagian jangka sorong tersebut, ketebalan dinding pipa logam dan pasangan nomor bagian yang digunakan berturut-turut untuk mengukur diameter luar, diameter dalam, dan kedalaman adalah ...',
    options: {
      A: '$0{,}60\\ \\text{cm}$; menggunakan bagian (1), (2), dan (3)',
      B: '$0{,}30\\ \\text{cm}$; menggunakan bagian (2), (1), dan (3)',
      C: '$0{,}60\\ \\text{cm}$; menggunakan bagian (1), (3), dan (5)',
      D: '$0{,}30\\ \\text{cm}$; menggunakan bagian (1) rahang luar, (2) rahang dalam, dan (3) batang pengukur kedalaman',
      E: '$0{,}15\\ \\text{cm}$; menggunakan bagian (1), (4), dan (5)',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Ketebalan dinding pipa silinder adalah setengah dari selisih diameter luar dan diameter dalam: $t = \\frac{D_{\\text{luar}} - D_{\\text{dalam}}}{2}$. Bagian (1) rahang luar, (2) rahang dalam, (3) batang pengukur kedalaman.',
    explanation: {
      basicConcept:
        'Diameter pipa terdiri atas dua kali ketebalan dinding ditambah diameter rongga dalam ($D_{\\text{luar}} = D_{\\text{dalam}} + 2t$). Selain itu, setiap bagian jangka sorong memiliki fungsi geometris spesifik.',
      knownInfo: [
        'Diameter luar $D_{\\text{luar}} = 3{,}24\\ \\text{cm}$',
        'Diameter dalam $D_{\\text{dalam}} = 2{,}64\\ \\text{cm}$',
        'Kedalaman $= 4{,}50\\ \\text{cm}$',
      ],
      askedInfo: 'Tebal dinding pipa $t$ serta identifikasi bagian (1), (2), dan (3).',
      mainFormula: 't_{\\text{dinding}} = \\frac{D_{\\text{luar}} - D_{\\text{dalam}}}{2}',
      systematicSteps: [
        'Hitung selisih diameter: $3{,}24 - 2{,}64 = 0{,}60\\ \\text{cm}$.',
        'Karena diameter mencakup dua sisi dinding (kiri dan kanan), bagi 2: $0{,}60 / 2 = 0{,}30\\ \\text{cm}$.',
        'Cocokkan nomor skema: (1) rahang luar, (2) rahang dalam, (3) batang pengukur kedalaman.',
      ],
      substitution: '$$t = \\frac{3{,}24\\ \\text{cm} - 2{,}64\\ \\text{cm}}{2}$$',
      calculation: '$$t = \\frac{0{,}60}{2} = 0{,}30\\ \\text{cm}$$',
      finalResult: 'Tebal dinding pipa $0{,}30\\ \\text{cm}$, diukur berturut-turut dengan bagian (1), (2), dan (3) (Opsi D).',
      optionAnalysis: {
        A: 'Salah, $0{,}60\\ \\text{cm}$ adalah dua kali tebal dinding pipa (lupa dibagi 2).',
        B: 'Salah, urutan bagian diameter luar dan diameter dalam tertukar.',
        C: 'Salah, tebal dinding dan nomor bagian tidak tepat.',
        D: 'Benar, perhitungan tebal dinding $0{,}30\\ \\text{cm}$ dan identifikasi bagian akurat.',
        E: 'Salah, pembagian tidak tepat dan (4)/(5) adalah skala, bukan rahang pengukur.',
      },
      formulaHighlights: [
        'Tebal dinding pipa $t = \\frac{D_{\\text{luar}} - D_{\\text{dalam}}}{2}$',
      ],
      mrJoReminder:
        'Hati-hati! Selisih diameter luar dan diameter dalam pipa adalah DUA kali ketebalan dinding, karena dinding pipa ada di kedua sisi!',
    },
    narratorQuestionScript:
      'Soal nomor 27. Seorang siswa mengukur pipa logam berongga dengan jangka sorong. Diameter luarnya 3,24 sentimeter, diameter dalamnya 2,64 sentimeter, dan kedalamannya 4,50 sentimeter. Berapakah ketebalan dinding pipa tersebut dan pasangan nomor bagian manakah pada skema yang dipakai berturut-turut untuk diameter luar, diameter dalam, dan kedalaman?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Selisih diameter luar dan dalam adalah 3,24 dikurangi 2,64 sama dengan 0,60 sentimeter. Karena diameter melewati dua sisi dinding pipa, ketebalan satu dinding adalah 0,60 dibagi 2 sama dengan 0,30 sentimeter. Bagian yang digunakan berturut-turut adalah nomor 1 rahang luar, nomor 2 rahang dalam, dan nomor 3 batang pengukur kedalaman.',
  },
  {
    id: 28,
    indicatorNumber: 14,
    indicatorTitle: 'Fungsi Bagian Jangka Sorong',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Perhatikan skema konstruksi jangka sorong bernomor 1 hingga 5 pada gambar di bawah ini. Seorang teknisi laboratorium ingin memeriksa kesesuaian fungsi setiap komponen sebelum siswa kelas X menggunakannya pada praktikum.',
    visual: {
      kind: 'caliper',
      title: 'Diagram Identifikasi Komponen Jangka Sorong',
      readingCm: 2.15,
      numberedParts: true,
      caption: 'Cocokkan setiap nomor 1–5 dengan fungsi mekanik dan pembacaan skalanya.',
    },
    question:
      'Pernyataan yang paling tepat mengenai fungsi komponen-komponen bernomor pada jangka sorong tersebut adalah ...',
    options: {
      A: 'Nomor (1) mengukur diameter dalam tabung, sedangkan nomor (2) menjepit sisi luar silinder.',
      B: 'Nomor (3) berfungsi mengunci posisi rahang geser agar skala tidak bergeser.',
      C: 'Nomor (4) adalah skala nonius yang menunjukkan ketelitian $0{,}01\\ \\text{cm}$, sedangkan nomor (5) adalah skala utama.',
      D: 'Nomor (2) berfungsi mengukur kedalaman lubang buntu pada blok mesin.',
      E: 'Nomor (1) rahang luar untuk mengukur dimensi luar, nomor (2) rahang dalam untuk mengukur diameter dalam celah/lubang, nomor (3) batang pengukur kedalaman untuk kedalaman lubang, nomor (4) skala utama, dan nomor (5) skala nonius untuk meningkatkan ketelitian hingga $0{,}01\\ \\text{cm}$.',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Jangka sorong memiliki 5 komponen utama yang diuji: rahang luar (dimensi luar), rahang dalam (dimensi dalam), batang kedalaman (kedalaman lubang), skala utama (pembacaan kasar 0,1 cm), dan skala nonius (pembacaan halus 0,01 cm).',
    explanation: {
      basicConcept:
        'Setiap bagian mekanik pada jangka sorong bekerja serentak pada satu pergeseran rahang, sehingga pembacaan di skala utama dan nonius berlaku untuk pengukuran rahang luar, rahang dalam, maupun batang kedalaman.',
      knownInfo: [
        'Skema jangka sorong bernomor (1) rahang bawah/luar, (2) rahang atas/dalam, (3) tangkai ujung kanan, (4) skala batang utama, (5) skala geser.',
      ],
      askedInfo: 'Pasangan fungsi seluruh bagian bernomor 1 hingga 5 yang benar.',
      mainFormula: '\\text{Fungsi Jangka Sorong} = \\{\\text{Luar}, \\text{Dalam}, \\text{Kedalaman}, \\text{SU}, \\text{SN}\\}',
      systematicSteps: [
        'Identifikasi (1): rahang luar (bawah) menjepit sisi luar benda.',
        'Identifikasi (2): rahang dalam (atas) masuk ke dalam lubang/celah.',
        'Identifikasi (3): batang/ekor pengukur kedalaman lubang.',
        'Identifikasi (4): skala utama pada batang tetap.',
        'Identifikasi (5): skala nonius pada pelat geser.',
      ],
      substitution: 'Seluruh 5 fungsi pada Opsi E sesuai dengan nomor pada skema.',
      calculation: 'Evaluasi opsi A–D menemukan pertukaran fungsi pada masing-masing opsi.',
      finalResult: 'Opsi E memuat fungsi lengkap kelima bagian jangka sorong secara akurat.',
      optionAnalysis: {
        A: 'Salah, fungsi nomor (1) dan (2) terbalik.',
        B: 'Salah, nomor (3) di ujung kanan batang adalah pengukur kedalaman, bukan sekrup pengunci.',
        C: 'Salah, fungsi nomor (4) skala utama dan (5) skala nonius terbalik.',
        D: 'Salah, pengukur kedalaman adalah nomor (3), bukan (2).',
        E: 'Benar, seluruh lima bagian dan fungsinya tepat.',
      },
      formulaHighlights: [
        'Rahang Bawah = Sisi Luar | Rahang Atas = Sisi Dalam | Ekor Kanan = Kedalaman',
      ],
      mrJoReminder:
        'Ingat prinsip sederhana dari MR JO: Rahang besar di bawah menjepit luar, rahang runcing di atas masuk ke dalam lubang, dan batang tipis di ekor menyelam mengukur kedalaman!',
    },
    narratorQuestionScript:
      'Soal nomor 28. Perhatikan diagram jangka sorong bernomor 1 sampai 5. Pernyataan manakah yang paling tepat menjelaskan fungsi masing-masing komponen bernomor pada jangka sorong tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Nomor 1 adalah rahang luar untuk mengukur dimensi luar benda, nomor 2 adalah rahang dalam untuk diameter dalam atau celah, nomor 3 adalah batang pengukur kedalaman, nomor 4 adalah skala utama, dan nomor 5 adalah skala nonius yang memberikan ketelitian hingga 0,01 sentimeter.',
  },

  // INDIKATOR 15 — Konsep Pengukuran dalam Kehidupan Sehari-hari
  {
    id: 29,
    indicatorNumber: 15,
    indicatorTitle: 'Konsep Pengukuran dalam Kehidupan Sehari-hari',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Sebuah bengkel fabrikasi komponen elektronik di kawasan industri Batamindo menetapkan standar toleransi ketebalan pelat konektor baterai sebesar $(4{,}50 \\pm 0{,}02)\\ \\text{mm}$. Seorang inspektur kualitas melakukan pengukuran ulang pada tiga sampel produksi (Sampel X, Y, dan Z) masing-masing sebanyak tiga kali menggunakan mikrometer sekrup untuk mengevaluasi kelayakan produk.',
    visual: {
      kind: 'table',
      title: 'Tabel 9. Data Uji Ketebalan Sampel Konektor Batamindo',
      headers: ['Sampel', 'Uji 1 (mm)', 'Uji 2 (mm)', 'Uji 3 (mm)', 'Standar Lolos'],
      rows: [
        ['Sampel X', '$4{,}49$', '$4{,}51$', '$4{,}50$', '$4{,}48\\text{--}4{,}52\\ \\text{mm}$'],
        ['Sampel Y', '$4{,}53$', '$4{,}54$', '$4{,}52$', '$4{,}48\\text{--}4{,}52\\ \\text{mm}$'],
        ['Sampel Z', '$4{,}44$', '$4{,}45$', '$4{,}46$', '$4{,}48\\text{--}4{,}52\\ \\text{mm}$'],
      ],
      caption: 'Hitung rata-rata tiap sampel dan bandingkan dengan batas toleransi.',
    },
    question:
      'Berdasarkan analisis rata-rata hasil pengukuran ketiga sampel terhadap standar toleransi, kesimpulan kontrol kualitas yang paling tepat adalah ...',
    options: {
      A: 'Sampel X ($\\bar{x} = 4{,}50\\ \\text{mm}$) dan Sampel Y ($\\bar{x} = 4{,}53\\ \\text{mm}$) lolos standar karena selisihnya hanya $0{,}01\\ \\text{mm}$ dari batas.',
      B: 'Semua sampel tidak lolos karena hasil Uji 1, Uji 2, dan Uji 3 pada setiap sampel tidak identik.',
      C: 'Hanya Sampel X yang lolos standar toleransi dengan rata-rata $4{,}50\\ \\text{mm}$, sedangkan Sampel Y ($\\bar{x} = 4{,}53\\ \\text{mm}$) melebihi batas atas dan Sampel Z ($\\bar{x} = 4{,}45\\ \\text{mm}$) di bawah batas bawah.',
      D: 'Sampel Z lolos standar karena seluruh hasil pengukurannya sangat konsisten di sekitar $4{,}45\\ \\text{mm}$.',
      E: 'Hanya Sampel Y yang lolos standar karena memiliki ukuran rata-rata paling besar sehingga paling kuat.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Pengukuran berulang memperkecil kesalahan acak melalui nilai rata-rata $\\bar{x} = \\frac{\\sum x_i}{n}$. Produk dinyatakan lolos apabila $\\bar{x}$ berada di dalam rentang toleransi $[4{,}48;\\ 4{,}52]\\ \\text{mm}$.',
    explanation: {
      basicConcept:
        'Dalam industri manufaktur, presisi (konsistensi nilai berulang seperti pada Sampel Z) belum tentu berarti akurat atau memenuhi standar jika nilainya menyimpang dari target toleransi.',
      knownInfo: [
        'Batas toleransi: $4{,}50 - 0{,}02 = 4{,}48\\ \\text{mm}$ sampai $4{,}50 + 0{,}02 = 4{,}52\\ \\text{mm}$',
        'Sampel X: $4{,}49;\\ 4{,}51;\\ 4{,}50$',
        'Sampel Y: $4{,}53;\\ 4{,}54;\\ 4{,}52$',
        'Sampel Z: $4{,}44;\\ 4{,}45;\\ 4{,}46$',
      ],
      askedInfo: 'Rata-rata tiap sampel dan keputusan lolos/tidak lolos toleransi.',
      mainFormula: '\\bar{x} = \\frac{x_1 + x_2 + x_3}{3}',
      systematicSteps: [
        'Hitung $\\bar{x}_X = (4{,}49 + 4{,}51 + 4{,}50)/3 = 13{,}50/3 = 4{,}50\\ \\text{mm}$ (masuk rentang $4{,}48\\text{--}4{,}52$).',
        'Hitung $\\bar{x}_Y = (4{,}53 + 4{,}54 + 4{,}52)/3 = 13{,}59/3 = 4{,}53\\ \\text{mm}$ ($> 4{,}52$, gagal).',
        'Hitung $\\bar{x}_Z = (4{,}44 + 4{,}45 + 4{,}46)/3 = 13{,}35/3 = 4{,}45\\ \\text{mm}$ ($< 4{,}48$, gagal).',
      ],
      substitution:
        '$$\\bar{x}_X = \\frac{13{,}50}{3},\\quad \\bar{x}_Y = \\frac{13{,}59}{3},\\quad \\bar{x}_Z = \\frac{13{,}35}{3}$$',
      calculation:
        '$$\\bar{x}_X = 4{,}50\\ \\text{mm};\\quad \\bar{x}_Y = 4{,}53\\ \\text{mm};\\quad \\bar{x}_Z = 4{,}45\\ \\text{mm}$$',
      finalResult: 'Hanya Sampel X yang lolos toleransi dengan rata-rata $4{,}50\\ \\text{mm}$ (Opsi C).',
      optionAnalysis: {
        A: 'Salah, $4{,}53\\ \\text{mm}$ berada di luar batas maksimum $4{,}52\\ \\text{mm}$ sehingga ditolak.',
        B: 'Salah, variasi kecil antar-uji wajar dan selama dalam batas toleransi tetap lolos.',
        C: 'Benar, perhitungan rata-rata dan evaluasi batas toleransi tepat.',
        D: 'Salah, Sampel Z presisi tetapi tidak akurat terhadap target $4{,}50\\ \\text{mm}$.',
        E: 'Salah, komponen yang terlalu tebal tidak dapat dipasang pada konektor.',
      },
      formulaHighlights: [
        'Rentang toleransi: $x_0 - \\Delta x \\le \\bar{x} \\le x_0 + \\Delta x$',
      ],
      mrJoReminder:
        'Presisi artinya hasil ukur konsisten berdekatan, sedangkan akurat artinya dekat dengan nilai target yang benar. Sampel Z itu presisi, tapi tidak akurat!',
    },
    narratorQuestionScript:
      'Soal nomor 29. Standar toleransi tebal konektor di Batamindo adalah 4,50 plus minus 0,02 milimeter. Perhatikan tabel tiga kali uji untuk Sampel X, Sampel Y, dan Sampel Z. Berdasarkan nilai rata-rata masing-masing sampel terhadap rentang toleransi, kesimpulan kontrol kualitas manakah yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Rata-rata Sampel X adalah 4,50 milimeter, tepat berada di dalam rentang toleransi 4,48 hingga 4,52 milimeter sehingga lolos. Sementara rata-rata Sampel Y sebesar 4,53 milimeter melebihi batas atas dan Sampel Z sebesar 4,45 milimeter berada di bawah batas bawah.',
  },
  {
    id: 30,
    indicatorNumber: 15,
    indicatorTitle: 'Konsep Pengukuran dalam Kehidupan Sehari-hari',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Dalam kehidupan sehari-hari dan dunia kerja, kesalahan memilih alat ukur dapat berakibat fatal. Seorang montir hendak mengganti kawat tembaga gulungan dinamo berdiameter sekitar $0{,}85\\ \\text{mm}$, sementara seorang penjahit mengukur panjang kain seragam sekolah sepanjang $2{,}5\\ \\text{m}$, dan seorang teknisi bengkel memeriksa diameter dalam pipa berdiameter $3{,}4\\ \\text{cm}$.',
    visual: {
      kind: 'table',
      title: 'Tabel 10. Perbandingan Nilai Skala Terkecil (NST) Alat Ukur Panjang',
      headers: ['Alat Ukur', 'Nilai Skala Terkecil (NST)', 'Jangkauan Umum'],
      rows: [
        ['Meteran pita / Mistar', '$1\\ \\text{mm}$ ($0{,}1\\ \\text{cm}$)', 'Hingga $100\\text{--}300\\ \\text{cm}$'],
        ['Jangka Sorong', '$0{,}1\\ \\text{mm}$ ($0{,}01\\ \\text{cm}$)', 'Hingga $15\\text{--}30\\ \\text{cm}$'],
        ['Mikrometer Sekrup', '$0{,}01\\ \\text{mm}$', 'Hingga $2{,}5\\ \\text{cm}$ ($25\\ \\text{mm}$)'],
      ],
      caption: 'Kesesuaian ketelitian dan jangkauan instrumen ukur panjang.',
    },
    question:
      'Evaluasi pemilihan alat ukur yang paling tepat dan rasional untuk ketiga aktivitas tersebut adalah ...',
    options: {
      A: 'Diameter kawat dinamo ($0{,}85\\ \\text{mm}$) diukur dengan mikrometer sekrup untuk ketelitian hingga $0{,}01\\ \\text{mm}$, diameter dalam pipa ($3{,}4\\ \\text{cm}$) dengan rahang dalam jangka sorong, dan panjang kain ($2{,}5\\ \\text{m}$) dengan meteran pita.',
      B: 'Ketiga objek sebaiknya diukur menggunakan mikrometer sekrup karena memiliki ketelitian paling tinggi sehingga hasilnya pasti paling akurat.',
      C: 'Diameter kawat dinamo cukup diukur menggunakan mistar agar lebih cepat, sedangkan panjang kain diukur memakai jangka sorong.',
      D: 'Diameter dalam pipa $3{,}4\\ \\text{cm}$ paling tepat diukur menggunakan mikrometer sekrup karena lebih presisi daripada jangka sorong.',
      E: 'Pemilihan alat ukur tidak memengaruhi ketepatan hasil selama pengamat membaca angka secara berulang-ulang.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Pemilihan alat ukur wajib mempertimbangkan kesesuaian jangkauan ukur, geometri objek (luar/dalam), dan tingkat ketelitian (NST) yang dibutuhkan.',
    explanation: {
      basicConcept:
        'Alat paling teliti tidak selalu cocok untuk semua benda; kapasitas jangkauan dan bentuk rahang alat ukur menentukan kelayakan penggunaannya.',
      knownInfo: [
        'Kawat dinamo $\\approx 0{,}85\\ \\text{mm}$',
        'Panjang kain $= 2{,}5\\ \\text{m}$',
        'Diameter dalam pipa $= 3{,}4\\ \\text{cm}$ ($34\\ \\text{mm}$)',
      ],
      askedInfo: 'Pasangan alat ukur paling tepat untuk ketiganya.',
      mainFormula: '\\text{Syarat Alat Ukur}: \\text{Jangkauan} \\ge \\text{Ukuran Benda} \\;\\&\\; \\text{NST} \\ll \\text{Toleransi}',
      systematicSteps: [
        'Kawat $0{,}85\\ \\text{mm}$ memerlukan NST $0{,}01\\ \\text{mm}$ -> Mikrometer sekrup.',
        'Diameter dalam pipa $3{,}4\\ \\text{cm}$ melebihi kapasitas mikrometer ($2{,}5\\ \\text{cm}$) dan berbentuk lubang -> Rahang dalam jangka sorong.',
        'Kain $2{,}5\\ \\text{m}$ jauh melampaui jangkauan jangka sorong -> Meteran pita.',
      ],
      substitution: 'Kesesuaian kapasitas & NST mengonfirmasi Opsi A.',
      calculation: 'Hanya Opsi A yang memenuhi seluruh syarat teknis.',
      finalResult: 'Opsi A merupakan evaluasi pemilihan alat ukur yang paling tepat.',
      optionAnalysis: {
        A: 'Benar, mempertimbangkan ketelitian, jangkauan, dan geometri benda.',
        B: 'Salah, mikrometer sekrup maksimal $25\\ \\text{mm}$ dan tidak dapat mengukur panjang kain $2{,}5\\ \\text{m}$ atau lubang pipa.',
        C: 'Salah, mistar (NST $1\\ \\text{mm}$) tidak bisa membaca $0{,}85\\ \\text{mm}$ secara akurat.',
        D: 'Salah, $3{,}4\\ \\text{cm} = 34\\ \\text{mm}$ melebihi kapasitas mikrometer standar ($25\\ \\text{mm}$) serta butuh rahang dalam.',
        E: 'Salah, pengulangan dengan alat ber-NST kasar tetap menghasilkan kesalahan skala besar.',
      },
      formulaHighlights: [
        'Pilih alat ukur berdasarkan: (1) Ketelitian/NST, (2) Kapasitas jangkauan, (3) Bentuk rahang/akses benda.',
      ],
      mrJoReminder:
        'Alat ukur yang paling hebat adalah alat ukur yang TEPAT guna! Jangan memaksakan mikrometer sekrup untuk mengukur panjang baju atau lubang pipa besar.',
    },
    narratorQuestionScript:
      'Soal nomor 30. Terdapat tiga pekerjaan pengukuran: mengukur kawat dinamo 0,85 milimeter, panjang kain 2,5 meter, dan diameter dalam pipa 3,4 sentimeter. Evaluasi pemilihan alat ukur manakah yang paling tepat untuk ketiga aktivitas tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah A. Kawat tipis 0,85 milimeter membutuhkan ketelitian 0,01 milimeter sehingga tepat diukur dengan mikrometer sekrup. Diameter dalam pipa 3,4 sentimeter membutuhkan rahang dalam dan kapasitas di atas 2,5 sentimeter sehingga tepat menggunakan jangka sorong. Sedangkan kain sepanjang 2,5 meter menggunakan meteran pita.',
  },

  // INDIKATOR 16 — Membaca Mikrometer Sekrup
  {
    id: 31,
    indicatorNumber: 16,
    indicatorTitle: 'Membaca Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Di bengkel pemesinan presisi kawasan Batu Ampar, seorang siswa mengukur ketebalan sebuah pelat baja tipis menggunakan mikrometer sekrup berketelitian $0{,}01\\ \\text{mm}$. Perhatikan posisi tepi selubung putar terhadap tanda skala bawah ($0{,}5\\ \\text{mm}$) pada skala utama.',
    visual: {
      kind: 'micrometer',
      title: 'Hasil Pengukuran Mikrometer Sekrup Pelat Baja',
      readingMm: 6.74,
      caption: 'Amati garis skala utama atas (1 mm), skala bawah (0,5 mm), dan garis skala putar yang segaris dengan sumbu utama.',
    },
    question:
      'Berdasarkan gambar mikrometer sekrup tersebut, ketebalan pelat baja yang terukur adalah ...',
    options: {
      A: '$6{,}24\\ \\text{mm}$',
      B: '$6{,}54\\ \\text{mm}$',
      C: '$6{,}64\\ \\text{mm}$',
      D: '$6{,}74\\ \\text{mm}$',
      E: '$7{,}24\\ \\text{mm}$',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Hasil ukur mikrometer sekrup adalah $\\text{SU} + (\\text{SP} \\times 0{,}01\\ \\text{mm})$. Jika tanda setengah milimeter ($0{,}5\\ \\text{mm}$) di bagian bawah skala utama terlihat melewati angka bulat terakhir, nilai tersebut wajib ditambahkan ke $\\text{SU}$.',
    explanation: {
      basicConcept:
        'Skala utama pada sleeve memiliki pembagian atas setiap $1\\ \\text{mm}$ dan pembagian bawah setiap $0{,}5\\ \\text{mm}$. Skala putar (thimble) memiliki 50 skala dengan nilai $0{,}01\\ \\text{mm}$ tiap skala.',
      knownInfo: [
        'Garis atas terakhir terlihat $= 6\\ \\text{mm}$',
        'Garis bawah $0{,}5\\ \\text{mm}$ setelah angka $6$ terlihat jelas $\\rightarrow \\text{SU} = 6{,}5\\ \\text{mm}$',
        'Garis skala putar sejajar sumbu horizontal $= 24$',
      ],
      askedInfo: 'Hasil pembacaan ketebalan pelat baja.',
      mainFormula: 'x = \\text{SU} + (\\text{SP} \\times 0{,}01\\ \\text{mm})',
      systematicSteps: [
        'Baca skala utama termasuk garis $0{,}5\\ \\text{mm}$ yang terlihat di sebelah kiri tepi thimble: $6{,}5\\ \\text{mm}$.',
        'Baca skala putar yang segaris dengan garis datum horizontal: $24$ ($24 \\times 0{,}01 = 0{,}24\\ \\text{mm}$).',
        'Jumlahkan kedua nilai: $6{,}5 + 0{,}24 = 6{,}74\\ \\text{mm}$.',
      ],
      substitution: '$$x = 6{,}5\\ \\text{mm} + (24 \\times 0{,}01\\ \\text{mm})$$',
      calculation: '$$x = 6{,}5\\ \\text{mm} + 0{,}24\\ \\text{mm} = 6{,}74\\ \\text{mm}$$',
      finalResult: 'Ketebalan pelat baja adalah $6{,}74\\ \\text{mm}$ (Opsi D).',
      optionAnalysis: {
        A: 'Salah, lupa menambahkan garis bawah $0{,}5\\ \\text{mm}$ yang sudah terlihat.',
        B: 'Salah, keliru membaca angka skala putar menjadi $4$ bukan $24$.',
        C: 'Salah, kesalahan penjumlahan desimal $6{,}5 + 0{,}24$.',
        D: 'Benar, $6{,}5 + 0{,}24 = 6{,}74\\ \\text{mm}$.',
        E: 'Salah, garis $7\\ \\text{mm}$ belum muncul.',
      },
      formulaHighlights: [
        'Cek garis bawah $0{,}5\\ \\text{mm}$: Jika terlihat $\\Rightarrow +0{,}5\\ \\text{mm}$!',
        '$x = 6{,}5 + 0{,}24 = 6{,}74\\ \\text{mm}$',
      ],
      mrJoReminder:
        'Aturan wajib dari MR JO saat membaca mikrometer: selalu tengok ke bagian bawah garis datum! Jika garis setengah milimeter sudah muncul, jangan sampai lupa dihitung!',
    },
    narratorQuestionScript:
      'Soal nomor 31. Perhatikan gambar mikrometer sekrup pengukuran ketebalan pelat baja. Amati angka skala utama di bagian atas, garis setengah milimeter di bagian bawah, serta garis skala putar yang sejajar sumbu horizontal. Berapakah ketebalan pelat baja yang terukur?',
    narratorExplanationScript:
      'Jawaban benar adalah D, yaitu 6,74 milimeter. Pada skala utama tampak angka 6 milimeter di atas dan satu garis setengah milimeter di bawahnya, sehingga skala utama terbaca 6,5 milimeter. Pada skala putar, garis ke-24 segaris dengan sumbu utama sehingga bernilai 0,24 milimeter. Jumlahnya adalah 6,5 ditambah 0,24 sama dengan 6,74 milimeter.',
  },
  {
    id: 32,
    indicatorNumber: 16,
    indicatorTitle: 'Membaca Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Pada gambar mikrometer sekrup di bawah ini, tepi selubung putar (thimble) berada tepat di sebelah kanan garis $3\\ \\text{mm}$, namun garis bawah $3{,}5\\ \\text{mm}$ belum muncul dari balik tepi thimble. Garis ke-$18$ pada skala putar segaris dengan garis acuan horizontal.',
    visual: {
      kind: 'micrometer',
      title: 'Analisis Posisi Skala Utama dan Skala Putar Mikrometer',
      readingMm: 3.18,
      caption: 'Perhatikan ketiadaan garis 3,5 mm di bagian bawah sebelah kanan angka 3 mm.',
    },
    question:
      'Analisis cara pembacaan skala utama dan skala putar yang paling tepat berdasarkan ilustrasi mikrometer sekrup tersebut adalah ...',
    options: {
      A: 'Skala utama dibaca $3{,}0\\ \\text{mm}$ karena garis $3{,}5\\ \\text{mm}$ di bawah belum terlihat, lalu ditambah skala putar $18 \\times 0{,}01 = 0{,}18\\ \\text{mm}$ sehingga hasilnya $3{,}18\\ \\text{mm}$.',
      B: 'Karena tepi thimble sudah melewati angka $3\\ \\text{mm}$, maka otomatis dianggap telah melewati $3{,}5\\ \\text{mm}$ sehingga dibaca $3{,}68\\ \\text{mm}$.',
      C: 'Skala putar menunjukkan angka $18$, yang berarti benda berukuran $3{,}0\\ \\text{mm} + 1{,}8\\ \\text{mm} = 4{,}8\\ \\text{mm}$.',
      D: 'Karena garis $3{,}5\\ \\text{mm}$ tidak terlihat, skala utama dikurangi $0{,}5\\ \\text{mm}$ menjadi $2{,}5\\ \\text{mm}$, sehingga hasil akhirnya $2{,}68\\ \\text{mm}$.',
      E: 'Pembacaan dilakukan dengan mengalikan angka $3$ pada sleeve dengan $18$ pada thimble.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Satu putaran penuh thimble (50 skala) menggeser spindle sejauh $0{,}5\\ \\text{mm}$. Oleh karena itu, sebelum melewati $0{,}5\\ \\text{mm}$ (skala putar bergerak dari $0$ ke $49$ pada paruh pertama), garis bawah $0{,}5\\ \\text{mm}$ memang belum terlihat.',
    explanation: {
      basicConcept:
        'Setiap satu putaran penuh thimble hanya menggeser sejauh $0{,}5\\ \\text{mm}$. Bila garis bawah $0{,}5\\ \\text{mm}$ belum muncul, berarti thimble masih berada pada putaran pertama setelah angka bulat ($3{,}00\\text{--}3{,}49\\ \\text{mm}$).',
      knownInfo: [
        'Angka bulat terakhir terlihat $= 3\\ \\text{mm}$',
        'Garis bawah $3{,}5\\ \\text{mm}$ belum muncul',
        'Skala putar sejajar garis datum $= 18$',
      ],
      askedInfo: 'Analisis pembacaan skala utama dan skala putar yang benar.',
      mainFormula: 'x = 3{,}0\\ \\text{mm} + (18 \\times 0{,}01\\ \\text{mm}) = 3{,}18\\ \\text{mm}',
      systematicSteps: [
        'Pastikan apakah garis $0{,}5\\ \\text{mm}$ setelah $3\\ \\text{mm}$ sudah terlihat: belum.',
        'Tetapkan $\\text{SU} = 3{,}0\\ \\text{mm}$.',
        'Baca skala putar: $18 \\times 0{,}01\\ \\text{mm} = 0{,}18\\ \\text{mm}$.',
        'Jumlahkan menjadi $3{,}18\\ \\text{mm}$.',
      ],
      substitution: '$$x = 3{,}0 + 0{,}18$$',
      calculation: '$$x = 3{,}18\\ \\text{mm}$$',
      finalResult: 'Pembacaan yang tepat adalah $3{,}0\\ \\text{mm} + 0{,}18\\ \\text{mm} = 3{,}18\\ \\text{mm}$ (Opsi A).',
      optionAnalysis: {
        A: 'Benar, menjelaskan alasan skala utama bernilai $3{,}0\\ \\text{mm}$ dan menghitung $3{,}18\\ \\text{mm}$.',
        B: 'Salah, jarak antara $3{,}0$ dan $3{,}5$ masih berlangsung selama garis $3{,}5$ belum muncul.',
        C: 'Salah, satu skala thimble adalah $0{,}01\\ \\text{mm}$, bukan $0{,}1\\ \\text{mm}$.',
        D: 'Salah, tidak ada aturan pengurangan $0{,}5\\ \\text{mm}$.',
        E: 'Salah, pembacaan mikrometer dilakukan dengan penjumlahan, bukan perkalian.',
      },
      formulaHighlights: [
        '1 putaran thimble = 50 skala = $0{,}50\\ \\text{mm}$',
        'Garis $0{,}5\\ \\text{mm}$ tidak terlihat $\\Rightarrow$ hanya baca angka bulat atas',
      ],
      mrJoReminder:
        'Ingat mekanika sekrupnya: satu kali putar penuh thimble hanya maju setengah milimeter! Itu sebabnya garis bawah muncul tiap $0{,}5\\ \\text{mm}$.',
    },
    narratorQuestionScript:
      'Soal nomor 32. Perhatikan gambar mikrometer sekrup di mana tepi thimble berada di kanan angka 3 milimeter, tetapi garis setengah milimeter belum terlihat, dan garis ke-18 pada skala putar segaris dengan sumbu utama. Analisis cara pembacaan manakah yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah A. Karena garis 3,5 milimeter di bagian bawah belum tampak, maka skala utama dibaca 3,0 milimeter. Ditambah skala putar 18 dikali 0,01 milimeter sama dengan 0,18 milimeter, sehingga hasil ukurnya adalah 3,18 milimeter.',
  },

  // INDIKATOR 17 — Selisih Dua Pengukuran Mikrometer Sekrup
  {
    id: 33,
    indicatorNumber: 17,
    indicatorTitle: 'Selisih Dua Pengukuran Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Di laboratorium Fisika SMA Negeri 23 Batam, siswa membandingkan diameter luar dua buah kawat penghantar listrik (Kawat A dan Kawat B) menggunakan mikrometer sekrup berketelitian $0{,}01\\ \\text{mm}$.',
    visual: {
      kind: 'micrometer',
      title: 'Perbandingan Pengukuran Diameter Kawat A dan Kawat B',
      mode: 'compare',
      readingMm: 5.62,
      secondReadingMm: 3.28,
      labelA: 'Kawat A',
      labelB: 'Kawat B',
      caption: 'Hitung pembacaan masing-masing mikrometer sekrup lalu tentukan selisih diameternya.',
    },
    question:
      'Selisih diameter antara Kawat A dan Kawat B berdasarkan kedua gambar mikrometer sekrup tersebut adalah ...',
    options: {
      A: '$1{,}84\\ \\text{mm}$',
      B: '$2{,}24\\ \\text{mm}$',
      C: '$2{,}34\\ \\text{mm}$',
      D: '$2{,}44\\ \\text{mm}$',
      E: '$2{,}84\\ \\text{mm}$',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Selisih dua pengukuran mikrometer sekrup dihitung setelah membaca masing-masing nilai secara tepat dengan memperhatikan muncul tidaknya garis $0{,}5\\ \\text{mm}$.',
    explanation: {
      basicConcept:
        'Pada Kawat A garis $5{,}5\\ \\text{mm}$ sudah terlihat, sedangkan pada Kawat B garis $3{,}5\\ \\text{mm}$ belum terlihat ($3{,}0\\ \\text{mm}$ + $0{,}28\\ \\text{mm}$).',
      knownInfo: [
        'Kawat A: $\\text{SU}_A = 5{,}5\\ \\text{mm}$, $\\text{SP}_A = 12$',
        'Kawat B: $\\text{SU}_B = 3{,}0\\ \\text{mm}$, $\\text{SP}_B = 28$',
      ],
      askedInfo: 'Selisih diameter $\\Delta d = d_A - d_B$.',
      mainFormula: '\\Delta d = d_A - d_B',
      systematicSteps: [
        'Baca Kawat A: $5{,}5\\ \\text{mm} + 0{,}12\\ \\text{mm} = 5{,}62\\ \\text{mm}$.',
        'Baca Kawat B: $3{,}0\\ \\text{mm} + 0{,}28\\ \\text{mm} = 3{,}28\\ \\text{mm}$.',
        'Kurangkan: $5{,}62 - 3{,}28 = 2{,}34\\ \\text{mm}$.',
      ],
      substitution: '$$\\Delta d = 5{,}62\\ \\text{mm} - 3{,}28\\ \\text{mm}$$',
      calculation: '$$\\Delta d = 2{,}34\\ \\text{mm}$$',
      finalResult: 'Selisih diameter Kawat A dan B adalah $2{,}34\\ \\text{mm}$ (Opsi C).',
      optionAnalysis: {
        A: 'Salah, jika lupa membaca $0{,}5\\ \\text{mm}$ pada Kawat A ($5{,}12 - 3{,}28 = 1{,}84$).',
        B: 'Salah, kekeliruan saat meminjam angka pengurangan desimal.',
        C: 'Benar, $5{,}62 - 3{,}28 = 2{,}34\\ \\text{mm}$.',
        D: 'Salah, selisih tidak akurat.',
        E: 'Salah, jika keliru menambahkan $0{,}5\\ \\text{mm}$ atau salah baca skala putar.',
      },
      formulaHighlights: [
        '$d_A = 5{,}62\\ \\text{mm},\\quad d_B = 3{,}28\\ \\text{mm}$',
        '$\\Delta d = 2{,}34\\ \\text{mm}$',
      ],
      mrJoReminder:
        'Lihat pengecoh pada opsi A ($1{,}84\\ \\text{mm}$): itu terjadi kalau kamu lupa menghitung garis $0{,}5\\ \\text{mm}$ pada Kawat A! Selalu periksa garis bawah!',
    },
    narratorQuestionScript:
      'Soal nomor 33. Perhatikan dua gambar pembacaan mikrometer sekrup untuk Kawat A dan Kawat B. Hitunglah selisih diameter antara Kawat A dan Kawat B!',
    narratorExplanationScript:
      'Jawaban benar adalah C, yaitu 2,34 milimeter. Pada Kawat A, skala utama menunjukkan 5,5 milimeter dan skala putar 12 sehingga terbaca 5,62 milimeter. Pada Kawat B, skala utama menunjukkan 3,0 milimeter dan skala putar 28 sehingga terbaca 3,28 milimeter. Selisihnya adalah 5,62 dikurangi 3,28 sama dengan 2,34 milimeter.',
  },
  {
    id: 34,
    indicatorNumber: 17,
    indicatorTitle: 'Selisih Dua Pengukuran Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Dua benda tipis X dan Y diukur menggunakan mikrometer sekrup. Kedua gambar menunjukkan angka bulat skala utama yang sama yaitu angka $2\\ \\text{mm}$, namun pada Benda X angka skala putar menunjuk $42$ sedangkan pada Benda Y angka skala putar menunjuk $12$. Seorang siswa menyimpulkan bahwa Benda X lebih tebal daripada Benda Y karena $42 > 12$.',
    visual: {
      kind: 'micrometer',
      title: 'Perbandingan Kasus Kritis Garis Setengah Milimeter',
      mode: 'compare',
      readingMm: 2.42,
      secondReadingMm: 2.62,
      labelA: 'Benda X',
      labelB: 'Benda Y',
      caption: 'Bandingkan posisi garis bawah 2,5 mm pada Benda X dan Benda Y.',
    },
    question:
      'Evaluasi ilmiah yang paling tepat untuk menilai kesimpulan siswa tersebut berdasarkan gambar adalah ...',
    options: {
      A: 'Kesimpulan siswa benar karena pada skala utama yang sama ($2\\ \\text{mm}$), angka skala putar yang lebih besar selalu menghasilkan ukuran lebih tebal.',
      B: 'Kesimpulan siswa benar, dan selisih kedua benda adalah $2{,}42 - 2{,}12 = 0{,}30\\ \\text{mm}$.',
      C: 'Kedua benda memiliki ketebalan sama karena sama-sama berada di antara $2\\ \\text{mm}$ dan $3\\ \\text{mm}$.',
      D: 'Benda Y lebih tipis karena garis ke-$12$ terletak di bagian bawah sumbu skala putar.',
      E: 'Kesimpulan siswa keliru karena pada Benda Y garis setengah milimeter ($2{,}5\\ \\text{mm}$) sudah terlihat sehingga ukurannya $2{,}62\\ \\text{mm}$, lebih tebal $0{,}20\\ \\text{mm}$ daripada Benda X ($2{,}42\\ \\text{mm}$) yang belum memunculkan garis $2{,}5\\ \\text{mm}$.',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Pada mikrometer sekrup, putaran ke-1 setelah angka bulat ($2{,}00\\text{--}2{,}49\\ \\text{mm}$) belum memunculkan garis bawah $2{,}5\\ \\text{mm}$, sedangkan putaran ke-2 ($2{,}50\\text{--}2{,}99\\ \\text{mm}$) sudah memunculkan garis $2{,}5\\ \\text{mm}$.',
    explanation: {
      basicConcept:
        'Membandingkan angka skala putar tanpa memeriksa status garis $0{,}5\\ \\text{mm}$ merupakan miskonsepsi klasik dalam membaca mikrometer sekrup.',
      knownInfo: [
        'Benda X: garis $2{,}5\\ \\text{mm}$ belum tampak, $\\text{SP} = 42 \\rightarrow 2{,}42\\ \\text{mm}$',
        'Benda Y: garis $2{,}5\\ \\text{mm}$ tampak jelas, $\\text{SP} = 12 \\rightarrow 2{,}62\\ \\text{mm}$',
      ],
      askedInfo: 'Evaluasi kebenaran kesimpulan siswa beserta perbandingan ukuran sebenarnya.',
      mainFormula: '\\Delta x = x_Y - x_X = 2{,}62 - 2{,}42 = 0{,}20\\ \\text{mm}',
      systematicSteps: [
        'Baca Benda X: tidak ada garis $2{,}5\\ \\text{mm}$, sehingga $2{,}0 + 0{,}42 = 2{,}42\\ \\text{mm}$.',
        'Baca Benda Y: garis $2{,}5\\ \\text{mm}$ terlihat jelas, sehingga $2{,}5 + 0{,}12 = 2{,}62\\ \\text{mm}$.',
        'Simpulkan bahwa Benda Y justru lebih tebal $0{,}20\\ \\text{mm}$ daripada Benda X.',
      ],
      substitution: '$$x_X = 2{,}0 + 0{,}42 = 2{,}42\\ \\text{mm},\\qquad x_Y = 2{,}5 + 0{,}12 = 2{,}62\\ \\text{mm}$$',
      calculation: '$$x_Y - x_X = 2{,}62 - 2{,}42 = 0{,}20\\ \\text{mm}$$',
      finalResult: 'Kesimpulan siswa keliru karena Benda Y ($2{,}62\\ \\text{mm}$) lebih tebal $0{,}20\\ \\text{mm}$ dari Benda X ($2{,}42\\ \\text{mm}$) (Opsi E).',
      optionAnalysis: {
        A: 'Salah, mengabaikan kehadiran garis setengah milimeter di bagian bawah.',
        B: 'Salah, lupa bahwa garis $2{,}5\\ \\text{mm}$ muncul pada Benda Y.',
        C: 'Salah, berada di antara $2$ dan $3\\ \\text{mm}$ memiliki rentang presisi $100$ pembagian skala.',
        D: 'Salah, angka $12$ yang sejajar garis datum merupakan hasil putaran kedua.',
        E: 'Benar, mengoreksi miskonsepsi dan memberikan selisih eksak $0{,}20\\ \\text{mm}$.',
      },
      formulaHighlights: [
        'Putaran 1 ($0{,}00\\text{--}0{,}49$): Garis $0{,}5\\ \\text{mm}$ tersembunyi',
        'Putaran 2 ($0{,}50\\text{--}0{,}99$): Garis $0{,}5\\ \\text{mm}$ tampak!',
      ],
      mrJoReminder:
        'Inilah soal HOTS sejati! Angka $12$ pada putaran kedua ($2{,}62\\ \\text{mm}$) lebih besar nilainya daripada angka $42$ pada putaran pertama ($2{,}42\\ \\text{mm}$).',
    },
    narratorQuestionScript:
      'Soal nomor 34. Perhatikan gambar pengukuran Benda X dan Benda Y. Keduanya sama-sama menunjukkan angka bulat 2 milimeter di bagian atas, dengan skala putar 42 pada Benda X dan 12 pada Benda Y. Seorang siswa menyimpulkan Benda X lebih tebal karena 42 lebih besar dari 12. Evaluasi ilmiah manakah yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Kesimpulan siswa keliru karena tidak memperhatikan garis 2,5 milimeter di bagian bawah. Pada Benda X garis 2,5 milimeter belum muncul sehingga ukurannya 2,42 milimeter, sedangkan pada Benda Y garis 2,5 milimeter sudah terlihat jelas sehingga ukurannya 2,5 ditambah 0,12 sama dengan 2,62 milimeter. Jadi Benda Y lebih tebal 0,20 milimeter daripada Benda X.',
  },

  // INDIKATOR 18 — Membaca Hasil Pengukuran Mikrometer Sekrup
  {
    id: 35,
    indicatorNumber: 18,
    indicatorTitle: 'Membaca Hasil Pengukuran Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Dalam praktikum fisika bahan di SMA Negeri 23 Batam, seorang siswa mengukur diameter sebuah kelereng baja kecil (gotri bearing) menggunakan mikrometer sekrup berketelitian $0{,}01\\ \\text{mm}$ dan melaporkan hasil pengukuran tunggal beserta ketidakpastiannya ($\Delta x = \\frac{1}{2}\\text{NST}$).',
    visual: {
      kind: 'micrometer',
      title: 'Pengukuran Diameter Gotri Bearing dengan Mikrometer Sekrup',
      readingMm: 7.36,
      caption: 'Periksa garis skala utama bagian atas dan bawah serta garis skala putar yang segaris dengan sumbu utama.',
    },
    question:
      'Hasil pembacaan diameter gotri bearing lengkap dengan ketidakpastian pengukuran tunggalnya adalah ...',
    options: {
      A: '$(7{,}36 \\pm 0{,}01)\\ \\text{mm}$',
      B: '$(7{,}36 \\pm 0{,}005)\\ \\text{mm}$',
      C: '$(7{,}86 \\pm 0{,}005)\\ \\text{mm}$',
      D: '$(7{,}30 \\pm 0{,}005)\\ \\text{mm}$',
      E: '$(7{,}63 \\pm 0{,}005)\\ \\text{mm}$',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Untuk mikrometer sekrup dengan $\\text{NST} = 0{,}01\\ \\text{mm}$, ketidakpastian pengukuran tunggal adalah $\\Delta x = \\frac{1}{2} \\times 0{,}01\\ \\text{mm} = 0{,}005\\ \\text{mm}$.',
    explanation: {
      basicConcept:
        'Skala utama terbaca $7{,}0\\ \\text{mm}$ (garis $7{,}5\\ \\text{mm}$ belum muncul), dan skala putar menunjuk garis ke-$36$ ($0{,}36\\ \\text{mm}$).',
      knownInfo: [
        'Skala utama $= 7{,}0\\ \\text{mm}$',
        'Skala putar $= 36 \\times 0{,}01 = 0{,}36\\ \\text{mm}$',
        '$\\text{NST} = 0{,}01\\ \\text{mm}$',
      ],
      askedInfo: 'Hasil pengukuran beserta ketidakpastiannya $(x_0 \\pm \\Delta x)\\ \\text{mm}$.',
      mainFormula: 'x = \\left(\\text{SU} + \\text{SP}\\cdot 0{,}01\\right) \\pm \\frac{1}{2}\\text{NST}',
      systematicSteps: [
        'Baca skala utama di sebelah kiri tepi thimble: $7{,}0\\ \\text{mm}$ (tidak ada garis $7{,}5\\ \\text{mm}$).',
        'Baca skala putar sejajar sumbu horizontal: $36 \\rightarrow 0{,}36\\ \\text{mm}$.',
        'Jumlahkan: $x_0 = 7{,}36\\ \\text{mm}$.',
        'Hitung ketidakpastian: $\\Delta x = 0{,}5 \\times 0{,}01 = 0{,}005\\ \\text{mm}$.',
      ],
      substitution: '$$x_0 = 7{,}0 + 0{,}36,\\qquad \\Delta x = \\frac{1}{2}(0{,}01)$$',
      calculation: '$$x = (7{,}36 \\pm 0{,}005)\\ \\text{mm}$$',
      finalResult: '$(7{,}36 \\pm 0{,}005)\\ \\text{mm}$ (Opsi B).',
      optionAnalysis: {
        A: 'Salah, $0{,}01\\ \\text{mm}$ adalah NST, bukan setengah NST.',
        B: 'Benar, nilai terbaca $7{,}36\\ \\text{mm}$ dan ketidakpastian $0{,}005\\ \\text{mm}$ tepat.',
        C: 'Salah, garis $7{,}5\\ \\text{mm}$ belum muncul.',
        D: 'Salah, mengabaikan angka satuan pada skala putar ($36$).',
        E: 'Salah, tertukar angka puluhan dan satuan skala putar.',
      },
      formulaHighlights: [
        '$\\Delta x_{\\text{mikrometer}} = \\frac{1}{2} \\times 0{,}01\\ \\text{mm} = 0{,}005\\ \\text{mm}$',
      ],
      mrJoReminder:
        'Jangan sampai lupa membagi dua nilai skala terkecil! Untuk mikrometer sekrup ketelitian $0{,}01\\ \\text{mm}$, ketidakpastian tunggalnya selalu $\\pm 0{,}005\\ \\text{mm}$.',
    },
    narratorQuestionScript:
      'Soal nomor 35. Perhatikan gambar mikrometer sekrup yang mengukur diameter gotri bearing. Tentukan hasil pembacaan diameter tersebut lengkap dengan ketidakpastian pengukuran tunggalnya!',
    narratorExplanationScript:
      'Jawaban benar adalah B. Skala utama terbaca 7,0 milimeter karena garis 7,5 belum tampak, dan skala putar menunjuk garis ke-36 yang bernilai 0,36 milimeter, sehingga hasil ukurnya 7,36 milimeter. Dengan ketidakpastian setengah kali 0,01 yaitu 0,005 milimeter, penulisannya adalah 7,36 plus minus 0,005 milimeter.',
  },
  {
    id: 36,
    indicatorNumber: 18,
    indicatorTitle: 'Membaca Hasil Pengukuran Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Sebuah kartu RFID akses gerbang sekolah yang telah diukur memiliki ketebalan persis $4{,}65\\ \\text{mm}$. Untuk menguji ketelitian membaca mikrometer sekrup, lima gambar skala ditunjukkan pada pilihan di bawah ini, namun hanya satu gambar yang menampilkan posisi skala utama dan skala putar secara benar untuk ukuran $4{,}65\\ \\text{mm}$.',
    visual: {
      kind: 'diagram',
      title: 'Kriteria Posisi Skala untuk Ketebalan $4{,}65\\ \\text{mm}$',
      variant: 'lab-measurement',
      formulas: ['4{,}65\\ \\text{mm} = 4{,}5\\ \\text{mm (Skala Utama)} + 15 \\times 0{,}01\\ \\text{mm (Skala Putar)}'],
      diagramNotes: [
        'Angka bulat $4\\ \\text{mm}$ dan garis bawah $4{,}5\\ \\text{mm}$ harus tampak jelas',
        'Garis angka $5\\ \\text{mm}$ masih tertutup selubung putar',
        'Angka $15$ pada skala putar segaris lurus dengan garis acuan horizontal',
      ],
      caption: 'Identifikasi gambar mikrometer sekrup yang tepat pada opsi A–E.',
    },
    question:
      'Berdasarkan kriteria pembacaan mikrometer sekrup yang benar, gambar manakah yang secara akurat menunjukkan hasil pengukuran $4{,}65\\ \\text{mm}$?',
    options: {
      A: 'Gambar skala utama $4{,}0\\ \\text{mm}$ dengan skala putar $15$ ($4{,}15\\ \\text{mm}$)',
      B: 'Gambar skala utama $4{,}5\\ \\text{mm}$ dengan skala putar $05$ ($4{,}55\\ \\text{mm}$)',
      C: 'Gambar skala utama $4{,}5\\ \\text{mm}$ dengan skala putar $15$ ($4{,}65\\ \\text{mm}$)',
      D: 'Gambar skala utama $5{,}0\\ \\text{mm}$ dengan skala putar $15$ ($5{,}15\\ \\text{mm}$)',
      E: 'Gambar skala utama $4{,}0\\ \\text{mm}$ dengan skala putar $35$ ($4{,}35\\ \\text{mm}$)',
    },
    optionVisuals: {
      A: { kind: 'micrometer', readingMm: 4.15 },
      B: { kind: 'micrometer', readingMm: 4.55 },
      C: { kind: 'micrometer', readingMm: 4.65 },
      D: { kind: 'micrometer', readingMm: 5.15 },
      E: { kind: 'micrometer', readingMm: 4.35 },
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Nilai $4{,}65\\ \\text{mm}$ berada pada rentang $4{,}50\\text{--}4{,}99\\ \\text{mm}$, sehingga garis bawah $4{,}5\\ \\text{mm}$ wajib terlihat dan skala putar menunjuk $65 - 50 = 15$.',
    explanation: {
      basicConcept:
        'Menguraikan angka target menjadi kelipatan $0{,}5\\ \\text{mm}$ ditambah sisa perseratusan milimeter memastikan identifikasi visual posisi sleeve dan thimble secara presisi.',
      knownInfo: ['Target ketebalan $= 4{,}65\\ \\text{mm}$'],
      askedInfo: 'Gambar mikrometer sekrup yang menunjukkan tepat $4{,}65\\ \\text{mm}$.',
      mainFormula: '4{,}65\\ \\text{mm} = 4{,}5\\ \\text{mm} + 0{,}15\\ \\text{mm}',
      systematicSteps: [
        'Tentukan kelipatan $0{,}5\\ \\text{mm}$ terbesar yang kurang dari atau sama dengan $4{,}65\\ \\text{mm}$, yaitu $4{,}5\\ \\text{mm}$.',
        'Hitung sisa pada skala putar: $4{,}65 - 4{,}50 = 0{,}15\\ \\text{mm} \\rightarrow$ garis ke-$15$.',
        'Periksa setiap gambar: hanya Opsi C yang menampilkan garis $4{,}5\\ \\text{mm}$ di bawah dan angka $15$ tepat di garis horizontal.',
      ],
      substitution: '$$\\text{SU} = 4{,}5\\ \\text{mm},\\qquad \\text{SP} = 15$$',
      calculation: '$$4{,}5 + 15(0{,}01) = 4{,}65\\ \\text{mm}$$',
      finalResult: 'Gambar pada Opsi C secara akurat menampilkan $4{,}65\\ \\text{mm}$.',
      optionAnalysis: {
        A: 'Salah, garis $4{,}5\\ \\text{mm}$ tidak terlihat ($4{,}15\\ \\text{mm}$).',
        B: 'Salah, skala putar pada garis acuan menunjuk $5$, bukan $15$ ($4{,}55\\ \\text{mm}$).',
        C: 'Benar, garis $4{,}5\\ \\text{mm}$ terlihat jelas dan angka $15$ sejajar sumbu horizontal.',
        D: 'Salah, garis $5{,}0\\ \\text{mm}$ sudah terlihat ($5{,}15\\ \\text{mm}$).',
        E: 'Salah, tidak ada garis $4{,}5\\ \\text{mm}$ dan skala putar menunjuk $35$ ($4{,}35\\ \\text{mm}$).',
      },
      formulaHighlights: [
        '$4{,}65\\ \\text{mm} = 4{,}5\\ \\text{mm} + 15(0{,}01\\ \\text{mm})$',
      ],
      mrJoReminder:
        'Cara cepat mencocokkan gambar mikrometer dari MR JO: pisahkan dulu bilangan menjadi kelipatan $0{,}5\\ \\text{mm}$ dan sisanya, lalu langsung cek garis bawah pada sleeve!',
    },
    narratorQuestionScript:
      'Soal nomor 36. Sebuah kartu akses sekolah diukur tebalnya tepat 4,65 milimeter. Berdasarkan kriteria pembacaan mikrometer sekrup yang benar, gambar manakah pada opsi A sampai E yang paling akurat menunjukkan hasil pengukuran 4,65 milimeter?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Angka 4,65 milimeter terdiri dari skala utama 4,5 milimeter ditambah skala putar 0,15 milimeter atau garis ke-15. Pada gambar C terlihat jelas angka 4 di atas, garis 4,5 di bawah, dan garis ke-15 pada skala putar segaris dengan sumbu utama.',
  },

  // INDIKATOR 19 — Fungsi Bagian Mikrometer Sekrup
  {
    id: 37,
    indicatorNumber: 19,
    indicatorTitle: 'Fungsi Bagian Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'matematis',
    stimulusText:
      'Seorang teknisi bengkel elektronika di Nagoya, Batam, mengukur ketebalan satu lembar pelat tembaga PCB lentur dengan memutar bagian ratchet stop hingga berbunyi "klik" tiga kali, lalu mengunci posisi spindle menggunakan lock nut sebelum membaca skala sebesar $1{,}85\\ \\text{mm}$. Teknisi lain mencoba mengukur pelat yang sama dengan memutar paksa thimble tanpa memakai ratchet stop sehingga pelat tertekan dan terbaca $1{,}77\\ \\text{mm}$.',
    visual: {
      kind: 'micrometer',
      title: 'Pengukuran Pelat Tembaga Lentur dengan Mikrometer Sekrup',
      readingMm: 1.85,
      numberedParts: true,
      caption: 'Amati komponen bernomor 1–6 pada bagian atas diagram mikrometer sekrup.',
    },
    question:
      'Jika 20 lembar pelat identik ditumpuk rapat dan diukur secara benar, berapakah ketebalan total tumpukan tersebut serta bagian bernomor berapakah yang mencegah kesalahan penekanan sebesar $0{,}08\\ \\text{mm}$ tersebut?',
    options: {
      A: '$35{,}40\\ \\text{mm}$; dicegah oleh bagian nomor (1) anvil',
      B: '$37{,}00\\ \\text{mm}$; dicegah oleh bagian nomor (3) lock nut',
      C: '$35{,}40\\ \\text{mm}$; dicegah oleh bagian nomor (5) thimble',
      D: '$37{,}80\\ \\text{mm}$; dicegah oleh bagian nomor (4) sleeve',
      E: '$37{,}00\\ \\text{mm}$; dicegah oleh bagian nomor (6) ratchet stop yang membatasi torsi penekanan benda',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Ratchet stop berfungsi memutar spindle secara halus dan otomatis tergelincir ("klik") saat tekanan jepit sudah konstan, mencegah deformasi benda maupun kerusakan ulir mikrometer.',
    explanation: {
      basicConcept:
        'Pengukuran yang benar menggunakan ratchet stop memberikan tekanan standar ($1{,}85\\ \\text{mm}$ per lembar), bukan hasil tekanan berlebih ($1{,}77\\ \\text{mm}$).',
      knownInfo: [
        'Tebal valid 1 lembar (dengan ratchet stop) $= 1{,}85\\ \\text{mm}$',
        'Tebal tertekan paksa $= 1{,}77\\ \\text{mm}$ (selisih kesalahan $0{,}08\\ \\text{mm}$)',
        'Jumlah tumpukan $n = 20$ lembar',
      ],
      askedInfo: 'Ketebalan total 20 lembar yang valid dan bagian bernomor pencegah tekanan berlebih.',
      mainFormula: 't_{\\text{total}} = n \\times t_{\\text{valid}}',
      systematicSteps: [
        'Gunakan data pengukuran yang sah menggunakan ratchet stop: $1{,}85\\ \\text{mm}$.',
        'Kalikan dengan jumlah lembaran: $20 \\times 1{,}85\\ \\text{mm} = 37{,}00\\ \\text{mm}$.',
        'Identifikasi komponen bernomor (6) pada skema sebagai ratchet stop.',
      ],
      substitution: '$$t_{\\text{total}} = 20 \\times 1{,}85\\ \\text{mm}$$',
      calculation: '$$t_{\\text{total}} = 37{,}00\\ \\text{mm}$$',
      finalResult: 'Ketebalan total $37{,}00\\ \\text{mm}$, dan kesalahan penekanan dicegah oleh nomor (6) ratchet stop (Opsi E).',
      optionAnalysis: {
        A: 'Salah, menggunakan data tertekan paksa $1{,}77\\ \\text{mm}$ dan anvil hanya penahan tetap.',
        B: 'Salah, lock nut mengunci posisi setelah pengukuran, bukan membatasi gaya putar.',
        C: 'Salah, memutar langsung thimble justru sumber kesalahan penekanan berlebih.',
        D: 'Salah, kesalahan perkalian $20 \\times 1{,}85$.',
        E: 'Benar, ketebalan valid $37{,}00\\ \\text{mm}$ dan fungsi nomor (6) ratchet stop tepat.',
      },
      formulaHighlights: [
        'Ratchet stop = pembatas gaya jepit konstan (bunyi klik)',
        '$20 \\times 1{,}85\\ \\text{mm} = 37{,}00\\ \\text{mm}$',
      ],
      mrJoReminder:
        'Ingat prinsip laboratorium: saat benda hampir terjepit di antara anvil dan spindle, lepaskan tangan dari thimble dan gunakan ratchet stop hingga berbunyi klik!',
    },
    narratorQuestionScript:
      'Soal nomor 37. Seorang teknisi mengukur tebal pelat tembaga lentur menggunakan ratchet stop dan memperoleh 1,85 milimeter, sedangkan teknisi lain memutar paksa thimble tanpa ratchet stop hingga terbaca 1,77 milimeter. Jika 20 lembar pelat identik ditumpuk, berapakah ketebalan total yang benar dan bagian bernomor berapakah pada gambar yang mencegah kesalahan penekanan tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Pengukuran yang sah adalah 1,85 milimeter menggunakan ratchet stop, sehingga tebal 20 lembar pelat adalah 20 dikali 1,85 sama dengan 37,00 milimeter. Komponen yang membatasi gaya tekan agar benda tidak penyok atau tertekan paksa adalah bagian nomor 6 yaitu ratchet stop.',
  },
  {
    id: 38,
    indicatorNumber: 19,
    indicatorTitle: 'Fungsi Bagian Mikrometer Sekrup',
    topic: 'Pengukuran',
    type: 'teoritis',
    stimulusText:
      'Perhatikan gambar anatomi mikrometer sekrup dengan label nomor 1 hingga 6. Guru meminta siswa mencocokkan nama serta fungsi masing-masing bagian tersebut agar tidak salah dalam prosedur praktikum pengukuran benda kecil.',
    visual: {
      kind: 'micrometer',
      title: 'Diagram Bagian Mikrometer Sekrup Bernomor 1–6',
      readingMm: 4.25,
      numberedParts: true,
      caption: 'Identifikasi fungsi anvil, spindle, lock, sleeve, thimble, dan ratchet stop.',
    },
    question:
      'Pasangan nomor, nama bagian, dan fungsi mikrometer sekrup yang PALING TEPAT adalah ...',
    options: {
      A: '(1) Anvil sebagai landasan penahan tetap benda; (2) Spindle sebagai poros gerak penjepit benda; (3) Lock sebagai pengunci posisi spindle; (4) Sleeve memuat skala utama; (5) Thimble memuat skala putar; (6) Ratchet stop membatasi tekanan jepit.',
      B: '(1) Spindle sebagai poros geser; (2) Anvil sebagai penahan tetap; (3) Ratchet stop pengunci; (4) Thimble skala utama; (5) Sleeve skala putar; (6) Lock pemutar kasar.',
      C: '(1) Anvil dan (2) Spindle keduanya bergerak berputar bersama-sama saat thimble diputar.',
      D: '(4) Sleeve adalah skala putar berketelitian $0{,}01\\ \\text{mm}$, sedangkan (5) Thimble adalah skala utama $0{,}5\\ \\text{mm}$.',
      E: '(3) Lock digunakan untuk memutar poros utama agar benda terjepit semakin kuat sebelum pengukuran dimulai.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Enam komponen inti mikrometer sekrup: Anvil (poros tetap), Spindle (poros geser), Lock (pengunci), Sleeve (silinder tetap berskala utama), Thimble (silinder putar berskala nonius/putar), dan Ratchet Stop (pembatas torsi).',
    explanation: {
      basicConcept:
        'Pemahaman fungsi tiap komponen menjamin ketepatan mekanis saat menjepit benda berukuran milimeter hingga ketelitian $0{,}01\\ \\text{mm}$.',
      knownInfo: [
        'Skema bernomor 1: kiri celah jepit; 2: kanan celah jepit; 3: cincin pengunci; 4: tabung skala tetap; 5: tabung putar; 6: ujung putar pengatur torsi.',
      ],
      askedInfo: 'Pasangan nomor, nama bagian, dan fungsi yang seluruhnya tepat.',
      mainFormula: '\\text{Anatomi Mikrometer}: \\text{Anvil} | \\text{Spindle} | \\text{Lock} | \\text{Sleeve} | \\text{Thimble} | \\text{Ratchet}',
      systematicSteps: [
        'Cocokkan (1) Anvil = landasan diam di sebelah kiri.',
        'Cocokkan (2) Spindle = poros gerak yang maju/mundur menjepit benda.',
        'Cocokkan (3) Lock = pengunci agar hasil ukur tidak bergeser saat alat diambil untuk dibaca.',
        'Cocokkan (4) Sleeve = silinder skala utama, (5) Thimble = silinder skala putar, (6) Ratchet stop = pengatur gaya tekan.',
      ],
      substitution: 'Seluruh pasangan pada Opsi A sesuai dengan skema bernomor 1–6.',
      calculation: 'Opsi B–E mengandung pertukaran nama atau kekeliruan fungsi.',
      finalResult: 'Pasangan paling tepat terdapat pada Opsi A.',
      optionAnalysis: {
        A: 'Benar, keenam komponen dan fungsinya tepat sesuai nomor pada gambar.',
        B: 'Salah, nama dan fungsi hampir seluruh bagian tertukar.',
        C: 'Salah, anvil selalu diam (tetap), hanya spindle yang bergerak maju-mundur.',
        D: 'Salah, fungsi sleeve dan thimble tertukar.',
        E: 'Salah, lock nut dipakai untuk mengunci setelah dijepit, bukan untuk memutar/menekan poros.',
      },
      formulaHighlights: [
        'Anvil (Diam) $\\leftrightarrow$ Spindle (Gerak)',
        'Sleeve (Skala Utama) $\\leftrightarrow$ Thimble (Skala Putar)',
      ],
      mrJoReminder:
        'Ingat pasangan mudahnya: A sebelum S $\\rightarrow$ Anvil di kiri (diam), Spindle yang datang menghampiri (gerak)!',
    },
    narratorQuestionScript:
      'Soal nomor 38. Perhatikan diagram anatomi mikrometer sekrup bernomor 1 sampai 6. Pasangan nomor, nama bagian, dan fungsi mikrometer sekrup manakah yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah A. Nomor 1 adalah anvil sebagai landasan penahan tetap benda, nomor 2 adalah spindle sebagai poros gerak penjepit benda, nomor 3 adalah lock sebagai pengunci posisi, nomor 4 adalah sleeve yang memuat skala utama, nomor 5 adalah thimble yang memuat skala putar, dan nomor 6 adalah ratchet stop untuk membatasi tekanan jepit.',
  },
];
