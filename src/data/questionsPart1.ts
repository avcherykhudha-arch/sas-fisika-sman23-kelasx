import { PhysicsQuestion } from '../types/physics';

export const QUESTIONS_PART_1: PhysicsQuestion[] = [
  // INDIKATOR 1 — Besaran Pokok
  {
    id: 1,
    indicatorNumber: 1,
    indicatorTitle: 'Besaran Pokok',
    topic: 'Besaran dan Satuan',
    type: 'matematis',
    stimulusText:
      'Tim praktikum Fisika kelas X SMA Negeri 23 Batam melakukan pengujian pemanasan kawat tembaga di laboratorium. Mereka mencatat empat data fisis secara berurutan: panjang awal kawat $L = 120\\ \\text{cm}$, massa kawat $m = 450\\ \\text{g}$, arus listrik yang dialirkan $I = 2{,}5\\ \\text{A}$, dan laju pertambahan suhu rata-rata selama $2\\ \\text{menit}$ adalah $\\Delta T / \\Delta t$. Setelah konversi ke satuan SI, siswa menghitung rasio massa per satuan panjang $\\lambda = m / L$ serta jumlah muatan yang mengalir $Q = I \\cdot t$.',
    visual: {
      kind: 'table',
      title: 'Tabel 1. Data Pengukuran Pengujian Kawat Tembaga',
      headers: ['Variabel Uji', 'Nilai Terukur', 'Alat Ukur', 'Kategori Awal'],
      rows: [
        ['Panjang kawat ($L$)', '$120\\ \\text{cm}$', 'Mistar', 'Besaran X'],
        ['Massa kawat ($m$)', '$450\\ \\text{g}$', 'Neraca Ohauss', 'Besaran X'],
        ['Kuat arus ($I$)', '$2{,}5\\ \\text{A}$', 'Amperemeter', 'Besaran X'],
        ['Waktu alir ($t$)', '$2\\ \\text{menit}$', 'Stopwatch', 'Besaran X'],
        ['Muatan listrik ($Q$)', '$I \\times t$', 'Perhitungan', 'Besaran Y'],
      ],
      caption: 'Data pengamatan langsung di Laboratorium Fisika SMAN 23 Batam.',
    },
    question:
      'Berdasarkan data hasil konversi ke dalam Sistem Internasional (SI), pernyataan analisis kuantitatif yang paling tepat mengenai besaran pokok pada percobaan tersebut adalah ...',
    options: {
      A: 'Jumlah seluruh nilai besaran pokok dalam satuan SI adalah $L = 1{,}2\\ \\text{m}$, $m = 0{,}45\\ \\text{kg}$, $I = 2{,}5\\ \\text{A}$, dan $Q = 300\\ \\text{C}$.',
      B: 'Rasio massa per panjang $\\lambda = 0{,}375\\ \\text{kg/m}$ merupakan besaran pokok karena disusun langsung dari massa dan panjang.',
      C: 'Empat besaran pokok yang diukur langsung memiliki nilai SI berturut-turut $L = 1{,}2\\ \\text{m}$, $m = 0{,}45\\ \\text{kg}$, $I = 2{,}5\\ \\text{A}$, dan $t = 120\\ \\text{s}$, sedangkan $Q = 300\\ \\text{C}$ adalah besaran turunan.',
      D: 'Kuat arus listrik $I = 2{,}5\\ \\text{A}$ merupakan besaran turunan karena diperoleh dari $Q/t = 300\\ \\text{C} / 120\\ \\text{s}$.',
      E: 'Selisih waktu pengamatan sebesar $120\\ \\text{s}$ termasuk besaran turunan karena menggunakan satuan sekon hasil konversi dari menit.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Tujuh besaran pokok dalam SI adalah panjang (meter), massa (kilogram), waktu (sekon), kuat arus listrik (ampere), suhu (kelvin), intensitas cahaya (kandela), dan jumlah zat (mol). Konversi satuan tidak mengubah status suatu besaran pokok.',
    explanation: {
      basicConcept:
        'Besaran pokok adalah besaran yang satuannya telah ditetapkan terlebih dahulu dan tidak diturunkan dari besaran lain. Sementara besaran yang diperoleh melalui operasi perkalian atau pembagian antarbesaran pokok (seperti muatan listrik $Q = I \\cdot t$ dan rapat massa linier $\\lambda = m/L$) adalah besaran turunan.',
      knownInfo: [
        'Panjang kawat $L = 120\\ \\text{cm}$',
        'Massa kawat $m = 450\\ \\text{g}$',
        'Kuat arus $I = 2{,}5\\ \\text{A}$',
        'Waktu $t = 2\\ \\text{menit}$',
      ],
      askedInfo: 'Analisis konversi satuan SI yang benar sekaligus pemilahan besaran pokok dan turunan.',
      mainFormula: 'L_{\\text{SI}} = \\frac{L_{\\text{cm}}}{100},\\quad m_{\\text{SI}} = \\frac{m_{\\text{g}}}{1000},\\quad t_{\\text{SI}} = t_{\\text{menit}} \\times 60,\\quad Q = I \\cdot t',
      systematicSteps: [
        'Konversikan keempat besaran hasil pengukuran langsung ke satuan dasar SI.',
        'Identifikasi apakah masing-masing variabel termasuk dalam 7 besaran pokok SI.',
        'Hitung nilai muatan listrik $Q$ dan tentukan statusnya sebagai besaran turunan.',
      ],
      substitution:
        '$$L = \\frac{120}{100}\\ \\text{m}, \\quad m = \\frac{450}{1000}\\ \\text{kg}, \\quad t = 2 \\times 60\\ \\text{s}, \\quad Q = 2{,}5 \\times 120\\ \\text{C}$$',
      calculation:
        '$$L = 1{,}2\\ \\text{m};\\quad m = 0{,}45\\ \\text{kg};\\quad I = 2{,}5\\ \\text{A};\\quad t = 120\\ \\text{s};\\quad Q = 300\\ \\text{C}$$',
      finalResult:
        'Keempat besaran pokok bernilai $1{,}2\\ \\text{m}$, $0{,}45\\ \\text{kg}$, $2{,}5\\ \\text{A}$, dan $120\\ \\text{s}$, sementara $Q = 300\\ \\text{C}$ termasuk besaran turunan.',
      optionAnalysis: {
        A: 'Salah, $Q$ ($300\\ \\text{C}$) adalah besaran turunan, bukan besaran pokok.',
        B: 'Salah, $\\lambda = m/L$ diturunkan dari massa dibagi panjang sehingga merupakan besaran turunan.',
        C: 'Benar, seluruh konversi SI tepat dan pemilahan antara empat besaran pokok dan muatan $Q$ sebagai turunan akurat.',
        D: 'Salah, dalam SI kuat arus listrik ($I$, ampere) justru ditetapkan sebagai besaran pokok, sedangkan muatan ($Q$, coulomb) diturunkan darinya.',
        E: 'Salah, konversi satuan dari menit ke sekon tidak mengubah status waktu sebagai besaran pokok.',
      },
      formulaHighlights: [
        '$Q = I \\cdot t \\Rightarrow \\text{Coulomb (C)} = \\text{A} \\cdot \\text{s}$ (Besaran Turunan)',
        '7 Besaran Pokok SI: $m, l, t, I, T, n, I_v$',
      ],
      mrJoReminder:
        'Ingat pesan MR JO: Dalam sistem SI, kuat arus listrik (ampere) adalah besaran pokok, bukan muatan listrik (coulomb)! Jangan sampai tertukar.',
    },
    narratorQuestionScript:
      'Halo siswa hebat SMAN 23 Batam, mari simak soal nomor 1. Tim praktikum Fisika menguji kawat tembaga dan memperoleh data panjang 120 sentimeter, massa 450 gram, kuat arus 2,5 ampere, serta waktu alir 2 menit. Mereka juga menghitung muatan listrik Q sama dengan I dikali t. Berdasarkan hasil konversi ke Sistem Internasional, analisis manakah yang paling tepat mengenai besaran pokok pada percobaan tersebut? Silakan cermati opsi A sampai E.',
    narratorExplanationScript:
      'Pembahasan soal nomor 1. Jawaban yang benar adalah C. Pertama kita konversikan keempat besaran pengukuran langsung ke satuan SI: panjang 120 sentimeter menjadi 1,2 meter, massa 450 gram menjadi 0,45 kilogram, kuat arus tetap 2,5 ampere, dan waktu 2 menit menjadi 120 sekon. Keempatnya termasuk dalam tujuh besaran pokok SI. Sedangkan muatan listrik Q sebesar 2,5 dikali 120 sama dengan 300 coulomb adalah besaran turunan karena diturunkan dari kuat arus dikali waktu.',
  },
  {
    id: 2,
    indicatorNumber: 1,
    indicatorTitle: 'Besaran Pokok',
    topic: 'Besaran dan Satuan',
    type: 'teoritis',
    stimulusText:
      'Pada proyek pengamatan cuaca maritim di Jembatan Barelang, siswa mencatat suhu udara pantai, intensitas cahaya matahari menggunakan luxmeter, kecepatan angin dengan anemometer, jumlah mol uap air di udara, serta kuat arus panel surya stasiun cuaca. Guru meminta kelompok memilah kelompok data yang seluruh anggotanya merupakan besaran pokok SI beserta satuan standarnya.',
    visual: {
      kind: 'diagram',
      title: 'Peta Karakteristik Besaran Pokok dalam Pengamatan Stasiun Cuaca Barelang',
      variant: 'si-base-map',
      diagramNotes: [
        'Suhu termodinamika diukur dalam skala mutlak Kelvin ($\text{K}$)',
        'Intensitas cahaya sumber titik dinyatakan dalam kandela ($\text{cd}$)',
        'Jumlah partikel zat dinyatakan dalam mol ($\text{mol}$)',
        'Kelajuan angin ($\\text{m/s}$) dan tekanan udara ($\\text{Pa}$) merupakan kombinasi besaran',
      ],
      caption: 'Karakteristik tujuh besaran dasar yang menjadi fondasi seluruh besaran fisika.',
    },
    question:
      'Manakah kelompok besaran dan satuan SI berikut yang seluruhnya merupakan besaran pokok berdasarkan karakteristik definisi Sistem Internasional?',
    options: {
      A: 'Suhu (kelvin), intensitas cahaya (kandela), kuat arus listrik (ampere), dan jumlah zat (mol).',
      B: 'Suhu (celcius), panjang (meter), massa (kilogram), dan kecepatan angin (meter/sekon).',
      C: 'Massa (gram), waktu (sekon), tekanan udara (pascal), dan intensitas cahaya (lumen).',
      D: 'Panjang (meter), volume (meter kubik), kuat arus listrik (ampere), dan jumlah zat (mol).',
      E: 'Suhu (kelvin), energi surya (joule), massa (kilogram), dan waktu (sekon).',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Satuan SI untuk suhu adalah kelvin (K), bukan celcius; satuan SI untuk intensitas cahaya adalah kandela (cd), bukan lumen (fluks cahaya).',
    explanation: {
      basicConcept:
        'Suatu besaran tergolong besaran pokok SI apabila berdiri independen sebagai tujuh besaran dasar dan ditulis menggunakan satuan dasar SI resminya (meter, kilogram, sekon, ampere, kelvin, kandela, mol).',
      knownInfo: [
        'Variabel pengamatan: suhu, intensitas cahaya, kecepatan angin, jumlah mol zat, kuat arus.',
      ],
      askedInfo: 'Kelompok yang seluruhnya merupakan pasangan besaran pokok dan satuan SI yang benar.',
      mainFormula: '\\text{7 Besaran Pokok SI} = \\{\\text{m}, \\text{kg}, \\text{s}, \\text{A}, \\text{K}, \\text{cd}, \\text{mol}\\}',
      systematicSteps: [
        'Periksa setiap opsi apakah seluruh besaran termasuk tujuh besaran pokok.',
        'Periksa apakah seluruh satuannya adalah satuan dasar SI (bukan satuan non-SI seperti celcius atau gram, dan bukan satuan turunan seperti lumen, m/s, pascal, m^3, atau joule).',
      ],
      substitution: '$$\\text{Suhu} \\rightarrow \\text{K},\\quad \\text{Intensitas Cahaya} \\rightarrow \\text{cd},\\quad \\text{Kuat Arus} \\rightarrow \\text{A},\\quad \\text{Jumlah Zat} \\rightarrow \\text{mol}$$',
      calculation: 'Keempat besaran pada opsi A memenuhi kedua syarat: besaran pokok dan satuan SI.',
      finalResult: 'Opsi A tepat: Suhu (kelvin), intensitas cahaya (kandela), kuat arus listrik (ampere), dan jumlah zat (mol).',
      optionAnalysis: {
        A: 'Benar, keempatnya adalah besaran pokok dengan satuan SI yang tepat.',
        B: 'Salah, celcius bukan satuan SI suhu (seharusnya kelvin) dan kecepatan angin adalah besaran turunan.',
        C: 'Salah, gram bukan satuan SI massa (seharusnya kg), tekanan adalah turunan, dan lumen adalah satuan fluks cahaya.',
        D: 'Salah, volume ($\\text{m}^3$) merupakan besaran turunan dari panjang pangkat tiga.',
        E: 'Salah, energi surya (joule) merupakan besaran turunan.',
      },
      formulaHighlights: [
        'Suhu SI = Kelvin ($\text{K}$), bukan Celcius ($^\\circ\\text{C}$)',
        'Intensitas cahaya SI = Kandela ($\text{cd}$)',
      ],
      mrJoReminder:
        'Hati-hati dengan pengecoh klasik: Celcius sering muncul dalam kehidupan sehari-hari di Batam, tetapi dalam Fisika SI satuan suhu resmi adalah Kelvin!',
    },
    narratorQuestionScript:
      'Soal nomor 2. Pada pengamatan cuaca maritim di Jembatan Barelang, siswa mencatat suhu udara, intensitas cahaya, kecepatan angin, jumlah mol uap air, dan kuat arus panel surya. Manakah kelompok besaran dan satuan SI berikut yang seluruhnya merupakan besaran pokok berdasarkan karakteristik Sistem Internasional?',
    narratorExplanationScript:
      'Jawaban benar untuk soal nomor 2 adalah A. Suhu dengan satuan kelvin, intensitas cahaya dengan satuan kandela, kuat arus listrik dengan satuan ampere, serta jumlah zat dengan satuan mol seluruhnya merupakan besaran pokok dengan satuan SI resmi. Celcius, lumen, kecepatan, volume, tekanan, dan energi tidak memenuhi kriteria tersebut.',
  },

  // INDIKATOR 2 — Identifikasi Besaran dan Satuan
  {
    id: 3,
    indicatorNumber: 2,
    indicatorTitle: 'Identifikasi Besaran dan Satuan',
    topic: 'Besaran dan Satuan',
    type: 'matematis',
    stimulusText:
      'Seorang teknisi bengkel komponen kapal di Batu Ampar, Batam, mencatat spesifikasi pompa air pendingin mesin ke dalam tabel inspeksi teknis. Untuk perhitungan daya dan efisiensi pompa, seluruh data wajib konsisten dalam satuan SI. Namun, beberapa baris dalam tabel tersebut masih mencampur satuan non-SI atau memadukan besaran yang tidak sesuai dengan satuannya.',
    visual: {
      kind: 'table',
      title: 'Tabel 2. Catatan Inspeksi Teknis Pompa Pendingin',
      headers: ['No', 'Nama Besaran', 'Nilai Numerik', 'Satuan Tertulis'],
      rows: [
        ['1', 'Massa jenis air laut', '$1{,}03$', '$\\text{g/cm}^3$'],
        ['2', 'Debit aliran fluida', '$4{,}5 \\times 10^{-3}$', '$\\text{m}^3\\text{/s}$'],
        ['3', 'Tekanan pipa keluar', '$2{,}4 \\times 10^{5}$', '$\\text{N/m}^2$'],
        ['4', 'Daya listrik motor', '$1{,}8$', '$\\text{kJ}$'],
      ],
      caption: 'Catatan inspeksi teknisi sebelum verifikasi konsistensi SI.',
    },
    question:
      'Jika massa jenis air laut pada baris 1 dikonversi ke satuan SI serta baris yang tidak konsisten diperbaiki, pernyataan manakah yang paling tepat?',
    options: {
      A: 'Baris 1 dalam SI adalah $103\\ \\text{kg/m}^3$, sedangkan baris 2 harus diubah menjadi liter/menit agar menjadi SI.',
      B: 'Baris 1 dan baris 3 keduanya bukan satuan SI; baris 4 konsisten karena daya diukur dalam kilojoule.',
      C: 'Baris 2 ($\\text{m}^3\\text{/s}$) salah satuan karena debit seharusnya bersatuan $\\text{m}^2\\text{/s}$.',
      D: 'Baris 1 dalam SI setara dengan $1030\\ \\text{kg/m}^3$, baris 2 dan 3 sudah bersatuan SI, sedangkan baris 4 tidak konsisten karena $\\text{kJ}$ adalah satuan energi, bukan daya.',
      E: 'Seluruh baris sudah konsisten dalam satuan SI kecuali baris 3 yang seharusnya ditulis dalam $\\text{kg}\\cdot\\text{m/s}^2$.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Konversi massa jenis: $1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3$. Satuan daya adalah watt ($\\text{J/s}$), sedangkan joule ($\\text{J}$) atau kilojoule ($\\text{kJ}$) adalah satuan usaha/energi.',
    explanation: {
      basicConcept:
        'Konsistensi besaran dan satuan menuntut bahwa simbol satuan harus sesuai dengan jenis besaran fisikanya serta mematuhi konversi SI yang tepat.',
      knownInfo: [
        'Baris 1: $\\rho = 1{,}03\\ \\text{g/cm}^3$',
        'Baris 2: $Q = 4{,}5 \\times 10^{-3}\\ \\text{m}^3\\text{/s}$',
        'Baris 3: $P = 2{,}4 \\times 10^5\\ \\text{N/m}^2$',
        'Baris 4: Daya tertulis $1{,}8\\ \\text{kJ}$',
      ],
      askedInfo: 'Konversi massa jenis ke SI serta identifikasi ketidakkonsistenan besaran-satuan pada tabel.',
      mainFormula: '1\\ \\frac{\\text{g}}{\\text{cm}^3} = \\frac{10^{-3}\\ \\text{kg}}{(10^{-2}\\ \\text{m})^3} = 10^3\\ \\frac{\\text{kg}}{\\text{m}^3}',
      systematicSteps: [
        'Konversikan $1{,}03\\ \\text{g/cm}^3$ ke $\\text{kg/m}^3$ dengan mengalikan $1000$.',
        'Periksa satuan debit volume: volume ($\\text{m}^3$) dibagi waktu ($\\text{s}$) menghasilkan $\\text{m}^3\\text{/s}$ (SI).',
        'Periksa satuan tekanan: gaya ($\\text{N}$) dibagi luas ($\\text{m}^2$) menghasilkan $\\text{N/m}^2 = \\text{Pa}$ (SI).',
        'Periksa baris 4: daya seharusnya bersatuan watt ($\\text{W} = \\text{J/s}$), bukan kilojoule ($\text{kJ}$).',
      ],
      substitution: '$$\\rho = 1{,}03 \\times 1000\\ \\text{kg/m}^3$$',
      calculation: '$$\\rho = 1030\\ \\text{kg/m}^3$$',
      finalResult:
        'Massa jenis air laut $= 1030\\ \\text{kg/m}^3$, baris 2 dan 3 sudah bersatuan SI, dan baris 4 salah karena $\\text{kJ}$ adalah satuan energi.',
      optionAnalysis: {
        A: 'Salah, $1{,}03 \\times 1000 = 1030$, bukan $103$, dan liter/menit bukan satuan SI.',
        B: 'Salah, $\\text{N/m}^2$ adalah satuan SI tekanan dan kilojoule bukan satuan daya.',
        C: 'Salah, debit adalah volume per satuan waktu ($\\text{m}^3\\text{/s}$).',
        D: 'Benar, konversi $1030\\ \\text{kg/m}^3$ tepat dan kesalahan satuan pada baris daya teridentifikasi jelas.',
        E: 'Salah, $\\text{kg}\\cdot\\text{m/s}^2$ adalah satuan gaya (newton), bukan tekanan.',
      },
      formulaHighlights: [
        '$1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3$',
        '$\\text{Daya (Watt)} = \\frac{\\text{Energi (Joule)}}{\\text{Waktu (Sekon)}}$',
      ],
      mrJoReminder:
        'Jangan terkecoh antara energi (joule) dan daya (watt). Daya selalu menyatakan laju energi per detik!',
    },
    narratorQuestionScript:
      'Soal nomor 3. Seorang teknisi di Batu Ampar mencatat data pompa pendingin: massa jenis air laut 1,03 gram per sentimeter kubik, debit 4,5 kali 10 pangkat minus 3 meter kubik per sekon, tekanan 2,4 kali 10 pangkat 5 newton per meter persegi, dan daya motor 1,8 kilojoule. Jika dikonversi dan dicek konsistensi satuannya, pernyataan manakah yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Satu gram per sentimeter kubik setara dengan 1000 kilogram per meter kubik, sehingga 1,03 gram per sentimeter kubik sama dengan 1030 kilogram per meter kubik. Baris 2 dan 3 sudah tepat dalam satuan SI, sedangkan baris 4 salah karena kilojoule adalah satuan energi, bukan satuan daya yang seharusnya watt atau kilowatt.',
  },
  {
    id: 4,
    indicatorNumber: 2,
    indicatorTitle: 'Identifikasi Besaran dan Satuan',
    topic: 'Besaran dan Satuan',
    type: 'teoritis',
    stimulusText:
      'Pada laporan praktikum mekanika dan kelistrikan di SMA Negeri 23 Batam, seorang siswa menyusun ringkasan pasangan besaran turunan beserta alat ukur dan satuan SI-nya sebelum dikumpulkan kepada guru pembimbing.',
    visual: {
      kind: 'table',
      title: 'Tabel 3. Ringkasan Pasangan Besaran dan Satuan SI Siswa',
      headers: ['Pasangan', 'Besaran Fisika', 'Satuan SI', 'Alat Ukur Terkait'],
      rows: [
        ['I', 'Gaya dorong', 'newton ($\\text{N}$)', 'Dinamometer'],
        ['II', 'Tegangan listrik', 'volt ($\\text{V}$)', 'Voltmeter'],
        ['III', 'Energi kinetik', 'watt ($\\text{W}$)', 'Kalorimeter'],
        ['IV', 'Frekuensi gelombang', 'hertz ($\\text{Hz}$)', 'Osiloskop'],
        ['V', 'Momentum linear', 'joule ($\\text{J}$)', 'Ticker timer'],
      ],
      caption: 'Evaluasilah ketepatan pasangan besaran dan satuan SI pada tabel.',
    },
    question:
      'Pasangan besaran dan satuan SI yang paling tepat ditunjukkan oleh nomor ...',
    options: {
      A: 'I, II, dan III saja',
      B: 'I, II, dan IV saja',
      C: 'II, III, dan V saja',
      D: 'I, IV, dan V saja',
      E: 'III, IV, dan V saja',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Gaya bersatuan newton ($\text{N}$), tegangan listrik bersatuan volt ($\text{V}$), frekuensi bersatuan hertz ($\text{Hz}$), energi bersatuan joule ($\text{J}$), dan momentum bersatuan $\\text{kg}\\cdot\\text{m/s}$.',
    explanation: {
      basicConcept:
        'Setiap besaran turunan memiliki satuan SI spesifik yang mencerminkan definisi fisisnya.',
      knownInfo: [
        'Tabel berisi 5 pasangan: Gaya-N, Tegangan-V, Energi-W, Frekuensi-Hz, Momentum-J.',
      ],
      askedInfo: 'Nomor pasangan yang benar antara besaran dan satuan SI.',
      mainFormula: 'F = m a\\ (\\text{N}),\\quad f = \\frac{1}{T}\\ (\\text{Hz}),\\quad p = m v\\ (\\text{kg}\\cdot\\text{m/s})',
      systematicSteps: [
        'Pasangan I: Gaya bersatuan newton (benar).',
        'Pasangan II: Tegangan listrik bersatuan volt (benar).',
        'Pasangan III: Energi kinetik seharusnya joule, bukan watt (salah).',
        'Pasangan IV: Frekuensi bersatuan hertz (benar).',
        'Pasangan V: Momentum linear bersatuan $\\text{kg}\\cdot\\text{m/s}$ atau $\\text{N}\\cdot\\text{s}$, bukan joule (salah).',
      ],
      substitution: 'Evaluasi langsung tiap baris tabel: I (benar), II (benar), III (salah), IV (benar), V (salah).',
      calculation: 'Pasangan yang tepat adalah I, II, dan IV.',
      finalResult: 'Pasangan I, II, dan IV saja yang benar (Opsi B).',
      optionAnalysis: {
        A: 'Salah karena menyertakan pasangan III (watt adalah satuan daya, bukan energi).',
        B: 'Benar, gaya (N), tegangan (V), dan frekuensi (Hz) tepat.',
        C: 'Salah karena III dan V keduanya memiliki satuan yang keliru.',
        D: 'Salah karena menyertakan V (joule bukan satuan momentum).',
        E: 'Salah karena III dan V keliru.',
      },
      formulaHighlights: [
        'Energi / Usaha $\\rightarrow$ Joule ($\text{J}$)',
        'Daya $\\rightarrow$ Watt ($\text{W}$)',
        'Momentum $\\rightarrow$ $\\text{kg}\\cdot\\text{m/s}$',
      ],
      mrJoReminder:
        'Sering tertukar! Energi satuannya joule, sedangkan momentum satuannya kilogram meter per sekon. Jangan samakan keduanya meski sama-sama melibatkan massa dan kecepatan.',
    },
    narratorQuestionScript:
      'Soal nomor 4. Perhatikan tabel ringkasan pasangan besaran, satuan SI, dan alat ukur berikut: pasangan 1 gaya dorong newton, pasangan 2 tegangan listrik volt, pasangan 3 energi kinetik watt, pasangan 4 frekuensi gelombang hertz, dan pasangan 5 momentum linear joule. Pasangan besaran dan satuan SI yang paling tepat ditunjukkan oleh nomor berapa saja?',
    narratorExplanationScript:
      'Jawaban yang benar adalah B, yaitu pasangan 1, 2, dan 4 saja. Gaya satuannya newton, tegangan listrik satuannya volt, dan frekuensi satuannya hertz. Pasangan 3 keliru karena energi kinetik bersatuan joule bukan watt, sedangkan pasangan 5 keliru karena momentum linear bersatuan kilogram meter per sekon bukan joule.',
  },

  // INDIKATOR 3 — Konsep Besaran dalam Fisika
  {
    id: 5,
    indicatorNumber: 3,
    indicatorTitle: 'Konsep Besaran dalam Fisika',
    topic: 'Besaran dan Satuan',
    type: 'matematis',
    stimulusText:
      'Dalam uji kualitas air kolam budidaya ikan kerapu di perairan Pulau Galang, siswa mencatat lima hasil pengamatan: (1) kejernihan air tampak "sangat bening", (2) suhu air $28{,}4^\\circ\\text{C}$, (3) kadar garam terukur $32\\ \\text{ppt}$, (4) aroma air laut terasa "segar alami", dan (5) kedalaman kolam $2{,}5\\ \\text{m}$. Selanjutnya siswa menggunakan data terukur tersebut untuk menghitung tekanan hidrostatis dasar kolam ($\rho_{\\text{air laut}} = 1025\\ \\text{kg/m}^3$, $g = 10\\ \\text{m/s}^2$).',
    visual: {
      kind: 'diagram',
      title: 'Klasifikasi Hasil Pengamatan Kolam Budidaya Pulau Galang',
      variant: 'lab-measurement',
      diagramNotes: [
        'Pengamatan 1: Kejernihan air = "sangat bening" (kualitatif)',
        'Pengamatan 2: Suhu air = $28{,}4^\\circ\\text{C}$ ($301{,}55\\ \\text{K}$)',
        'Pengamatan 3: Salinitas = $32\\ \\text{ppt}$',
        'Pengamatan 4: Aroma air = "segar alami" (kualitatif)',
        'Pengamatan 5: Kedalaman $h = 2{,}5\\ \\text{m}$',
      ],
      formulas: ['P_h = \\rho \\cdot g \\cdot h'],
      caption: 'Pemilahan data kuantitatif (besaran fisika) dan data deskriptif non-besaran.',
    },
    question:
      'Dari hasil pengamatan tersebut, berapa jumlah pengamatan yang memenuhi syarat sebagai besaran fisika dan berapakah nilai tekanan hidrostatis dasar kolam yang dapat dihitung dari data terukur?',
    options: {
      A: '2 besaran fisika; tekanan hidrostatis $25{,}625\\ \\text{Pa}$',
      B: '3 besaran fisika; tekanan hidrostatis $2562{,}5\\ \\text{Pa}$',
      C: '4 besaran fisika; tekanan hidrostatis $25.625\\ \\text{Pa}$',
      D: '5 besaran fisika; tekanan hidrostatis $25.625\\ \\text{Pa}$',
      E: '3 besaran fisika; tekanan hidrostatis $25.625\\ \\text{Pa}$',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Syarat besaran fisika adalah dapat diukur, memiliki nilai numerik (angka), dan memiliki satuan. Pengamatan kualitatif seperti "sangat bening" atau "segar alami" bukan merupakan besaran fisika.',
    explanation: {
      basicConcept:
        'Besaran fisika harus memiliki nilai kuantitatif hasil pengukuran dan satuan yang jelas. Deskripsi subjektif pancaindra tanpa alat ukur terkalibrasi bukanlah besaran fisika.',
      knownInfo: [
        '5 pengamatan: (1) deskriptif, (2) suhu $28{,}4^\\circ\\text{C}$, (3) kadar garam $32\\ \\text{ppt}$, (4) deskriptif, (5) kedalaman $h = 2{,}5\\ \\text{m}$',
        '$\\rho = 1025\\ \\text{kg/m}^3$, $g = 10\\ \\text{m/s}^2$',
      ],
      askedInfo: 'Jumlah pengamatan yang tergolong besaran fisika dan nilai tekanan hidrostatis $P_h$.',
      mainFormula: 'P_h = \\rho \\cdot g \\cdot h',
      systematicSteps: [
        'Identifikasi pengamatan yang memiliki nilai dan satuan terukur: nomor (2), (3), dan (5) = 3 besaran fisika.',
        'Pengamatan (1) dan (4) hanya berupa penilaian kualitatif indra.',
        'Hitung tekanan hidrostatis menggunakan kedalaman terukur $h = 2{,}5\\ \\text{m}$.',
      ],
      substitution: '$$P_h = 1025\\ \\text{kg/m}^3 \\times 10\\ \\text{m/s}^2 \\times 2{,}5\\ \\text{m}$$',
      calculation: '$$P_h = 10250 \\times 2{,}5 = 25.625\\ \\text{Pa}$$',
      finalResult: 'Terdapat 3 besaran fisika dan tekanan hidrostatis dasar kolam adalah $25.625\\ \\text{Pa}$.',
      optionAnalysis: {
        A: 'Salah, jumlah besaran fisika ada 3 (salinitas $32\\ \\text{ppt}$ juga terukur) dan salah letak koma desimal pada tekanan.',
        B: 'Salah, perhitungan tekanan keliru satu faktor sepuluh ($2562{,}5$).',
        C: 'Salah, pengamatan (1) atau (4) tidak memiliki angka dan satuan sehingga tidak bisa dihitung.',
        D: 'Salah, tidak semua pengamatan merupakan besaran fisika.',
        E: 'Benar, ada 3 besaran fisika terukur dan $P_h = 25.625\\ \\text{Pa}$.',
      },
      formulaHighlights: [
        'Syarat Besaran Fisika: Dapat diukur + Memiliki Nilai + Memiliki Satuan',
        '$P_h = \\rho g h$',
      ],
      mrJoReminder:
        'Ciri utama besaran fisika ada tiga: bisa diukur, punya angka, dan punya satuan! Kata sifat seperti "bening" atau "segar" bukan besaran fisika.',
    },
    narratorQuestionScript:
      'Soal nomor 5. Siswa mengamati kolam budidaya ikan di Pulau Galang dengan lima catatan: kejernihan tampak sangat bening, suhu 28,4 derajat celcius, kadar garam 32 ppt, aroma segar alami, dan kedalaman 2,5 meter. Jika massa jenis air laut 1025 kilogram per meter kubik dan percepatan gravitasi 10 meter per sekon kuadrat, berapa jumlah pengamatan yang termasuk besaran fisika dan berapakah tekanan hidrostatis di dasar kolam?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Pengamatan yang memenuhi syarat besaran fisika karena memiliki nilai terukur dan satuan ada 3, yaitu suhu, kadar garam, dan kedalaman. Sedangkan sangat bening dan segar alami hanyalah pengamatan kualitatif. Tekanan hidrostatis dihitung dengan rumus rho kali g kali h, yaitu 1025 kali 10 kali 2,5 sama dengan 25.625 pascal.',
  },
  {
    id: 6,
    indicatorNumber: 3,
    indicatorTitle: 'Konsep Besaran dalam Fisika',
    topic: 'Besaran dan Satuan',
    type: 'teoritis',
    stimulusText:
      'Ketika hujan deras mengguyur wilayah Sagulung, Batam, dua siswa berdiskusi sambil mengamati pengendara sepeda motor di jalan. Siswa pertama berkata bahwa warna jaket pengendara yang mencolok, rasa dingin angin sore, dan tingkat kenyamanan jok motor termasuk besaran fisika. Siswa kedua membantah pernyataan tersebut berdasarkan hakikat pengukuran ilmiah.',
    visual: {
      kind: 'diagram',
      title: 'Analisis Fenomena Harian: Besaran Fisika vs Sifat Kualitatif',
      variant: 'lab-measurement',
      diagramNotes: [
        'Atribut A: Warna jaket tampak mencolok (persepsi mata)',
        'Atribut B: Panjang gelombang cahaya pantul jaket $= 580\\ \\text{nm}$',
        'Atribut C: Kelajuan sepeda motor $= 45\\ \\text{km/jam}$',
        'Atribut D: Rasa dingin angin sore (persepsi kulit)',
      ],
      caption: 'Perbandingan deskripsi subjektif terhadap parameter fisika terukur.',
    },
    question:
      'Evaluasi ilmiah yang paling tepat untuk menjelaskan konsep besaran fisika dari fenomena tersebut adalah ...',
    options: {
      A: 'Rasa dingin adalah besaran fisika karena dapat dirasakan oleh saraf kulit setiap manusia secara seragam.',
      B: 'Warna mencolok dan kenyamanan bukan besaran fisika karena bersifat subjektif tanpa standar ukur; besaran fisika yang relevan adalah panjang gelombang cahaya ($\\text{nm}$), suhu udara ($\\text{K}$), dan kelajuan motor ($\\text{m/s}$).',
      C: 'Semua yang dapat diamati pancaindra otomatis menjadi besaran fisika meskipun tidak dapat dinyatakan dengan angka.',
      D: 'Kenyamanan jok motor termasuk besaran turunan karena bergantung pada kecepatan motor dan waktu tempuh.',
      E: 'Panjang gelombang cahaya bukan besaran fisika karena terlalu kecil untuk dilihat langsung oleh mata manusia.',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Besaran fisika bersifat objektif dan terukur menggunakan instrumen berstandar satuan, bukan persepsi subjektif indra manusia.',
    explanation: {
      basicConcept:
        'Dalam fisika, fenomena alam diterjemahkan menjadi besaran objektif yang dapat diukur dan dibandingkan secara universal terhadap satuan standar.',
      knownInfo: [
        'Siswa 1 mengklaim warna mencolok, rasa dingin, dan kenyamanan sebagai besaran fisika.',
        'Tersedia data terukur pembanding: panjang gelombang $580\\ \\text{nm}$, kelajuan $45\\ \\text{km/jam}$, suhu udara.',
      ],
      askedInfo: 'Penjelasan konseptual paling akurat mengenai kriteria besaran fisika.',
      mainFormula: '\\text{Besaran Fisika} \\iff \\text{Objektif} + \\text{Terukur} + \\text{Memiliki Satuan Baku}',
      systematicSteps: [
        'Nilai klaim siswa 1: "mencolok", "rasa dingin", "nyaman" bergantung pada subjektivitas pengamat.',
        'Hubungkan fenomena tersebut dengan besaran fisika padanannya yang objektif dan terukur: suhu udara untuk kondisi termal, panjang gelombang untuk spektrum warna, dan kelajuan untuk gerak.',
      ],
      substitution: 'Kualitatif ("rasa dingin") $\\neq$ Besaran Fisika; Kuantitatif ($T\\ \\text{dalam K}$) $=$ Besaran Fisika.',
      calculation: 'Analisis konseptual mengonfirmasi pernyataan B.',
      finalResult:
        'Warna mencolok dan kenyamanan bukan besaran fisika; besaran fisikanya adalah panjang gelombang, suhu, dan kelajuan (Opsi B).',
      optionAnalysis: {
        A: 'Salah, persepsi kulit setiap orang berbeda-beda (tidak baku), yang terukur adalah suhu.',
        B: 'Benar, membedakan persepsi subjektif dengan besaran objektif bersatuan baku.',
        C: 'Salah, pengamatan yang tidak dapat dikuantifikasi dengan angka dan satuan bukan besaran fisika.',
        D: 'Salah, kenyamanan tidak memiliki definisi matematis atau satuan standar fisika.',
        E: 'Salah, keterbatasan mata tidak menggugurkan status panjang gelombang sebagai besaran panjang.',
      },
      formulaHighlights: [
        'Rasa panas/dingin (Subjektif) $\\neq$ Suhu (Besaran Fisika, $\\text{K}$)',
        'Warna indah (Subjektif) $\\neq$ Panjang Gelombang (Besaran Fisika, $\\text{m}$)',
      ],
      mrJoReminder:
        'Dalam sains, alat ukur menjaga objektivitas! Perasaan dingin di Batam bisa terasa berbeda bagi pendatang dari daerah dingin, tetapi termometer selalu membaca angka yang objektif.',
    },
    narratorQuestionScript:
      'Soal nomor 6. Saat hujan di Sagulung, seorang siswa berpendapat bahwa warna jaket yang mencolok, rasa dingin angin sore, dan kenyamanan jok motor adalah besaran fisika. Siswa kedua membantahnya. Evaluasi ilmiah manakah yang paling tepat menjelaskan konsep besaran fisika pada fenomena tersebut?',
    narratorExplanationScript:
      'Jawaban yang benar adalah B. Warna mencolok, rasa dingin, dan kenyamanan merupakan persepsi subjektif tanpa alat ukur maupun satuan baku, sehingga bukan besaran fisika. Parameter objektif yang benar-benar termasuk besaran fisika adalah panjang gelombang cahaya, suhu udara, dan kelajuan motor.',
  },

  // INDIKATOR 4 — Besaran yang Setara
  {
    id: 7,
    indicatorNumber: 4,
    indicatorTitle: 'Besaran yang Setara',
    topic: 'Besaran dan Satuan',
    type: 'matematis',
    stimulusText:
      'Dalam analisis mesin angkat kontainer di Pelabuhan Batu Ampar, seorang insinyur memeriksa empat besaran yang muncul pada lembar spesifikasi teknis: (1) Usaha mekanik $W = F \\cdot s$, (2) Momen gaya $\\tau = r \\cdot F$, (3) Daya motor $P = W / t$, dan (4) Perubahan energi kinetik $\\Delta E_k = \\frac{1}{2} m (v_2^2 - v_1^2)$. Data uji menunjukkan gaya $F = 2000\\ \\text{N}$, perpindahan $s = 5\\ \\text{m}$, lengan gaya $r = 2\\ \\text{m}$, dan waktu $t = 4\\ \\text{s}$.',
    visual: {
      kind: 'table',
      title: 'Tabel 4. Spesifikasi Gaya, Energi, dan Daya Crane Kontainer',
      headers: ['Besaran', 'Persamaan', 'Satuan Uraian SI'],
      rows: [
        ['Usaha ($W$)', '$F \\cdot s$', '$\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$'],
        ['Momen gaya ($\\tau$)', '$r \\cdot F$', '$\\text{N}\\cdot\\text{m}$'],
        ['Daya ($P$)', '$W / t$', '$\\text{kg}\\cdot\\text{m}^2\\text{/s}^3$'],
        ['Perubahan Energi Kinetik ($\\Delta E_k$)', '$\\frac{1}{2}m(v_2^2 - v_1^2)$', '$\\text{kg}\\cdot(\\text{m/s})^2$'],
      ],
      caption: 'Bandingkan satuan dasar SI keempat besaran mekanika tersebut.',
    },
    question:
      'Berdasarkan analisis kesetaraan satuan dasar SI dan nilai numeriknya, manakah kesimpulan yang paling tepat?',
    options: {
      A: 'Hanya usaha dan daya yang setara karena keduanya sama-sama bernilai $10.000$ dalam satuan SI.',
      B: 'Momen gaya ($\\tau = 4000\\ \\text{N}\\cdot\\text{m}$) dan daya ($P = 2500\\ \\text{W}$) setara karena keduanya melibatkan gaya dan waktu.',
      C: 'Keempat besaran tidak ada yang setara karena simbol rumusnya berbeda satu sama lain.',
      D: 'Usaha ($W$), momen gaya ($\\tau$), dan perubahan energi kinetik ($\\Delta E_k$) memiliki kesetaraan satuan dasar SI yaitu $\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$, sedangkan daya ($P = 2500\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}^3$) tidak setara dengan ketiganya.',
      E: 'Usaha ($W = 10.000\\ \\text{J}$) setara dengan daya ($P = 2500\\ \\text{J/s}$) karena satuan daya mengandung joule.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Dua atau lebih besaran dikatakan setara secara dimensional apabila memiliki satuan dasar SI yang identik. $1\\ \\text{N}\\cdot\\text{m} = 1\\ \\text{J} = 1\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}^2$.',
    explanation: {
      basicConcept:
        'Kesetaraan besaran ditentukan oleh kesamaan kombinasi satuan pokok SI-nya, bukan oleh kesamaan angka atau simbol hurufnya.',
      knownInfo: [
        '$F = 2000\\ \\text{N}$, $s = 5\\ \\text{m}$, $r = 2\\ \\text{m}$, $t = 4\\ \\text{s}$',
      ],
      askedInfo: 'Kelompok besaran yang setara berdasarkan satuan dasar SI serta nilai daya $P$.',
      mainFormula: '1\\ \\text{N} = 1\\ \\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2},\\quad W = F\\cdot s,\\quad \\tau = r\\cdot F,\\quad P = \\frac{W}{t}',
      systematicSteps: [
        'Uraikan satuan $W$: $\\text{N}\\cdot\\text{m} = (\\text{kg}\\cdot\\text{m/s}^2)\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^2\\text{/s}^2$.',
        'Uraikan satuan $\\tau$: $\\text{m}\\cdot\\text{N} = \\text{kg}\\cdot\\text{m}^2\\text{/s}^2$.',
        'Uraikan satuan $\\Delta E_k$: $\\text{kg}\\cdot(\\text{m/s})^2 = \\text{kg}\\cdot\\text{m}^2\\text{/s}^2$.',
        'Hitung nilai dan satuan daya $P = (2000 \\times 5) / 4 = 2500\\ \\text{W} = 2500\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}^3$.',
      ],
      substitution:
        '$$W = 2000 \\times 5 = 10.000\\ \\text{J},\\quad P = \\frac{10.000}{4}$$',
      calculation:
        '$$P = 2500\\ \\text{W} = 2500\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}^3$$',
      finalResult:
        '$W$, $\\tau$, dan $\\Delta E_k$ setara pada satuan $\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$, sedangkan daya $P = 2500\\ \\text{kg}\\cdot\\text{m}^2\\text{/s}^3$ berbeda.',
      optionAnalysis: {
        A: 'Salah, usaha ($\\text{J}$) dan daya ($\\text{J/s}$) berbeda pangkat sekonnya.',
        B: 'Salah, satuan momen gaya dan daya tidak identik.',
        C: 'Salah, perbedaan bentuk rumus tidak menghalangi kesamaan satuan dasar SI.',
        D: 'Benar, uraian satuan dasar SI dan perhitungan daya tepat.',
        E: 'Salah, adanya faktor pembagi waktu ($\\text{s}^{-1}$) membuat satuan daya tidak setara dengan energi.',
      },
      formulaHighlights: [
        'Usaha $=$ Energi $=$ Momen Gaya $\\rightarrow \\text{kg}\\cdot\\text{m}^2\\text{/s}^2$',
        'Daya $\\rightarrow \\text{kg}\\cdot\\text{m}^2\\text{/s}^3$',
      ],
      mrJoReminder:
        'Momen gaya (torsi) dan usaha punya satuan dasar SI yang sama, tetapi konsep fisisnya berbeda: usaha berkaitan dengan energi skalar, sedangkan torsi adalah efek putar gaya!',
    },
    narratorQuestionScript:
      'Soal nomor 7. Pada lembar spesifikasi crane di Pelabuhan Batu Ampar tercatat empat besaran: usaha W sama dengan F kali s, momen gaya tau sama dengan r kali F, daya motor P sama dengan W dibagi t, dan perubahan energi kinetik delta Ek. Diketahui gaya 2000 newton, perpindahan 5 meter, lengan 2 meter, dan waktu 4 sekon. Manakah kesimpulan kesetaraan satuan dasar SI yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Usaha, momen gaya, dan perubahan energi kinetik ketiganya terurai menjadi satuan dasar SI kilogram meter persegi per sekon kuadrat. Sementara daya P bernilai 10.000 dibagi 4 sama dengan 2500 watt atau kilogram meter persegi per sekon pangkat tiga, sehingga daya tidak setara dengan ketiga besaran lainnya.',
  },
  {
    id: 8,
    indicatorNumber: 4,
    indicatorTitle: 'Besaran yang Setara',
    topic: 'Besaran dan Satuan',
    type: 'teoritis',
    stimulusText:
      'Dalam diskusi kelompok mengenai fisika fluida dan mekanika benda padat, seorang siswa menemukan bahwa nilai tekanan hidrostatis dapat dibandingkan dengan energi potensial tiap satuan volume fluida ($E_p / V$), dan impuls memiliki kaitan langsung dengan perubahan momentum benda yang bertumbukan.',
    visual: {
      kind: 'diagram',
      title: 'Pasangan Konsep Besaran Setara dalam Mekanika',
      variant: 'dimension-flow',
      formulas: [
        '\\text{Impuls } (I) = F \\cdot \\Delta t',
        '\\text{Tekanan } (P) = \\frac{F}{A}',
      ],
      diagramNotes: [
        'Kelompok 1: Tekanan dan Energi per Volume',
        'Kelompok 2: Impuls dan Momentum',
        'Kelompok 3: Gaya dan Berat',
        'Kelompok 4: Percepatan dan Kecepatan Sudut',
      ],
      caption: 'Hubungan konsep dan kesetaraan fisis antarbesaran mekanika.',
    },
    question:
      'Manakah pasangan besaran berikut yang KEDUANYA setara berdasarkan konsep fisika dan analisis dimensinya?',
    options: {
      A: 'Impuls dengan momentum, serta tekanan dengan modulus elastisitas (tegangan mekanis).',
      B: 'Gaya dengan energi kinetik, serta impuls dengan daya listrik.',
      C: 'Massa jenis dengan berat jenis, serta kecepatan dengan percepatan.',
      D: 'Frekuensi dengan periode, serta usaha dengan daya.',
      E: 'Momentum dengan energi potensial, serta tekanan dengan gaya dorong.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Impuls ($F\\cdot \\Delta t$) sama dengan perubahan momentum ($\\Delta p$), sehingga keduanya berdimensi $[M][L][T]^{-1}$. Tekanan ($F/A$) dan modulus elastisitas (tegangan $\\sigma = F/A$ per regangan tak berdimensi) sama-sama berdimensi $[M][L]^{-1}[T]^{-2}$.',
    explanation: {
      basicConcept:
        'Dua besaran fisika dinyatakan setara apabila satuan dasar SI dan dimensinya identik, yang sering mencerminkan hubungan hukum fisika langsung seperti Teorema Impuls-Momentum.',
      knownInfo: [
        'Konsep tekanan ($F/A$), energi per volume, impuls ($F\\Delta t$), dan momentum ($mv$).',
      ],
      askedInfo: 'Dua pasang besaran yang keduanya setara secara konsep dan dimensi.',
      mainFormula: 'I = \\Delta p \\Rightarrow [M][L][T]^{-1},\\quad P = \\frac{F}{A} \\sim E_{\\text{elastis}} \\Rightarrow [M][L]^{-1}[T]^{-2}',
      systematicSteps: [
        'Cek impuls ($\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$) dan momentum ($\\text{kg}\\cdot\\text{m/s}$): identik.',
        'Cek tekanan ($\\text{N/m}^2 = \\text{Pa}$) dan modulus elastisitas ($\\text{N/m}^2 = \\text{Pa}$, karena regangan tidak bersatuan): identik.',
        'Eliminasi opsi lain yang memiliki pangkat massa, panjang, atau waktu berbeda.',
      ],
      substitution: '$$\\text{Modulus Young } Y = \\frac{F/A}{\\Delta L / L_0} \\implies \\text{satuan } Y = \\frac{\\text{N/m}^2}{1} = \\text{Pa}$$',
      calculation: 'Impuls $\\equiv$ Momentum; Tekanan $\\equiv$ Modulus Elastisitas.',
      finalResult: 'Pasangan yang keduanya setara adalah impuls dengan momentum serta tekanan dengan modulus elastisitas (Opsi A).',
      optionAnalysis: {
        A: 'Benar, kedua pasangan memiliki satuan dan dimensi yang persis sama.',
        B: 'Salah, gaya ($\\text{N}$) berbeda dengan energi ($\\text{N}\\cdot\\text{m}$), dan impuls berbeda dengan daya.',
        C: 'Salah, massa jenis ($\\text{kg/m}^3$) berbeda dengan berat jenis ($\\text{N/m}^3$).',
        D: 'Salah, frekuensi ($\\text{s}^{-1}$) adalah kebalikan periode ($\\text{s}$), tidak setara.',
        E: 'Salah, momentum ($\\text{kg}\\cdot\\text{m/s}$) berbeda pangkat kecepatan dengan energi ($\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$).',
      },
      formulaHighlights: [
        'Impuls $\\equiv$ Momentum $\\rightarrow \\text{kg}\\cdot\\text{m/s}$',
        'Tekanan $\\equiv$ Tegangan $\\equiv$ Modulus Young $\\rightarrow \\text{Pa}$',
      ],
      mrJoReminder:
        'Ingat prinsip MR JO: Besaran yang merupakan kebalikan seperti frekuensi dan periode tidak setara! Setara artinya punya dimensi yang sama persis.',
    },
    narratorQuestionScript:
      'Soal nomor 8. Dalam diskusi mekanika fluida dan benda padat, siswa membandingkan beberapa pasangan besaran. Manakah pasangan besaran berikut yang keduanya setara berdasarkan konsep fisika dan analisis dimensinya?',
    narratorExplanationScript:
      'Jawaban yang tepat adalah A. Impuls memiliki rumus gaya kali selang waktu yang secara fisis sama dengan perubahan momentum, sehingga dimensinya identik yaitu M L T pangkat minus satu. Demikian pula tekanan dan modulus elastisitas keduanya memiliki satuan pascal atau newton per meter persegi, karena regangan pada modulus elastisitas tidak bersatuan.',
  },

  // INDIKATOR 5 — Besaran Turunan
  {
    id: 9,
    indicatorNumber: 5,
    indicatorTitle: 'Besaran Turunan',
    topic: 'Besaran dan Satuan',
    type: 'matematis',
    stimulusText:
      'Di kawasan industri Muka Kuning, Batam, sebuah lempeng aluminium berbentuk balok diuji di bengkel metrologi. Lempeng tersebut memiliki panjang $p = 20\\ \\text{cm}$, lebar $l = 10\\ \\text{cm}$, tebal $t = 2\\ \\text{cm}$, dan bermassa $m = 1{,}08\\ \\text{kg}$. Teknisi menghitung volume dan massa jenis lempeng tersebut untuk memverifikasi kemurnian bahan aluminium.',
    visual: {
      kind: 'table',
      title: 'Tabel 5. Data Uji Lempeng Aluminium Muka Kuning',
      headers: ['Parameter Terukur', 'Nilai Pengukuran', 'Satuan'],
      rows: [
        ['Panjang ($p$)', '$20$', '$\\text{cm}$'],
        ['Lebar ($l$)', '$10$', '$\\text{cm}$'],
        ['Tebal ($t$)', '$2$', '$\\text{cm}$'],
        ['Massa ($m$)', '$1{,}08$', '$\\text{kg}$'],
      ],
      caption: 'Data geometris dan massa lempeng aluminium.',
    },
    question:
      'Berdasarkan hubungan matematis antarbesaran pokok tersebut, volume dan massa jenis lempeng aluminium dalam satuan SI berturut-turut adalah ...',
    options: {
      A: '$4{,}0 \\times 10^{-3}\\ \\text{m}^3$ dan $270\\ \\text{kg/m}^3$',
      B: '$4{,}0 \\times 10^{-2}\\ \\text{m}^3$ dan $27\\ \\text{kg/m}^3$',
      C: '$400\\ \\text{m}^3$ dan $2{,}7\\ \\text{kg/m}^3$',
      D: '$4{,}0 \\times 10^{-4}\\ \\text{m}^3$ dan $270\\ \\text{kg/m}^3$',
      E: '$4{,}0 \\times 10^{-4}\\ \\text{m}^3$ dan $2700\\ \\text{kg/m}^3$',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Volume balok adalah besaran turunan $V = p \\times l \\times t$ dalam $\\text{m}^3$, dan massa jenis adalah besaran turunan $\\rho = m / V$ dalam $\\text{kg/m}^3$.',
    explanation: {
      basicConcept:
        'Besaran turunan dibentuk dari operasi matematis besaran-besaran pokok. Sebelum menghitung dalam SI, setiap besaran panjang dalam sentimeter wajib dikonversi menjadi meter ($1\\ \\text{cm} = 10^{-2}\\ \\text{m}$).',
      knownInfo: [
        '$p = 20\\ \\text{cm} = 0{,}20\\ \\text{m}$',
        '$l = 10\\ \\text{cm} = 0{,}10\\ \\text{m}$',
        '$t = 2\\ \\text{cm} = 0{,}02\\ \\text{m}$',
        '$m = 1{,}08\\ \\text{kg}$',
      ],
      askedInfo: 'Nilai volume ($V$) dan massa jenis ($\\rho$) dalam satuan SI.',
      mainFormula: 'V = p \\cdot l \\cdot t,\\qquad \\rho = \\frac{m}{V}',
      systematicSteps: [
        'Konversikan $p$, $l$, dan $t$ ke meter.',
        'Hitung volume $V$ dalam $\\text{m}^3$.',
        'Bagi massa $m$ ($1{,}08\\ \\text{kg}$) dengan volume $V$ untuk memperoleh massa jenis $\\rho$.',
      ],
      substitution:
        '$$V = 0{,}20\\ \\text{m} \\times 0{,}10\\ \\text{m} \\times 0{,}02\\ \\text{m},\\qquad \\rho = \\frac{1{,}08\\ \\text{kg}}{V}$$',
      calculation:
        '$$V = 4{,}0 \\times 10^{-4}\\ \\text{m}^3$$ $$\\rho = \\frac{1{,}08}{4{,}0 \\times 10^{-4}} = 0{,}27 \\times 10^4 = 2700\\ \\text{kg/m}^3$$',
      finalResult:
        'Volume $= 4{,}0 \\times 10^{-4}\\ \\text{m}^3$ dan massa jenis $= 2700\\ \\text{kg/m}^3$ (sesuai karakteristik aluminium murni).',
      optionAnalysis: {
        A: 'Salah, $0{,}2 \\times 0{,}1 \\times 0{,}02 = 0{,}0004 = 4 \\times 10^{-4}$, bukan $4 \\times 10^{-3}$.',
        B: 'Salah, kesalahan pangkat sepuluh pada konversi $\\text{cm}^3$ ke $\\text{m}^3$.',
        C: 'Salah, lupa mengonversi $\\text{cm}$ ke $\\text{m}$ sebelum mengalikan.',
        D: 'Salah, pembagian $1{,}08 / (4 \\times 10^{-4})$ adalah $2700$, bukan $270$.',
        E: 'Benar, kedua besaran turunan terhitung tepat dalam satuan SI.',
      },
      formulaHighlights: [
        '$1\\ \\text{cm}^3 = 10^{-6}\\ \\text{m}^3$',
        '$\\rho_{\\text{aluminium}} \\approx 2700\\ \\text{kg/m}^3$',
      ],
      mrJoReminder:
        'Saat mengonversi volume dari sentimeter kubik ke meter kubik, ingat pangkat tiganya! $400\\ \\text{cm}^3$ berarti $400 \\times 10^{-6}\\ \\text{m}^3 = 4 \\times 10^{-4}\\ \\text{m}^3$.',
    },
    narratorQuestionScript:
      'Soal nomor 9. Di bengkel metrologi Muka Kuning Batam, sebuah lempeng aluminium diukur memiliki panjang 20 sentimeter, lebar 10 sentimeter, tebal 2 sentimeter, dan massa 1,08 kilogram. Berapakah volume dan massa jenis lempeng tersebut dalam satuan SI?',
    narratorExplanationScript:
      'Jawaban yang benar adalah E. Pertama kita ubah ukuran ke meter: panjang 0,2 meter, lebar 0,1 meter, dan tebal 0,02 meter. Dikalikan menghasilkan volume 4,0 kali 10 pangkat minus 4 meter kubik. Kemudian massa jenis sama dengan massa dibagi volume, yaitu 1,08 dibagi 4,0 kali 10 pangkat minus 4 sama dengan 2700 kilogram per meter kubik.',
  },
  {
    id: 10,
    indicatorNumber: 5,
    indicatorTitle: 'Besaran Turunan',
    topic: 'Besaran dan Satuan',
    type: 'teoritis',
    stimulusText:
      'Sekelompok siswa SMA Negeri 23 Batam merancang eksperimen gerak benda di atas bidang miring menggunakan papan luncur, stopwatch, mistar, dan neraca digital. Mereka hendak menurunkan beberapa besaran fisika baru dari hasil bacaan alat ukur dasar tersebut.',
    visual: {
      kind: 'diagram',
      title: 'Alur Pembentukan Besaran Turunan pada Percobaan Bidang Miring',
      variant: 'si-base-map',
      diagramNotes: [
        'Alat 1: Mistar mengukur jarak tempuh ($s$) dan ketinggian ($h$)',
        'Alat 2: Stopwatch mengukur waktu tempuh ($t$)',
        'Alat 3: Neraca mengukur massa balok ($m$)',
        'Besaran hasil olahan: kelajuan ($v$), percepatan ($a$), energi potensial ($E_p$), gaya berat ($w$)',
      ],
      caption: 'Hubungan antara besaran yang diukur langsung dan besaran hasil turunan matematis.',
    },
    question:
      'Manakah alasan ilmiah yang paling tepat menjelaskan mengapa kelajuan, percepatan, gaya, dan energi potensial dikelompokkan sebagai besaran turunan?',
    options: {
      A: 'Karena keempat besaran tersebut hanya dapat diukur pada benda yang sedang bergerak menuruni bidang miring.',
      B: 'Karena keempat besaran tersebut selalu memiliki nilai lebih besar daripada besaran pokok penyusunnya.',
      C: 'Karena satuan dan definisi fisis keempatnya diturunkan melalui operasi perkalian atau pembagian dari besaran-besaran pokok seperti panjang, massa, dan waktu.',
      D: 'Karena keempat besaran tersebut tidak memiliki alat ukur langsung sehingga tidak dapat memiliki satuan SI.',
      E: 'Karena seluruh besaran yang bergantung pada percepatan gravitasi Bumi otomatis tidak dapat dimasukkan ke dalam Sistem Internasional.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Besaran turunan adalah besaran yang diturunkan dari satu atau lebih besaran pokok melalui hubungan matematis (perkalian, pembagian, perpangkatan).',
    explanation: {
      basicConcept:
        'Dasar pengelompokan besaran turunan bukanlah ada-tidaknya alat ukur langsung (misalnya gaya bisa diukur dengan dinamometer, kelajuan dengan spidometer), melainkan karena definisi serta satuannya tersusun dari kombinasi besaran pokok.',
      knownInfo: [
        'Besaran yang diamati: kelajuan ($s/t$), percepatan ($v/t$), gaya ($m \\cdot a$), energi potensial ($m \\cdot g \\cdot h$).',
      ],
      askedInfo: 'Dasar pengelompokan ilmiah besaran turunan.',
      mainFormula: 'v = \\frac{s}{t},\\quad a = \\frac{\\Delta v}{t},\\quad F = m \\cdot a,\\quad E_p = m \\cdot g \\cdot h',
      systematicSteps: [
        'Tinjau penyusun masing-masing besaran: semuanya terbentuk dari kombinasi panjang ($L$), waktu ($T$), dan/atau massa ($M$).',
        'Evaluasi alasan pada setiap opsi untuk menghindari miskonsepsi bahwa besaran turunan tidak bisa diukur langsung.',
      ],
      substitution: '$$[v] = [L][T]^{-1},\\quad [a] = [L][T]^{-2},\\quad [F] = [M][L][T]^{-2},\\quad [E_p] = [M][L]^2[T]^{-2}$$',
      calculation: 'Keempat besaran tersusun dari operasi perkalian dan pembagian besaran pokok.',
      finalResult:
        'Keempatnya termasuk besaran turunan karena definisi dan satuannya diturunkan dari operasi besaran-besaran pokok (Opsi C).',
      optionAnalysis: {
        A: 'Salah, besaran turunan berlaku umum pada semua kondisi fisis, tidak terbatas pada bidang miring.',
        B: 'Salah, nilai numerik bergantung pada kondisi pengukuran, bukan dasar pengelompokan besaran.',
        C: 'Benar, sesuai definisi resmi besaran turunan dalam fisika.',
        D: 'Salah, beberapa besaran turunan memiliki alat ukur langsung (seperti dinamometer untuk gaya), namun tetap berstatus besaran turunan karena satuannya diturunkan dari besaran pokok.',
        E: 'Salah, besaran turunan tetap merupakan bagian sah dari Sistem Internasional.',
      },
      formulaHighlights: [
        'Pengelompokan besaran turunan ditentukan oleh definisi & penyusunan satuannya dari besaran pokok.',
      ],
      mrJoReminder:
        'Awas miskonsepsi! Gaya punya alat ukur langsung yaitu dinamometer, tapi gaya tetap besaran turunan karena satuannya tersusun dari kilogram, meter, dan sekon.',
    },
    narratorQuestionScript:
      'Soal nomor 10. Pada eksperimen bidang miring menggunakan mistar, stopwatch, dan neraca, siswa menghitung kelajuan, percepatan, gaya, dan energi potensial. Manakah alasan ilmiah yang paling tepat menjelaskan mengapa keempatnya dikelompokkan sebagai besaran turunan?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Kelajuan, percepatan, gaya, dan energi potensial dikelompokkan sebagai besaran turunan karena definisi fisis dan satuannya tersusun dari operasi perkalian atau pembagian besaran-besaran pokok yaitu panjang, massa, dan waktu. Perlu diingat bahwa ada tidaknya alat ukur langsung bukan penentu apakah suatu besaran termasuk pokok atau turunan.',
  },
];
