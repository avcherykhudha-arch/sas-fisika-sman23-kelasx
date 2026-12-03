import { PhysicsQuestion } from '../types/physics';

export const QUESTIONS_PART_2: PhysicsQuestion[] = [
  // INDIKATOR 6 — Menentukan Dimensi dari Rumus
  {
    id: 11,
    indicatorNumber: 6,
    indicatorTitle: 'Menentukan Dimensi dari Rumus',
    topic: 'Dimensi',
    type: 'matematis',
    stimulusText:
      'Dalam kajian gerak fluida pipa di kawasan galangan kapal Tanjung Uncang, Batam, insinyur menggunakan persamaan gaya hambat Stokes untuk bola kecil di dalam minyak pelumas: $F = 6 \\pi \\eta r v$, dengan $F$ adalah gaya gesek fluida, $r$ adalah jari-jari bola, $v$ adalah kelajuan relatif, $6\\pi$ merupakan konstanta tak berdimensi, dan $\\eta$ adalah koefisien viskositas fluida.',
    visual: {
      kind: 'diagram',
      title: 'Persamaan Gaya Hambat Stokes pada Fluida Kental',
      variant: 'formula-balance',
      formulas: ['F = 6\\pi \\eta r v', '\\eta = \\frac{F}{6\\pi r v}'],
      diagramNotes: [
        'Dimensi Gaya $[F] = [M][L][T]^{-2}$',
        'Dimensi Jari-jari $[r] = [L]$',
        'Dimensi Kelajuan $[v] = [L][T]^{-1}$',
      ],
      caption: 'Penentuan dimensi koefisien viskositas fluida $\\eta$ dari persamaan Stokes.',
    },
    question:
      'Dimensi dari koefisien viskositas fluida ($\\eta$) berdasarkan persamaan tersebut adalah ...',
    options: {
      A: '$[M][L]^{-1}[T]^{-1}$',
      B: '$[M][L]^{-1}[T]^{-2}$',
      C: '$[M][L][T]^{-1}$',
      D: '$[M][L]^{-2}[T]^{-1}$',
      E: '$[M]^{-1}[L][T]^{-1}$',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Konstanta numerik murni ($6\\pi$) tidak memiliki dimensi. Dimensi besaran dapat diperoleh dengan menyusun ulang persamaan dan mensubstitusi dimensi $[M]$, $[L]$, $[T]$.',
    explanation: {
      basicConcept:
        'Setiap suku dalam persamaan fisika yang sah harus memiliki dimensi yang setara. Konstanta tanpa satuan tidak memengaruhi dimensi hasil.',
      knownInfo: [
        'Persamaan: $F = 6\\pi \\eta r v$',
        '$[F] = [M][L][T]^{-2}$, $[r] = [L]$, $[v] = [L][T]^{-1}$',
      ],
      askedInfo: 'Dimensi koefisien viskositas $[\\eta]$.',
      mainFormula: '[\\eta] = \\frac{[F]}{[r][v]}',
      systematicSteps: [
        'Ubah rumus menjadi bentuk eksplisit untuk $\\eta$: $\\eta = \\frac{F}{6\\pi r v}$.',
        'Abaikan konstanta tak berdimensi $6\\pi$.',
        'Substitusikan dimensi $F$, $r$, dan $v$, lalu sederhanakan pangkatnya.',
      ],
      substitution:
        '$$[\\eta] = \\frac{[M][L][T]^{-2}}{[L] \\cdot [L][T]^{-1}}$$',
      calculation:
        '$$[\\eta] = \\frac{[M][L][T]^{-2}}{[L]^2[T]^{-1}} = [M][L]^{1-2}[T]^{-2-(-1)} = [M][L]^{-1}[T]^{-1}$$',
      finalResult: 'Dimensi koefisien viskositas adalah $[M][L]^{-1}[T]^{-1}$ (Opsi A).',
      optionAnalysis: {
        A: 'Benar, hasil penyederhanaan pangkat $[L]$ menjadi $-1$ dan $[T]$ menjadi $-1$.',
        B: 'Salah, ini adalah dimensi tekanan atau modulus elastisitas.',
        C: 'Salah, ini adalah dimensi momentum atau impuls.',
        D: 'Salah, kekeliruan saat menggabungkan pangkat $[L]$ di penyebut.',
        E: 'Salah, pangkat $[M]$ seharusnya $+1$, bukan $-1$.',
      },
      formulaHighlights: [
        'Satuan $\\eta$: $\\text{Pa}\\cdot\\text{s} = \\text{kg}/(\\text{m}\\cdot\\text{s})$',
        'Dimensi $\\eta$: $[M][L]^{-1}[T]^{-1}$',
      ],
      mrJoReminder:
        'Saat membagi pangkat yang sama seperti $[T]^{-2} / [T]^{-1}$, kurangkan eksponennya dengan hati-hati: $-2 - (-1) = -1$, bukan $-3$!',
    },
    narratorQuestionScript:
      'Soal nomor 11. Dalam kajian fluida di galangan kapal Tanjung Uncang Batam, gaya hambat Stokes dinyatakan dengan F sama dengan 6 pi eta r v, di mana F gaya, r jari-jari bola, v kelajuan, dan 6 pi konstanta tak berdimensi. Tentukan dimensi dari koefisien viskositas fluida eta!',
    narratorExplanationScript:
      'Jawaban benar adalah A. Dari rumus F sama dengan 6 pi eta r v, kita peroleh eta sama dengan F dibagi r kali v. Substitusi dimensi gaya M L T pangkat minus 2 dibagi perkalian dimensi L dan L T pangkat minus 1 menghasilkan M L pangkat minus 1 T pangkat minus 1.',
  },
  {
    id: 12,
    indicatorNumber: 6,
    indicatorTitle: 'Menentukan Dimensi dari Rumus',
    topic: 'Dimensi',
    type: 'teoritis',
    stimulusText:
      'Empat siswa menuliskan bentuk persamaan energi dan tekanan berbeda pada papan tulis saat sesi latihan persiapan SAS Fisika di kelas X. Diketahui variabel $m$ (massa), $g$ (percepatan gravitasi), $h$ (ketinggian), $v$ (kecepatan), $\\rho$ (massa jenis), $t$ (waktu), dan $A$ (luas penampang).',
    visual: {
      kind: 'table',
      title: 'Tabel 6. Daftar Persamaan Usulan Siswa',
      headers: ['Kode', 'Persamaan yang Ditulis', 'Klaim Besaran'],
      rows: [
        ['Persamaan (1)', '$E = m \\cdot g \\cdot h + \\frac{1}{2}m v^2$', 'Energi mekanik'],
        ['Persamaan (2)', '$P = \\rho \\cdot g \\cdot h$', 'Tekanan hidrostatis'],
        ['Persamaan (3)', '$E = m \\cdot v + m \\cdot g \\cdot h$', 'Energi total'],
        ['Persamaan (4)', '$F = \\rho \\cdot A \\cdot v^2$', 'Gaya dorong aliran'],
      ],
      caption: 'Uji kesesuaian dimensi setiap suku pada persamaan fisika.',
    },
    question:
      'Berdasarkan prinsip homogenitas dimensi, persamaan manakah yang TIDAK konsisten secara dimensional sehingga pasti keliru secara fisika?',
    options: {
      A: 'Persamaan (1) karena energi potensial dan energi kinetik berasal dari gejala berbeda.',
      B: 'Persamaan (2) karena tidak mengandung unsur gaya ataupun luas secara eksplisit.',
      C: 'Persamaan (4) karena tidak memiliki variabel waktu secara langsung.',
      D: 'Persamaan (1) dan (2) karena penjumlahan dan perkalian besaran tidak dapat dilakukan pada massa dan kecepatan.',
      E: 'Persamaan (3) karena menjumlahkan suku $m\\cdot v$ yang berdimensi $[M][L][T]^{-1}$ dengan suku $m\\cdot g\\cdot h$ yang berdimensi $[M][L]^2[T]^{-2}$.',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Prinsip homogenitas dimensi menyatakan bahwa hanya besaran yang berdimensi identik yang dapat dijumlahkan, dikurangkan, atau disamakan.',
    explanation: {
      basicConcept:
        'Dalam persamaan fisika yang benar, setiap suku yang dihubungkan oleh tanda tambah ($+$), kurang ($-$), atau sama dengan ($=$) wajib memiliki dimensi yang tepat sama.',
      knownInfo: [
        'Empat persamaan usulan siswa melibatkan variabel $m, g, h, v, \\rho, A$.',
      ],
      askedInfo: 'Persamaan yang melanggar prinsip kesesuaian dimensi.',
      mainFormula: '[\\text{Suku 1}] = [\\text{Suku 2}] = [\\text{Ruas Kiri}]',
      systematicSteps: [
        'Persamaan (1): $[mgh] = [M][L]^2[T]^{-2}$ dan $[\\frac{1}{2}mv^2] = [M][L]^2[T]^{-2}$ (konsisten).',
        'Persamaan (2): $[\\rho g h] = ([M][L]^{-3})([L][T]^{-2})([L]) = [M][L]^{-1}[T]^{-2} = [P]$ (konsisten).',
        'Persamaan (3): $[mv] = [M][L][T]^{-1}$ sedangkan $[mgh] = [M][L]^2[T]^{-2}$ (TIDAK konsisten!).',
        'Persamaan (4): $[\\rho A v^2] = ([M][L]^{-3})([L]^2)([L]^2[T]^{-2}) = [M][L][T]^{-2} = [F]$ (konsisten).',
      ],
      substitution: '$$[m \\cdot v] = [M][L][T]^{-1} \\neq [m \\cdot g \\cdot h] = [M][L]^2[T]^{-2}$$',
      calculation: 'Suku pada Persamaan (3) memiliki dimensi berbeda sehingga mustahil dijumlahkan.',
      finalResult: 'Persamaan (3) tidak konsisten secara dimensional (Opsi E).',
      optionAnalysis: {
        A: 'Salah, energi potensial dan kinetik memiliki dimensi sama $[M][L]^2[T]^{-2}$ sehingga sah dijumlahkan.',
        B: 'Salah, hasil kali $\\rho g h$ memang berdimensi tekanan $[M][L]^{-1}[T]^{-2}$.',
        C: 'Salah, dimensi $\\rho A v^2$ tepat sama dengan dimensi gaya $[M][L][T]^{-2}$.',
        D: 'Salah, baik persamaan (1) maupun (2) konsisten.',
        E: 'Benar, momentum $[M][L][T]^{-1}$ tidak dapat dijumlahkan dengan energi $[M][L]^2[T]^{-2}$.',
      },
      formulaHighlights: [
        'Syarat Penjumlahan/Pengurangan: Dimensi antar-suku HARUS identik!',
      ],
      mrJoReminder:
        'Prinsip emas dari MR JO: Kamu tidak bisa menjumlahkan apel dengan jeruk, dan dalam fisika kamu tidak bisa menjumlahkan momentum dengan energi!',
    },
    narratorQuestionScript:
      'Soal nomor 12. Perhatikan empat persamaan fisika yang ditulis siswa pada tabel: Persamaan 1 untuk energi mekanik, Persamaan 2 untuk tekanan hidrostatis, Persamaan 3 menjumlahkan m kali v dengan m kali g kali h, dan Persamaan 4 untuk gaya dorong aliran. Berdasarkan prinsip homogenitas dimensi, persamaan manakah yang tidak konsisten sehingga pasti keliru?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Pada Persamaan 3, suku m kali v adalah momentum dengan dimensi M L T pangkat minus 1, sedangkan suku m kali g kali h adalah energi potensial dengan dimensi M L kuadrat T pangkat minus 2. Karena dimensinya berbeda, keduanya tidak boleh dijumlahkan.',
  },

  // INDIKATOR 7 — Dimensi Besaran Berdasarkan Kesetaraan
  {
    id: 13,
    indicatorNumber: 7,
    indicatorTitle: 'Dimensi Besaran Berdasarkan Kesetaraan',
    topic: 'Dimensi',
    type: 'matematis',
    stimulusText:
      'Pada desain suspensi jembatan penyeberangan di Batam Center, getaran pelat baja dimodelkan dengan persamaan simpangan dan energi elastis: $E_{\\text{total}} = \\frac{1}{2} k x^2 + \\alpha v^2$, di mana $E_{\\text{total}}$ setara dengan usaha mekanik, $x$ adalah pertambahan panjang pegas baja, dan $v$ adalah kelajuan getaran pelat.',
    visual: {
      kind: 'diagram',
      title: 'Pemodelan Dimensi Konstanta Pegas dan Parameter Inersia',
      variant: 'formula-balance',
      formulas: ['E_{\\text{total}} = \\frac{1}{2}k x^2 + \\alpha v^2', '[E_{\\text{total}}] = [\\text{Usaha}] = [M][L]^2[T]^{-2}'],
      diagramNotes: [
        'Suku 1: $\\frac{1}{2}kx^2$ setara dengan Energi',
        'Suku 2: $\\alpha v^2$ setara dengan Energi',
      ],
      caption: 'Penentuan dimensi konstanta $k$ dan $\\alpha$ berbasis kesetaraan energi.',
    },
    question:
      'Berdasarkan hubungan kesetaraan dimensi tersebut, dimensi konstanta $k$ dan $\\alpha$ berturut-turut adalah ...',
    options: {
      A: '$[M][T]^{-1}$ dan $[M][L]$',
      B: '$[M][L][T]^{-2}$ dan $[M][T]^{-1}$',
      C: '$[M][T]^{-2}$ dan $[M]$',
      D: '$[M][L]^{-1}[T]^{-2}$ dan $[M][L]^2$',
      E: '$[M][T]^{-2}$ dan $[M][L]^{-1}$',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Karena kedua suku dijumlahkan menghasilkan energi, maka $[k x^2] = [E]$ dan $[\\alpha v^2] = [E]$.',
    explanation: {
      basicConcept:
        'Memanfaatkan prinsip kesetaraan dimensi suku penjumlahan terhadap besaran total di ruas kiri.',
      knownInfo: [
        '$[E_{\\text{total}}] = [M][L]^2[T]^{-2}$',
        '$[x] = [L]$, $[v] = [L][T]^{-1}$',
      ],
      askedInfo: 'Dimensi $[k]$ dan $[\\alpha]$.',
      mainFormula: '[k] = \\frac{[E]}{[x]^2},\\qquad [\\alpha] = \\frac{[E]}{[v]^2}',
      systematicSteps: [
        'Samakan dimensi $\\frac{1}{2}kx^2$ dengan dimensi energi untuk mencari $[k]$.',
        'Samakan dimensi $\\alpha v^2$ dengan dimensi energi untuk mencari $[\\alpha]$.',
      ],
      substitution:
        '$$[k] = \\frac{[M][L]^2[T]^{-2}}{[L]^2},\\qquad [\\alpha] = \\frac{[M][L]^2[T]^{-2}}{([L][T]^{-1})^2}$$',
      calculation:
        '$$[k] = [M][T]^{-2},\\qquad [\\alpha] = \\frac{[M][L]^2[T]^{-2}}{[L]^2[T]^{-2}} = [M]$$',
      finalResult: 'Dimensi $k$ adalah $[M][T]^{-2}$ dan dimensi $\\alpha$ adalah $[M]$ (Opsi C).',
      optionAnalysis: {
        A: 'Salah, pangkat $[T]$ pada $k$ seharusnya $-2$ dan $\\alpha$ tidak memiliki $[L]$.',
        B: 'Salah, $[M][L][T]^{-2}$ adalah dimensi gaya, bukan konstanta pegas ($F/x$).',
        C: 'Benar, $[k] = [M][T]^{-2}$ dan $[\\alpha] = [M]$.',
        D: 'Salah, dimensi $k$ dan $\\alpha$ tidak sesuai hasil pembagian.',
        E: 'Salah, pada $\\alpha$ seluruh $[L]^2$ saling meniadakan.',
      },
      formulaHighlights: [
        'Konstanta pegas $k = F/x \\Rightarrow [M][T]^{-2}$',
        'Suku $\\alpha v^2$ setara energi kinetik $\\frac{1}{2}mv^2 \\Rightarrow [\\alpha] = [M]$',
      ],
      mrJoReminder:
        'Perhatikan bahwa $\\alpha v^2$ berbentuk persis seperti energi kinetik $\\frac{1}{2}mv^2$, jadi wajar sekali kalau dimensi $\\alpha$ adalah massa $[M]$!',
    },
    narratorQuestionScript:
      'Soal nomor 13. Energi total getaran pelat jembatan dinyatakan dengan E total sama dengan setengah k x kuadrat ditambah alfa v kuadrat, di mana E total setara usaha, x adalah pertambahan panjang, dan v adalah kelajuan. Tentukan dimensi konstanta k dan alfa berturut-turut!',
    narratorExplanationScript:
      'Jawaban benar adalah C. Karena kedua suku setara dengan energi yang berdimensi M L kuadrat T pangkat minus 2, maka dimensi k adalah dimensi energi dibagi L kuadrat, menghasilkan M T pangkat minus 2. Sedangkan dimensi alfa adalah dimensi energi dibagi v kuadrat, menghasilkan M saja.',
  },
  {
    id: 14,
    indicatorNumber: 7,
    indicatorTitle: 'Dimensi Besaran Berdasarkan Kesetaraan',
    topic: 'Dimensi',
    type: 'teoritis',
    stimulusText:
      'Saat menganalisis gaya sentripetal dan tekanan dinamis aliran udara di sekitar bilah turbin angin, seorang siswa menyadari bahwa dua besaran fisika berbeda dapat memiliki dimensi yang persis sama, namun tidak boleh dijumlahkan begitu saja tanpa meninjau makna fisis dan sifat skalar-vektornya.',
    visual: {
      kind: 'diagram',
      title: 'Perbandingan Pasangan Besaran Berdimensi Setara',
      variant: 'dimension-flow',
      formulas: ['[\\text{Energi Kinetik}] = [\\text{Usaha}] = [\\text{Torsi}] = [M][L]^2[T]^{-2}'],
      diagramNotes: [
        'Usaha ($W = \\vec{F} \\cdot \\vec{s}$): besaran skalar, perpindahan searah gaya',
        'Momen Gaya ($\\vec{\\tau} = \\vec{r} \\times \\vec{F}$): besaran vektor, efek rotasi',
        'Keduanya terurai ke dimensi $[M][L]^2[T]^{-2}$',
      ],
      caption: 'Analisis makna fisis di balik kesetaraan dimensi dua besaran.',
    },
    question:
      'Analisis paling tepat mengenai hubungan antara usaha mekanik ($W$) dan momen gaya ($\\tau$) yang memiliki kesetaraan dimensi $[M][L]^2[T]^{-2}$ adalah ...',
    options: {
      A: 'Usaha dan momen gaya adalah besaran yang sepenuhnya identik sehingga nilainya selalu dapat langsung dijumlahkan menjadi energi total.',
      B: 'Kesetaraan dimensi membuktikan bahwa momen gaya sebenarnya diukur dengan kalorimeter dalam satuan kalori.',
      C: 'Usaha merupakan besaran vektor sedangkan momen gaya merupakan besaran skalar sehingga dimensi keduanya hanya kebetulan mirip.',
      D: 'Keduanya memiliki dimensi sama $[M][L]^2[T]^{-2}$ karena sama-sama merupakan hasil kali gaya dan panjang, namun berbeda konsep fisisnya: usaha adalah skalar transfer energi sedangkan momen gaya adalah vektor penyebab rotasi.',
      E: 'Momen gaya tidak boleh dinyatakan dalam dimensi $[M][L]^2[T]^{-2}$ karena dimensi tersebut khusus milik usaha.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Kesetaraan dimensi menunjukkan kesamaan struktur satuan dasar, namun tidak selalu berarti kedua besaran identik secara konsep maupun sifat skalar/vektor.',
    explanation: {
      basicConcept:
        'Usaha ($W = F \\cdot s \\cos\\theta$) merupakan perkalian titik (*dot product*) yang menghasilkan besaran skalar (transfer energi), sedangkan torsi ($\\tau = r \\cdot F \\sin\\theta$) merupakan perkalian silang (*cross product*) yang menghasilkan besaran vektor (penyebab percepatan sudut).',
      knownInfo: [
        'Dimensi usaha $= [M][L]^2[T]^{-2}$',
        'Dimensi momen gaya $= [M][L]^2[T]^{-2}$',
      ],
      askedInfo: 'Analisis konseptual kesetaraan dimensi antara usaha dan momen gaya.',
      mainFormula: '[W] = [\\tau] = [M][L]^2[T]^{-2}',
      systematicSteps: [
        'Verifikasi bahwa secara dimensi keduanya identik karena sama-sama hasil kali besaran gaya dan panjang.',
        'Bedakan sifat fisisnya: usaha adalah skalar (joule), torsi adalah vektor (newton meter).',
      ],
      substitution: '$W = \\vec{F} \\cdot \\vec{s}$ (skalar, $\\text{J}$) vs $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$ (vektor, $\\text{N}\\cdot\\text{m}$).',
      calculation: 'Identik secara dimensi, berbeda secara fisis dan operasi vektornya.',
      finalResult: 'Opsi D memberikan penjelasan paling lengkap dan akurat.',
      optionAnalysis: {
        A: 'Salah, skalar energi tidak dapat dijumlahkan secara langsung dengan vektor momen gaya.',
        B: 'Salah, torsi diukur dalam newton meter, bukan kalori.',
        C: 'Salah, sifat skalar-vektornya terbalik pada pernyataan ini.',
        D: 'Benar, menjelaskan sebab kesetaraan dimensi sekaligus perbedaan fisisnya.',
        E: 'Salah, lebih dari satu besaran fisika sah memiliki dimensi yang sama.',
      },
      formulaHighlights: [
        'Dimensi Sama $\\neq$ Konsep Fisis Identik',
        '$W$ (skalar, $\\text{J}$) vs $\\tau$ (vektor, $\\text{N}\\cdot\\text{m}$)',
      ],
      mrJoReminder:
        'Kesetaraan dimensi itu seperti dua barang dengan berat yang sama, tapi fungsinya berbeda! Usaha memindahkan energi, sedangkan torsi memutar benda.',
    },
    narratorQuestionScript:
      'Soal nomor 14. Usaha mekanik W dan momen gaya tau sama-sama memiliki dimensi M L kuadrat T pangkat minus 2. Analisis manakah yang paling tepat menjelaskan hubungan kedua besaran yang setara dimensinya tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Usaha dan momen gaya berdimensi sama karena keduanya berasal dari perkalian gaya dan panjang. Namun secara fisis keduanya berbeda: usaha adalah besaran skalar yang menyatakan transfer energi, sedangkan momen gaya adalah besaran vektor yang menyebabkan rotasi.',
  },

  // INDIKATOR 8 — Menentukan Besaran dari Dimensi
  {
    id: 15,
    indicatorNumber: 8,
    indicatorTitle: 'Menentukan Besaran dari Dimensi',
    topic: 'Dimensi',
    type: 'matematis',
    stimulusText:
      'Seorang peneliti kelautan di Kepulauan Riau menuliskan persamaan kombinasi dimensi dari hasil pengolahan tiga besaran fisika: besaran $X$ berdimensi $[M][L][T]^{-2}$, besaran $Y$ berdimensi $[L]^2$, dan besaran $Z$ berdimensi $[L][T]^{-1}$. Peneliti tersebut membentuk suatu besaran baru $K$ melalui hubungan $K = \\frac{X \\cdot Z}{Y}$.',
    visual: {
      kind: 'diagram',
      title: 'Kombinasi Dimensi Besaran Uji Kelautan',
      variant: 'formula-balance',
      formulas: ['K = \\frac{X \\cdot Z}{Y}'],
      diagramNotes: [
        '$[X] = [M][L][T]^{-2}$',
        '$[Y] = [L]^2$',
        '$[Z] = [L][T]^{-1}$',
      ],
      caption: 'Hitung dimensi akhir $K$ untuk mengidentifikasi besaran fisikanya.',
    },
    question:
      'Berdasarkan analisis kombinasi dimensi tersebut, dimensi akhir dan besaran fisika yang diwakili oleh $K$ adalah ...',
    options: {
      A: '$[M][L]^{-1}[T]^{-2}$, yaitu Tekanan hidrostatis',
      B: '$[M][T]^{-3}$, yaitu Intensitas gelombang atau daya per satuan luas',
      C: '$[M][L]^2[T]^{-3}$, yaitu Daya mekanik',
      D: '$[M][L]^{-3}$, yaitu Massa jenis air laut',
      E: '$[M][L][T]^{-1}$, yaitu Momentum fluida',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Operasi perkalian dan pembagian dimensi mengikuti aturan eksponen aljabar. Intensitas adalah daya per satuan luas: $I = P / A$.',
    explanation: {
      basicConcept:
        'Dengan menyederhanakan pangkat $[M]$, $[L]$, dan $[T]$ dari kombinasi $K = (X \\cdot Z) / Y$, kita dapat mencocokkannya dengan dimensi besaran fisika standar.',
      knownInfo: [
        '$[X] = [M][L][T]^{-2}$ (Gaya)',
        '$[Y] = [L]^2$ (Luas)',
        '$[Z] = [L][T]^{-1}$ (Kecepatan)',
      ],
      askedInfo: 'Dimensi akhir $[K]$ dan nama besaran fisika yang sesuai.',
      mainFormula: '[K] = \\frac{[X] \\cdot [Z]}{[Y]}',
      systematicSteps: [
        'Kalikan dimensi pembilang: $[X]\\cdot[Z] = ([M][L][T]^{-2})([L][T]^{-1}) = [M][L]^2[T]^{-3}$ (Daya!).',
        'Bagilah dengan dimensi penyebut $[Y] = [L]^2$.',
        'Identifikasi besaran dengan dimensi Daya dibagi Luas = Intensitas.',
      ],
      substitution: '$$[K] = \\frac{[M][L][T]^{-2} \\cdot [L][T]^{-1}}{[L]^2}$$',
      calculation: '$$[K] = \\frac{[M][L]^2[T]^{-3}}{[L]^2} = [M][T]^{-3}$$',
      finalResult:
        'Dimensi $K$ adalah $[M][T]^{-3}$ yang mewakili besaran intensitas (daya per satuan luas) (Opsi B).',
      optionAnalysis: {
        A: 'Salah, dimensi tekanan adalah $[M][L]^{-1}[T]^{-2}$ (tidak ada perkalian $[Z]$).',
        B: 'Benar, $(F \\cdot v)/A = P/A = \\text{Intensitas}$, berdimensi $[M][T]^{-3}$.',
        C: 'Salah, $[M][L]^2[T]^{-3}$ belum dibagi luas $[Y] = [L]^2$.',
        D: 'Salah, massa jenis berdimensi $[M][L]^{-3}$.',
        E: 'Salah, momentum berdimensi $[M][L][T]^{-1}$.',
      },
      formulaHighlights: [
        '$\\text{Daya } P = F \\cdot v \\Rightarrow [M][L]^2[T]^{-3}$',
        '$\\text{Intensitas } I = \\frac{P}{A} \\Rightarrow [M][T]^{-3}$',
      ],
      mrJoReminder:
        'Kenali komponennya dulu! $X$ adalah gaya, $Z$ adalah kecepatan, sehingga $X \\cdot Z$ adalah daya. Daya dibagi luas $Y$ adalah intensitas!',
    },
    narratorQuestionScript:
      'Soal nomor 15. Diketahui besaran X berdimensi M L T pangkat minus 2, besaran Y berdimensi L kuadrat, dan besaran Z berdimensi L T pangkat minus 1. Jika dibentuk besaran baru K sama dengan X dikali Z dibagi Y, tentukan dimensi akhir dan besaran fisika yang diwakili oleh K!',
    narratorExplanationScript:
      'Jawaban benar adalah B. Perkalian X dan Z menghasilkan dimensi M L kuadrat T pangkat minus 3, yang merupakan dimensi daya. Kemudian dibagi Y yaitu L kuadrat, sehingga L kuadrat saling meniadakan dan menyisakan dimensi M T pangkat minus 3. Daya dibagi luas merupakan besaran intensitas.',
  },
  {
    id: 16,
    indicatorNumber: 8,
    indicatorTitle: 'Menentukan Besaran dari Dimensi',
    topic: 'Dimensi',
    type: 'teoritis',
    stimulusText:
      'Dalam soal evaluasi laboratorium mekanika, tercatat dimensi suatu besaran yang muncul saat menganalisis tarikan tali pada lift barang di gedung perkantoran Batam Center: $[M][L]^2[T]^{-3}$. Guru meminta siswa menentukan besaran fisika apakah yang memiliki dimensi tersebut serta mengaitkannya dengan laju transfer energi.',
    visual: {
      kind: 'diagram',
      title: 'Dekonstruksi Dimensi $[M][L]^2[T]^{-3}$',
      variant: 'dimension-flow',
      formulas: ['[M][L]^2[T]^{-3} = \\frac{[M][L]^2[T]^{-2}}{[T]}'],
      diagramNotes: [
        'Pembilang $[M][L]^2[T]^{-2}$ merupakan dimensi Usaha / Energi',
        'Penyebut $[T]$ merupakan dimensi Waktu',
        'Rasio Usaha per satuan waktu menunjukkan laju perubahan energi',
      ],
      caption: 'Mengurai dimensi menjadi kombinasi besaran fisika yang bermakna.',
    },
    question:
      'Besaran fisika yang tepat untuk dimensi $[M][L]^2[T]^{-3}$ beserta interpretasi fisisnya adalah ...',
    options: {
      A: 'Usaha mekanik, karena menyatakan besar gaya yang bekerja sepanjang jarak tertentu.',
      B: 'Tekanan fluida, karena menyatakan gaya yang menekan tiap satuan luas permukaan.',
      C: 'Momentum sudut, karena menyatakan kecenderungan benda untuk terus berotasi.',
      D: 'Daya, karena dimensi tersebut merupakan hasil bagi dimensi usaha ($[M][L]^2[T]^{-2}$) dengan waktu ($[T]$) yang menggambarkan laju usaha atau energi tiap sekon.',
      E: 'Percepatan sentripetal, karena menyatakan perubahan arah kecepatan tiap satuan waktu.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Daya ($P$) didefinisikan sebagai usaha atau energi yang dipindahkan tiap satuan waktu: $P = W / t$, sehingga dimensinya adalah $[M][L]^2[T]^{-3}$.',
    explanation: {
      basicConcept:
        'Memecah pangkat $[T]^{-3}$ menjadi $[T]^{-2} \\cdot [T]^{-1}$ memudahkan kita mengenali dimensi usaha per satuan waktu.',
      knownInfo: ['Dimensi target: $[M][L]^2[T]^{-3}$'],
      askedInfo: 'Besaran fisika yang sesuai dan interpretasi fisisnya.',
      mainFormula: 'P = \\frac{W}{t} \\implies [P] = \\frac{[M][L]^2[T]^{-2}}{[T]} = [M][L]^2[T]^{-3}',
      systematicSteps: [
        'Pisahkan faktor $[T]^{-1}$ dari $[M][L]^2[T]^{-3}$ sehingga diperoleh $[M][L]^2[T]^{-2} / [T]$.',
        'Kenali bahwa $[M][L]^2[T]^{-2}$ adalah usaha/energi, sehingga dibagi waktu menghasilkan Daya.',
      ],
      substitution: '$$[P] = [W] \\cdot [t]^{-1} = ([M][L]^2[T]^{-2})([T]^{-1}) = [M][L]^2[T]^{-3}$$',
      calculation: 'Dimensi cocok 100% dengan besaran Daya.',
      finalResult: 'Besaran tersebut adalah Daya (Opsi D).',
      optionAnalysis: {
        A: 'Salah, usaha berdimensi $[M][L]^2[T]^{-2}$ (pangkat waktu $-2$).',
        B: 'Salah, tekanan berdimensi $[M][L]^{-1}[T]^{-2}$.',
        C: 'Salah, momentum sudut ($L = mvr$) berdimensi $[M][L]^2[T]^{-1}$.',
        D: 'Benar, dimensi daya dan makna fisis laju transfer energi tepat.',
        E: 'Salah, percepatan berdimensi $[L][T]^{-2}$ tanpa faktor massa $[M]$.',
      },
      formulaHighlights: [
        '$[M][L]^2[T]^{-2}$ = Energi / Usaha',
        '$[M][L]^2[T]^{-3}$ = Daya (Energi per detik)',
      ],
      mrJoReminder:
        'Cara cepat MR JO menghafal dimensi daya: ingat energi adalah $M L^2 T^{-2}$, karena daya adalah energi per sekon, pangkat $T$-nya tinggal dikurangi satu lagi menjadi $T^{-3}$!',
    },
    narratorQuestionScript:
      'Soal nomor 16. Diketahui suatu besaran fisika memiliki dimensi M L kuadrat T pangkat minus 3. Besaran fisika apakah yang tepat mewakili dimensi tersebut beserta interpretasi fisisnya?',
    narratorExplanationScript:
      'Jawaban benar adalah D, yaitu Daya. Dimensi M L kuadrat T pangkat minus 3 dapat diurai menjadi dimensi usaha M L kuadrat T pangkat minus 2 dibagi dimensi waktu T. Secara fisis, ini menggambarkan laju usaha atau energi tiap satuan waktu.',
  },

  // INDIKATOR 9 — Pasangan Besaran dan Dimensi
  {
    id: 17,
    indicatorNumber: 9,
    indicatorTitle: 'Pasangan Besaran dan Dimensi',
    topic: 'Dimensi',
    type: 'matematis',
    stimulusText:
      'Dalam lembar kerja siswa SMA Negeri 23 Batam, terdapat empat pasangan besaran dan dimensinya yang diturunkan dari rumus masing-masing besaran. Siswa diminta menguji kebenaran seluruh pasangan tersebut melalui analisis dimensional.',
    visual: {
      kind: 'table',
      title: 'Tabel 7. Pengujian Pasangan Besaran, Rumus, dan Dimensi',
      headers: ['No', 'Besaran', 'Rumus Acuan', 'Dimensi Tertulis'],
      rows: [
        ['1', 'Kalor jenis ($c$)', '$Q = m c \\Delta T$', '$[L]^2[T]^{-2}[\\theta]^{-1}$'],
        ['2', 'Muatan listrik ($q$)', '$q = I \\cdot t$', '$[I][T]$'],
        ['3', 'Frekuensi ($f$)', '$f = 1/T_{\\text{periode}}$', '$[T]^{-1}$'],
        ['4', 'Tekanan ($P$)', '$P = F/A$', '$[M][L]^{-2}[T]^{-2}$'],
      ],
      caption: 'Periksa kebenaran tiap baris menggunakan substitusi dimensi pokok.',
    },
    question:
      'Berdasarkan uji analisis dimensional pada tabel tersebut, pasangan besaran dan dimensi yang BENAR ditunjukkan oleh nomor ...',
    options: {
      A: '1 dan 4 saja',
      B: '1, 2, dan 3 saja',
      C: '2 dan 4 saja',
      D: '1, 3, dan 4 saja',
      E: 'Semua pasangan benar',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Kalor $Q$ memiliki dimensi energi $[M][L]^2[T]^{-2}$, sehingga kalor jenis $c = Q/(m\\Delta T)$ berdimensi $[L]^2[T]^{-2}[\\theta]^{-1}$. Sedangkan tekanan $P = F/A$ berdimensi $[M][L]^{-1}[T]^{-2}$.',
    explanation: {
      basicConcept:
        'Pengujian pasangan dilakukan dengan menurunkan dimensi dari definisi matematis setiap besaran.',
      knownInfo: [
        'Dimensi suhu $[\\Delta T] = [\\theta]$, kuat arus $[I]$, waktu $[T]$, massa $[M]$, panjang $[L]$.',
      ],
      askedInfo: 'Nomor baris yang memiliki pasangan besaran dan dimensi yang benar.',
      mainFormula: '[c] = \\frac{[Q]}{[m][\\Delta T]},\\quad [q] = [I][T],\\quad [f] = [T]^{-1},\\quad [P] = \\frac{[F]}{[A]}',
      systematicSteps: [
        'Uji baris 1: $[c] = \\frac{[M][L]^2[T]^{-2}}{[M][\\theta]} = [L]^2[T]^{-2}[\\theta]^{-1}$ (Benar).',
        'Uji baris 2: $[q] = [I][T]$ (Benar).',
        'Uji baris 3: $[f] = [T]^{-1}$ (Benar).',
        'Uji baris 4: $[P] = \\frac{[M][L][T]^{-2}}{[L]^2} = [M][L]^{-1}[T]^{-2}$, tertulis $[L]^{-2}$ (Salah).',
      ],
      substitution:
        '$$[c] = \\frac{[M][L]^2[T]^{-2}}{[M][\\theta]} = [L]^2[T]^{-2}[\\theta]^{-1},\\qquad [P] = \\frac{[M][L][T]^{-2}}{[L]^2} = [M][L]^{-1}[T]^{-2}$$',
      calculation: 'Baris 1, 2, dan 3 tepat; baris 4 keliru pada pangkat $[L]$.',
      finalResult: 'Pasangan yang benar adalah 1, 2, dan 3 saja (Opsi B).',
      optionAnalysis: {
        A: 'Salah, baris 4 keliru karena tertulis $[L]^{-2}$ padahal seharusnya $[L]^{-1}$.',
        B: 'Benar, hasil uji matematis mengonfirmasi nomor 1, 2, dan 3.',
        C: 'Salah, baris 4 tidak tepat.',
        D: 'Salah, baris 4 keliru dan baris 2 terlewat.',
        E: 'Salah, baris 4 tidak lulus uji dimensional.',
      },
      formulaHighlights: [
        'Kalor jenis $c$: $[L]^2[T]^{-2}[\\theta]^{-1}$ (massa $M$ saling meniadakan)',
        'Tekanan $P$: $[M][L]^{-1}[T]^{-2}$',
      ],
      mrJoReminder:
        'Hati-hati dengan dimensi kalor jenis! Banyak siswa mengira masih ada $[M]$-nya, padahal $[M]$ pada kalor $Q$ dicoret oleh $[M]$ pada massa $m$ di penyebut.',
    },
    narratorQuestionScript:
      'Soal nomor 17. Perhatikan tabel pengujian dimensi: nomor 1 kalor jenis, nomor 2 muatan listrik, nomor 3 frekuensi, dan nomor 4 tekanan. Berdasarkan uji analisis dimensional terhadap rumus masing-masing, pasangan manakah yang benar?',
    narratorExplanationScript:
      'Jawaban benar adalah B, yaitu nomor 1, 2, dan 3 saja. Untuk kalor jenis, dimensi kalor dibagi massa dan suhu membuat dimensi massa saling mencoret sehingga tersisa L kuadrat T pangkat minus 2 teta pangkat minus 1. Muatan listrik I kali T dan frekuensi T pangkat minus 1 juga tepat. Sementara tekanan seharusnya M L pangkat minus 1 T pangkat minus 2, bukan L pangkat minus 2.',
  },
  {
    id: 18,
    indicatorNumber: 9,
    indicatorTitle: 'Pasangan Besaran dan Dimensi',
    topic: 'Dimensi',
    type: 'teoritis',
    stimulusText:
      'Dalam penyusunan kartu ringkasan materi Fisika Kelas X, seorang siswa menuliskan beberapa pasangan langsung antara nama besaran turunan mekanika dengan notasi dimensinya.',
    visual: {
      kind: 'diagram',
      title: 'Daftar Kartu Pasangan Besaran dan Dimensi',
      variant: 'si-base-map',
      diagramNotes: [
        'Dimensi Panjang: $[L]$',
        'Dimensi Massa: $[M]$',
        'Dimensi Waktu: $[T]$',
        'Gaya = massa $\\times$ percepatan',
      ],
      caption: 'Cocokkan nama besaran fisika dengan notasi dimensi bakunya.',
    },
    question:
      'Manakah pasangan besaran dan dimensi berikut ini yang paling tepat?',
    options: {
      A: 'Massa jenis : $[M][L]^3$',
      B: 'Percepatan : $[L][T]^{-1}$',
      C: 'Gaya : $[M][L]^2[T]^{-2}$',
      D: 'Momentum : $[M][L]^2[T]^{-1}$',
      E: 'Massa jenis : $[M][L]^{-3}$ dan Gaya : $[M][L][T]^{-2}$',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Massa jenis adalah $\\rho = m / V \\Rightarrow [M][L]^{-3}$, dan gaya adalah $F = m \\cdot a \\Rightarrow [M][L][T]^{-2}$.',
    explanation: {
      basicConcept:
        'Setiap besaran memiliki pasangan dimensi unik yang mencerminkan pangkat positif atau negatif dari satuan dasarnya.',
      knownInfo: ['Lima pasangan usulan dalam opsi A hingga E.'],
      askedInfo: 'Pasangan besaran dan dimensi yang sepenuhnya tepat.',
      mainFormula: '[\\rho] = \\frac{[M]}{[L]^3} = [M][L]^{-3},\\qquad [F] = [M]\\cdot[L][T]^{-2}',
      systematicSteps: [
        'Cek massa jenis: $\\text{kg}/\\text{m}^3 \\rightarrow [M][L]^{-3}$.',
        'Cek percepatan: $\\text{m/s}^2 \\rightarrow [L][T]^{-2}$ (bukan $[T]^{-1}$).',
        'Cek gaya: $\\text{kg}\\cdot\\text{m/s}^2 \\rightarrow [M][L][T]^{-2}$.',
        'Cek momentum: $\\text{kg}\\cdot\\text{m/s} \\rightarrow [M][L][T]^{-1}$.',
      ],
      substitution: 'Opsi E memuat dua pasangan yang keduanya benar.',
      calculation: 'Massa jenis $= [M][L]^{-3}$ dan Gaya $= [M][L][T]^{-2}$.',
      finalResult: 'Pasangan yang tepat terdapat pada Opsi E.',
      optionAnalysis: {
        A: 'Salah, pangkat $[L]$ massa jenis seharusnya $-3$ karena volume berada di penyebut.',
        B: 'Salah, $[L][T]^{-1}$ adalah dimensi kecepatan, bukan percepatan.',
        C: 'Salah, $[M][L]^2[T]^{-2}$ adalah dimensi usaha/energi, bukan gaya.',
        D: 'Salah, momentum memiliki $[L]^1$, bukan $[L]^2$.',
        E: 'Benar, kedua pasangan pada opsi ini akurat.',
      },
      formulaHighlights: [
        '$[\\rho] = [M][L]^{-3}$',
        '$[F] = [M][L][T]^{-2}$',
      ],
      mrJoReminder:
        'Kalau volume atau waktu berada di bawah garis pecahan (penyebut), jangan pernah lupa memberi tanda pangkat negatif saat menuliskan dimensinya!',
    },
    narratorQuestionScript:
      'Soal nomor 18. Perhatikan kartu pasangan besaran dan notasi dimensinya. Manakah pasangan besaran dan dimensi berikut ini yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Massa jenis sama dengan massa dibagi volume sehingga berdimensi M L pangkat minus 3, dan gaya sama dengan massa kali percepatan sehingga berdimensi M L T pangkat minus 2. Opsi lainnya salah karena pangkat pada panjang atau waktunya tidak sesuai.',
  },

  // INDIKATOR 10 — Fungsi Dimensi dalam Fisika
  {
    id: 19,
    indicatorNumber: 10,
    indicatorTitle: 'Fungsi Dimensi dalam Fisika',
    topic: 'Dimensi',
    type: 'matematis',
    stimulusText:
      'Seorang siswa mencoba mengingat rumus jarak tempuh gerak lurus berubah beraturan ($s$) dengan kecepatan awal $v_0$, percepatan $a$, dan waktu $t$. Ia ragu di antara beberapa pilihan persamaan berikut dan memutuskan mengujinya menggunakan analisis dimensi sebelum mengerjakan hitungan lintasan sepeda motor.',
    visual: {
      kind: 'table',
      title: 'Tabel 8. Lima Kandidat Rumus Jarak Tempuh GLBB',
      headers: ['Opsi Uji', 'Kandidat Persamaan'],
      rows: [
        ['Model 1', '$s = v_0 t + \\frac{1}{2} a t^2$'],
        ['Model 2', '$s = v_0 t^2 + \\frac{1}{2} a t$'],
        ['Model 3', '$s = \\frac{v_0}{t} + \\frac{1}{2} a t^2$'],
        ['Model 4', '$s = v_0 t + \\frac{1}{2} a^2 t$'],
        ['Model 5', '$s = v_0 a + \\frac{1}{2} t^2$'],
      ],
      caption: 'Dimensi ruas kiri $[s] = [L]$ harus sama dengan setiap suku di ruas kanan.',
    },
    question:
      'Melalui pengujian kesesuaian dimensi pada setiap suku persamaan, model rumus manakah yang sah secara dimensional untuk menyatakan jarak tempuh $s$?',
    options: {
      A: 'Model 1 ($s = v_0 t + \\frac{1}{2} a t^2$)',
      B: 'Model 2 ($s = v_0 t^2 + \\frac{1}{2} a t$)',
      C: 'Model 3 ($s = \\frac{v_0}{t} + \\frac{1}{2} a t^2$)',
      D: 'Model 4 ($s = v_0 t + \\frac{1}{2} a^2 t$)',
      E: 'Model 5 ($s = v_0 a + \\frac{1}{2} t^2$)',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Salah satu fungsi utama analisis dimensi adalah menguji kebenaran struktur persamaan fisika: dimensi ruas kiri harus tepat sama dengan dimensi setiap suku di ruas kanan.',
    explanation: {
      basicConcept:
        'Jika suatu rumus fisika benar, seluruh suku penjumlahan harus menghasilkan dimensi akhir $[L]$ yang sama dengan jarak tempuh $s$.',
      knownInfo: [
        '$[s] = [L]$, $[v_0] = [L][T]^{-1}$, $[a] = [L][T]^{-2}$, $[t] = [T]$',
      ],
      askedInfo: 'Model persamaan yang seluruh sukunya berdimensi $[L]$.',
      mainFormula: '[s] = [v_0 t] = [a t^2] = [L]',
      systematicSteps: [
        'Uji Model 1 suku pertama: $[v_0 t] = ([L][T]^{-1})([T]) = [L]$.',
        'Uji Model 1 suku kedua: $[a t^2] = ([L][T]^{-2})([T]^2) = [L]$.',
        'Uji Model 2–5: semua mengandung suku yang menghasilkan $[L][T]$, $[L][T]^{-1}$, $[L]^2[T]^{-3}$, atau $[T]^2$ sehingga gagal.',
      ],
      substitution:
        '$$\\text{Model 1: } [L] = ([L][T]^{-1})[T] + ([L][T]^{-2})[T]^2$$',
      calculation: '$$[L] = [L] + [L] \\quad (\\text{Konsisten})$$',
      finalResult: 'Model 1 ($s = v_0 t + \\frac{1}{2}at^2$) adalah persamaan yang benar secara dimensional (Opsi A).',
      optionAnalysis: {
        A: 'Benar, kedua suku ruas kanan berdimensi panjang $[L]$.',
        B: 'Salah, $v_0 t^2$ berdimensi $[L][T]$ dan $at$ berdimensi $[L][T]^{-1}$.',
        C: 'Salah, $v_0/t$ berdimensi $[L][T]^{-2}$ (percepatan).',
        D: 'Salah, $a^2 t$ berdimensi $[L]^2[T]^{-3}$.',
        E: 'Salah, $v_0 a$ berdimensi $[L]^2[T]^{-3}$ dan $t^2$ berdimensi $[T]^2$.',
      },
      formulaHighlights: [
        'Uji Dimensi GLBB: $[v_0 t] = [L]$ dan $[at^2] = [L]$',
      ],
      mrJoReminder:
        'Lupa rumus saat ujian? Gunakan analisis dimensi! Jika ruas kanan tidak menghasilkan dimensi yang sama dengan ruas kiri, rumus itu pasti salah.',
    },
    narratorQuestionScript:
      'Soal nomor 19. Seorang siswa ragu memilih rumus jarak tempuh s gerak lurus berubah beraturan dari lima kandidat model pada tabel. Melalui pengujian kesesuaian dimensi pada setiap suku persamaan, model rumus manakah yang sah secara dimensional?',
    narratorExplanationScript:
      'Jawaban benar adalah A, yaitu Model 1: s sama dengan v0 t ditambah setengah a t kuadrat. Dimensi v0 kali t adalah L T pangkat minus 1 dikali T sama dengan L. Dimensi a kali t kuadrat adalah L T pangkat minus 2 dikali T kuadrat sama dengan L. Kedua suku berdimensi L sehingga konsisten dengan jarak tempuh s.',
  },
  {
    id: 20,
    indicatorNumber: 10,
    indicatorTitle: 'Fungsi Dimensi dalam Fisika',
    topic: 'Dimensi',
    type: 'teoritis',
    stimulusText:
      'Seorang mahasiswa teknik mesin menuliskan laporan simulasi aliran udara: $P_1 + \\frac{1}{2}\\rho v^2 = P_2$. Namun seorang dosen penguji langsung menemukan adanya kekeliruan saat melihat draft laporan lain yang menuliskan $P_1 + \\rho v = P_2$, bahkan sebelum memasukkan angka ke dalam komputer.',
    visual: {
      kind: 'diagram',
      title: 'Peran Analisis Dimensi dalam Verifikasi Persamaan Fisika',
      variant: 'dimension-flow',
      formulas: ['P_1 + \\frac{1}{2}\\rho v^2 = P_2 \\quad (\\text{Valid})', 'P_1 + \\rho v = P_2 \\quad (\\text{Gagal Uji Dimensi})'],
      diagramNotes: [
        'Fungsi 1: Memeriksa konsistensi satuan dan kebenaran struktur persamaan',
        'Fungsi 2: Menurunkan hubungan pangkat antarvariabel eksperimen',
        'Keterbatasan: Tidak dapat menentukan nilai konstanta numerik murni seperti $\\frac{1}{2}$ atau $2\\pi$',
      ],
      caption: 'Keunggulan sekaligus batasan penggunaan analisis dimensi dalam fisika.',
    },
    question:
      'Evaluasi yang paling tepat mengenai fungsi dan keterbatasan analisis dimensi dalam fisika adalah ...',
    options: {
      A: 'Analisis dimensi dapat menentukan secara pasti apakah konstanta pengali sebuah rumus bernilai $\\frac{1}{2}$, $\\pi$, atau $2$.',
      B: 'Analisis dimensi hanya berguna untuk besaran pokok, sedangkan untuk besaran turunan harus dihitung secara numerik.',
      C: 'Analisis dimensi berfungsi memeriksa kebenaran persamaan dan konsistensi satuan antar-suku, serta memprediksi bentuk ketergantungan variabel, tetapi tidak dapat menentukan nilai konstanta tak berdimensi.',
      D: 'Jika dua ruas memiliki dimensi yang sama, maka konstanta di depan rumus otomatis bernilai $1$ tanpa perlu eksperimen.',
      E: 'Analisis dimensi dapat menggantikan seluruh kegiatan praktikum laboratorium karena mampu menghasilkan nilai numerik eksak.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Dua fungsi utama analisis dimensi adalah menguji konsistensi/kebenaran persamaan fisika dan menentukan dimensi atau hubungan pangkat antarbesaran; keterbatasannya ialah tidak mampu menemukan nilai konstanta tak berdimensi.',
    explanation: {
      basicConcept:
        'Analisis dimensi merupakan alat verifikasi logika matematika-fisika yang sangat kuat untuk mendeteksi kesalahan rumus (seperti hilangnya pangkat kuadrat pada $\\rho v^2$), sekaligus memiliki batasan pada konstanta tanpa satuan.',
      knownInfo: [
        'Draft 1: $P_1 + \\frac{1}{2}\\rho v^2 = P_2$ (konsisten pada $[M][L]^{-1}[T]^{-2}$).',
        'Draft 2: $P_1 + \\rho v = P_2$ (suku $\\rho v$ berdimensi $[M][L]^{-2}[T]^{-1}$, langsung terdeteksi salah).',
      ],
      askedInfo: 'Fungsi dan batasan analisis dimensi yang paling akurat.',
      mainFormula: '\\text{Uji Dimensi} \\implies \\text{Konsistensi Satuan & Pangkat Variabel (Tanpa Konstanta Murni)}',
      systematicSteps: [
        'Identifikasi mengapa dosen langsung tahu $P_1 + \\rho v = P_2$ salah tanpa menghitung angka: dimensi $\\rho v$ tidak sama dengan tekanan.',
        'Ingat bahwa koefisien $\\frac{1}{2}$ pada $\\frac{1}{2}\\rho v^2$ tidak berdimensi sehingga tidak bisa dideteksi lewat dimensi.',
      ],
      substitution: '$[\\frac{1}{2}\\rho v^2] = [\\rho v^2] = [M][L]^{-1}[T]^{-2}$.',
      calculation: 'Opsi C merangkum fungsi sekaligus keterbatasan analisis dimensi secara tepat.',
      finalResult: 'Fungsi dan batasan analisis dimensi terangkum pada Opsi C.',
      optionAnalysis: {
        A: 'Salah, konstanta tanpa satuan seperti $\\frac{1}{2}$ atau $\\pi$ hanya dapat diperoleh melalui eksperimen atau penurunan teori.',
        B: 'Salah, analisis dimensi justru paling sering digunakan untuk besaran dan persamaan turunan.',
        C: 'Benar, mencakup fungsi verifikasi persamaan, konsistensi satuan, dan keterbatasan konstanta tak berdimensi.',
        D: 'Salah, persamaan yang benar secara dimensi tetap bisa memiliki konstanta selain 1 (misal $\\frac{1}{2}mv^2$).',
        E: 'Salah, eksperimen tetap wajib untuk menentukan konstanta dan validasi empiris.',
      },
      formulaHighlights: [
        'Bisa dilakukan dimensi: Uji persamaan & pangkat variabel',
        'Tidak bisa dilakukan dimensi: Menentukan nilai konstanta tak berdimensi ($\\frac{1}{2}, \\pi, 2\\pi$)',
      ],
      mrJoReminder:
        'Ingat baik-baik ya: analisis dimensi bisa langsung menangkap kalau kamu lupa kuadrat pada kecepatan, tapi tidak bisa memberitahumu apakah di depan rumus ada angka setengah atau tidak!',
    },
    narratorQuestionScript:
      'Soal nomor 20. Seorang dosen langsung mendeteksi kesalahan pada draft persamaan fluida P1 ditambah rho kali v sama dengan P2 sebelum memasukkan angka apa pun. Evaluasi manakah yang paling tepat mengenai fungsi dan keterbatasan analisis dimensi dalam fisika?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Analisis dimensi berfungsi memeriksa kebenaran struktur persamaan serta konsistensi satuan antar-suku, dan dapat membantu memprediksi hubungan pangkat variabel. Namun keterbatasannya adalah tidak dapat menentukan nilai konstanta tak berdimensi seperti setengah atau dua pi.',
  },
];
