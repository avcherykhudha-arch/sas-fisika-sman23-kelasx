import { PhysicsQuestion } from '../types/physics';

export const QUESTIONS_PART_4: PhysicsQuestion[] = [
  // INDIKATOR 20 — Penerapan Energi Alternatif
  {
    id: 39,
    indicatorNumber: 20,
    indicatorTitle: 'Penerapan Energi Alternatif',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Untuk mendukung program sekolah hijau dan efisiensi energi di wilayah perairan Batam, dikembangkan sistem Pembangkit Listrik Tenaga Surya (PLTS) terapung di waduk setempat serta panel atap sekolah. Sebuah instalasi panel surya di SMA Negeri 23 Batam menerima intensitas radiasi matahari rata-rata $800\\ \\text{W/m}^2$ selama $5\\ \\text{jam}$ penyinaran efektif setiap hari. Total luas panel yang terpasang adalah $25\\ \\text{m}^2$ dengan efisiensi konversi energi sebesar $20\\%$.',
    visual: {
      kind: 'image',
      title: 'Penerapan PLTS Terapung dan Panel Surya di Kawasan Waduk Tropis',
      src: '/src/assets/images/energy_solar_reservoir_1796292545970.jpg',
      alt: 'Panel surya fotovoltaik terapung di atas waduk berair tenang dikelilingi perbukitan hijau',
      caption: 'Instalasi panel surya fotovoltaik memanfaatkan radiasi matahari tropis sepanjang tahun.',
    },
    question:
      'Berapakah total energi listrik harian (dalam $\\text{kWh}$) yang dihasilkan sistem panel surya tersebut dan berapa penghematan biaya listrik per bulan ($30\\ \\text{hari}$) jika tarif listrik sebesar $\\text{Rp}1.500\\text{/kWh}$?',
    options: {
      A: '$16\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}720.000\\text{/bulan}$',
      B: '$20\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}900.000\\text{/bulan}$',
      C: '$100\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}4.500.000\\text{/bulan}$',
      D: '$4\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}180.000\\text{/bulan}$',
      E: '$25\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}1.125.000\\text{/bulan}$',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Daya listrik keluaran panel surya memenuhi $P_{\\text{listrik}} = \\eta \\cdot I \\cdot A$, dan energi listrik harian adalah $E = P_{\\text{listrik}} \\cdot t$ dalam satuan $\\text{kWh}$.',
    explanation: {
      basicConcept:
        'Panel fotovoltaik hanya mengubah sebagian energi radiasi matahari menjadi energi listrik sesuai faktor efisiensinya ($\\eta$).',
      knownInfo: [
        'Intensitas radiasi $I = 800\\ \\text{W/m}^2$',
        'Luas total panel $A = 25\\ \\text{m}^2$',
        'Efisiensi konversi $\\eta = 20\\% = 0{,}20$',
        'Lama penyinaran efektif $t = 5\\ \\text{jam/hari}$',
        'Tarif listrik $= \\text{Rp}1.500\\text{/kWh}$ selama $30\\ \\text{hari}$',
      ],
      askedInfo: 'Energi listrik harian ($\text{kWh/hari}$) dan penghematan biaya per bulan ($30\\ \\text{hari}$).',
      mainFormula: 'P = \\eta \\cdot I \\cdot A,\\qquad E_{\\text{hari}} = \\frac{P \\cdot t}{1000}\\ (\\text{kWh})',
      systematicSteps: [
        'Hitung daya keluaran listrik panel surya: $P = 0{,}20 \\times 800 \\times 25$.',
        'Konversikan daya ke kilowatt ($\text{kW}$) lalu kalikan dengan $5\\ \\text{jam}$ untuk memperoleh energi harian.',
        'Kalikan energi harian dengan $30\\ \\text{hari}$ dan tarif $\\text{Rp}1.500\\text{/kWh}$.',
      ],
      substitution:
        '$$P = 0{,}20 \\times 800\\ \\text{W/m}^2 \\times 25\\ \\text{m}^2, \\qquad E_{\\text{hari}} = P_{\\text{kW}} \\times 5\\ \\text{jam}$$',
      calculation:
        '$$P = 4000\\ \\text{W} = 4\\ \\text{kW}$$ $$E_{\\text{hari}} = 4\\ \\text{kW} \\times 5\\ \\text{jam} = 20\\ \\text{kWh/hari}$$ $$\\text{Biaya Hemat} = 20 \\times 30 \\times \\text{Rp}1.500 = \\text{Rp}900.000\\text{/bulan}$$',
      finalResult: 'Energi harian $20\\ \\text{kWh/hari}$ dan penghematan $\\text{Rp}900.000\\text{/bulan}$ (Opsi B).',
      optionAnalysis: {
        A: 'Salah, kekeliruan saat mengalikan efisiensi $0{,}2 \\times 800 \\times 25$.',
        B: 'Benar, perhitungan daya, konversi $\\text{kWh}$, dan penghematan bulanan akurat.',
        C: 'Salah, lupa mengalikan efisiensi panel $20\\%$ ($100\\ \\text{kWh}$ adalah energi radiasi masuk, bukan listrik keluar).',
        D: 'Salah, $4\\ \\text{kW}$ adalah daya sesaat, belum dikalikan lama penyinaran $5\\ \\text{jam}$.',
        E: 'Salah, angka tidak sesuai perhitungan fisika.',
      },
      formulaHighlights: [
        '$P_{\\text{out}} = \\eta \\cdot I \\cdot A$',
        '$1\\ \\text{kWh} = 1\\ \\text{kW} \\times 1\\ \\text{jam}$',
      ],
      mrJoReminder:
        'Jangan pernah lupa faktor efisiensi panel surya ($\eta = 20\\%$) dan jangan sampai tertukar antara satuan daya (kW) dengan energi (kWh)!',
    },
    narratorQuestionScript:
      'Soal nomor 39. Instalasi panel surya seluas 25 meter persegi menerima radiasi rata-rata 800 watt per meter persegi selama 5 jam efektif per hari dengan efisiensi 20 persen. Berapakah total energi listrik harian dalam kilowatt jam dan penghematan biaya listrik per 30 hari jika tarifnya 1500 rupiah per kilowatt jam?',
    narratorExplanationScript:
      'Jawaban benar adalah B. Daya keluaran listrik sama dengan efisiensi 0,20 dikali intensitas 800 dikali luas 25 meter persegi sama dengan 4000 watt atau 4 kilowatt. Selama 5 jam, energi hariannya 4 dikali 5 sama dengan 20 kilowatt jam per hari. Dalam 30 hari menghasilkan 600 kilowatt jam yang menghemat biaya sebesar 900.000 rupiah per bulan.',
  },
  {
    id: 40,
    indicatorNumber: 20,
    indicatorTitle: 'Penerapan Energi Alternatif',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Kota Batam memiliki sejumlah waduk air tawar penting seperti Waduk Duriangkang yang menjadi sumber air baku sekaligus mulai dikembangkan sebagai lokasi Pembangkit Listrik Tenaga Surya (PLTS) terapung. Selain menghasilkan listrik bersih tanpa membebani lahan daratan kota yang padat, penempatan panel di atas permukaan air ternyata membantu menjaga suhu kerja sel surya tetap stabil.',
    visual: {
      kind: 'diagram',
      title: 'Sinergi Penerapan PLTS Terapung di Wilayah Kepulauan',
      variant: 'energy-mix-chart',
      diagramNotes: [
        'Pendinginan alami oleh air waduk menekan penurunan efisiensi sel surya akibat panas berlebih',
        'Naungan panel di permukaan waduk mengurangi laju penguapan air tawar saat musim kemarau',
        'Menghemat penggunaan lahan daratan untuk kawasan permukiman dan industri',
      ],
      caption: 'Analisis ilmiah penerapan energi alternatif berbasis konteks wilayah Batam.',
    },
    question:
      'Berdasarkan teks kontekstual tersebut, analisis ilmiah yang paling tepat mengenai keunggulan penerapan PLTS terapung dibandingkan PLTS darat di wilayah kepulauan padat penduduk seperti Batam adalah ...',
    options: {
      A: 'Air waduk mengubah secara langsung energi kimia air menjadi energi nuklir di dalam panel silikon.',
      B: 'PLTS terapung dapat bekerja penuh $24\\ \\text{jam}$ tanpa bantuan baterai karena pantulan bulan di atas air.',
      C: 'Panel surya yang mengapung di air tidak membutuhkan inverter maupun kabel penyalur karena listrik langsung mengalir melalui air waduk.',
      D: 'Selain menghemat lahan daratan yang terbatas, efek pendinginan evaporatif air waduk menjaga efisiensi kerja sel surya tetap optimal sekaligus mengurangi penguapan cadangan air waduk.',
      E: 'Pemasangan PLTS terapung bertujuan menghilangkan seluruh cadangan air waduk agar kawasan dapat diubah menjadi lahan pembangkit batu bara.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Efisiensi sel fotovoltaik silikon menurun ketika suhu operasinya terlalu tinggi. Efek pendinginan air waduk menjaga efisiensi konversi tetap tinggi dan sekaligus mereduksi evaporasi air waduk.',
    explanation: {
      basicConcept:
        'Penerapan energi alternatif harus mempertimbangkan karakteristik fisika teknologi konversinya sekaligus kecocokan geografis lokasi setempat.',
      knownInfo: [
        'Batam memiliki keterbatasan lahan darat tetapi memiliki waduk berpermukaan luas.',
        'Suhu kerja panel memengaruhi efisiensi sel surya.',
      ],
      askedInfo: 'Analisis ilmiah keunggulan penerapan PLTS terapung.',
      mainFormula: '\\text{PLTS Terapung} \\implies \\text{Efisiensi Termal Terjaga} + \\text{Hemat Lahan} + \\text{Tekan Evaporasi}',
      systematicSteps: [
        'Kaitkan suhu operasi panel dengan keberadaan massa air di bawahnya (pendinginan alami).',
        'Kaitkan naungan panel terhadap laju penguapan air waduk.',
        'Kaitkan keterbatasan lahan daratan pulau Batam.',
      ],
      substitution: 'Ketiga manfaat tersebut dirangkum secara utuh pada Opsi D.',
      calculation: 'Opsi A, B, C, E mengandung kesalahan konsep fisika dan fakta.',
      finalResult: 'Opsi D merupakan analisis penerapan energi alternatif yang paling tepat.',
      optionAnalysis: {
        A: 'Salah, panel surya bekerja berdasar efek fotovoltaik cahaya, bukan reaksi nuklir.',
        B: 'Salah, energi matahari tetap bersifat intermiten (siang hari) dan butuh penyimpanan baterai atau interkoneksi jaringan.',
        C: 'Salah, air tawar bukan media penyalur listrik aman dan sistem tetap butuh inverter DC ke AC.',
        D: 'Benar, akurat secara fisika termal, hidrologi, dan tata ruang kepulauan.',
        E: 'Salah, bertentangan total dengan prinsip konservasi air baku dan energi bersih.',
      },
      formulaHighlights: [
        'Suhu sel surya lebih dingin $\\Rightarrow$ efisiensi tegangan/daya tetap tinggi!',
      ],
      mrJoReminder:
        'Panel surya butuh CAHAYA matahari, bukan PANAS berlebih! Jika terlalu panas, efisiensinya justru turun—itulah alasan jenius kenapa PLTS terapung sangat efektif di waduk.',
    },
    narratorQuestionScript:
      'Soal nomor 40. Kota Batam mengembangkan Pembangkit Listrik Tenaga Surya terapung di waduk air tawar seperti Waduk Duriangkang. Berdasarkan teks kontekstual tersebut, analisis ilmiah manakah yang paling tepat menjelaskan keunggulan penerapan PLTS terapung?',
    narratorExplanationScript:
      'Jawaban benar adalah D. PLTS terapung menghemat lahan daratan pulau yang terbatas, sekaligus memanfaatkan efek pendinginan air waduk agar suhu sel surya tidak terlalu panas sehingga efisiensinya terjaga, serta mengurangi penguapan air waduk.',
  },

  // INDIKATOR 21 — Kelebihan dan Kekurangan Energi Angin
  {
    id: 41,
    indicatorNumber: 21,
    indicatorTitle: 'Kelebihan dan Kekurangan Energi Angin',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Tim pengkaji energi terbarukan mengukur potensi energi angin di tiga titik pesisir Kepulauan Riau untuk memasang turbin angin skala kecil berdiameter sapuan rotor konstan. Berdasarkan prinsip fisika fluida, daya mekanik angin yang menembus luas sapuan rotor sebanding dengan pangkat tiga kelajuan angin ($P = \\frac{1}{2}\\rho A v^3$), dan turbin hanya beroperasi optimal di atas kelajuan potong-masuk $v_{\\text{cut-in}} = 3\\ \\text{m/s}$.',
    visual: {
      kind: 'diagram',
      title: 'Grafik Kecepatan Angin Rata-Rata Harian di Tiga Titik Pesisir',
      variant: 'wind-chart',
      chartData: [
        { label: 'Titik A (Teluk Terlindung)', value: 2.0, unit: 'm/s' },
        { label: 'Titik B (Tanjung Terbuka)', value: 6.0, unit: 'm/s' },
        { label: 'Titik C (Pulau Luar)', value: 3.0, unit: 'm/s' },
      ],
      formulas: ['P_{\\text{angin}} = \\frac{1}{2} \\rho A v^3'],
      caption: 'Perbandingan kecepatan angin rata-rata pada tiga lokasi kandidat turbin pesisir.',
    },
    question:
      'Berdasarkan hubungan daya angin terhadap pangkat tiga kelajuan ($v^3$), berapakah perbandingan potensi daya angin di Titik B terhadap Titik C dan lokasi manakah yang layak dipilih untuk turbin?',
    options: {
      A: 'Daya di Titik B hanya $2$ kali daya di Titik C; Titik A paling layak karena tenang dan aman.',
      B: 'Daya di Titik B sebesar $8$ kali lipat daya di Titik C ($2^3 = 8$); Titik B paling layak dipilih karena melampaui $v_{\\text{cut-in}}$ dengan potensi daya tertinggi.',
      C: 'Daya di Titik B sebesar $4$ kali lipat daya di Titik C ($2^2 = 4$); Titik C paling layak karena tepat di batas minimum.',
      D: 'Daya di Titik B sebesar $9$ kali lipat daya di Titik C; semua titik menghasilkan daya listrik yang sama besar.',
      E: 'Daya di Titik A ($2{,}0\\ \\text{m/s}$) setara dengan $\\frac{2}{3}$ daya di Titik C, sehingga Titik A masih efisien memutar turbin.',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Daya angin $P = \\frac{1}{2}\\rho A v^3$ berbanding lurus dengan pangkat tiga kelajuan angin ($v^3$). Jika kelajuan menjadi $2$ kali lipat, dayanya meningkat $2^3 = 8$ kali lipat.',
    explanation: {
      basicConcept:
        'Karena $P \\propto v^3$, perbedaan kecil kelajuan angin berdampak eksponensial pada energi listrik yang dihasilkan, dan kelajuan di bawah $v_{\\text{cut-in}}$ tidak mampu memutar generator.',
      knownInfo: [
        '$v_A = 2{,}0\\ \\text{m/s}$ ($< v_{\\text{cut-in}}$)',
        '$v_B = 6{,}0\\ \\text{m/s}$',
        '$v_C = 3{,}0\\ \\text{m/s}$',
        '$\\rho$ dan $A$ sama pada semua titik',
      ],
      askedInfo: 'Rasio daya angin $P_B / P_C$ dan pemilihan lokasi paling layak.',
      mainFormula: '\\frac{P_B}{P_C} = \\left(\\frac{v_B}{v_C}\\right)^3',
      systematicSteps: [
        'Hitung rasio kecepatan: $v_B / v_C = 6{,}0 / 3{,}0 = 2$.',
        'Pangkatkan tiga rasio tersebut: $2^3 = 8$.',
        'Evaluasi Titik A ($2{,}0\\ \\text{m/s}$): tidak layak karena di bawah $v_{\\text{cut-in}} = 3\\ \\text{m/s}$.',
        'Pilih Titik B karena berdaya $8$ kali lebih besar daripada Titik C.',
      ],
      substitution: '$$\\frac{P_B}{P_C} = \\left(\\frac{6{,}0}{3{,}0}\\right)^3$$',
      calculation: '$$\\frac{P_B}{P_C} = 2^3 = 8$$',
      finalResult: 'Potensi daya Titik B adalah $8$ kali daya Titik C, sehingga Titik B paling layak (Opsi B).',
      optionAnalysis: {
        A: 'Salah, $P$ sebanding dengan $v^3$ bukan $v^1$, dan Titik A bahkan tidak mencapai kecepatan minimal putar turbin.',
        B: 'Benar, rasio $2^3 = 8$ dan evaluasi kelayakan lokasi tepat.',
        C: 'Salah, keliru memakai pangkat dua ($v^2$) alih-alih pangkat tiga ($v^3$).',
        D: 'Salah, perhitungan pangkat tidak tepat.',
        E: 'Salah, rasio daya $A$ terhadap $C$ adalah $(2/3)^3 = 8/27$, bukan $2/3$, dan berada di bawah $v_{\\text{cut-in}}$.',
      },
      formulaHighlights: [
        '$P_{\\text{angin}} = \\frac{1}{2} \\rho A v^3 \\implies v \\text{ naik } 2\\times,\\ P \\text{ naik } 8\\times$',
      ],
      mrJoReminder:
        'Rumus sakti energi angin: $P$ sebanding dengan $v$ pangkat TIGA! Jadi angin $6\\ \\text{m/s}$ jauh lebih bertenaga—delapan kali lipat—dibandingkan angin $3\\ \\text{m/s}$.',
    },
    narratorQuestionScript:
      'Soal nomor 41. Daya angin memenuhi persamaan setengah rho A v pangkat tiga, dengan kecepatan minimum turbin 3 meter per sekon. Pada grafik, Titik A memiliki kecepatan angin 2 meter per sekon, Titik B 6 meter per sekon, dan Titik C 3 meter per sekon. Berapakah perbandingan daya Titik B terhadap Titik C dan lokasi mana yang paling layak?',
    narratorExplanationScript:
      'Jawaban benar adalah B. Karena daya angin sebanding dengan kecepatan pangkat tiga, kecepatan Titik B sebesar 6 meter per sekon yang dua kali lipat Titik C sebesar 3 meter per sekon menghasilkan daya 2 pangkat 3 yaitu 8 kali lipat. Titik B paling layak dipilih, sementara Titik A di bawah 3 meter per sekon tidak dapat memutar turbin secara efektif.',
  },
  {
    id: 42,
    indicatorNumber: 21,
    indicatorTitle: 'Kelebihan dan Kekurangan Energi Angin',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Pemerintah daerah merencanakan pembangunan pembangkit listrik tenaga bayu (PLTB) di sebuah kawasan pesisir terbuka Kepulauan Riau. Dalam rapat analisis dampak lingkungan bersama warga dan ahli fisika, dibahas sisi positif maupun tantangan operasional menara turbin angin setinggi $80\\ \\text{meter}$ tersebut.',
    visual: {
      kind: 'image',
      title: 'Turbin Angin Pesisir Kepulauan Riau',
      src: '/src/assets/images/energy_wind_coastal_1796292545943.jpg',
      alt: 'Deretan turbin angin putih berputar di sepanjang garis pantai tropis kepulauan',
      caption: 'Pemanfaatan energi kinetik angin pesisir beserta tantangan teknis dan ekologisnya.',
    },
    question:
      'Evaluasi yang paling seimbang dan akurat mengenai kelebihan sekaligus kekurangan pembangkit listrik tenaga angin berdasarkan konteks tersebut adalah ...',
    options: {
      A: 'Kelebihannya adalah menghasilkan energi stabil selama $24\\ \\text{jam}$ tanpa terpengaruh cuaca, sedangkan kekurangannya adalah menghasilkan gas rumah kaca CO$_2$ dalam jumlah besar saat turbin berputar.',
      B: 'Kelebihannya adalah biaya pembangunan menara di laut lepas sangat murah, sedangkan kekurangannya adalah bahan bakar angin akan habis setelah 20 tahun pemakaian.',
      C: 'Energi angin tidak memiliki kekurangan apa pun baik secara teknis maupun ekologis sehingga dapat langsung menggantikan seluruh sistem jaringan listrik tanpa cadangan.',
      D: 'Kelebihannya meliputi sifatnya yang terbarukan serta bebas emisi karbon saat beroperasi, sedangkan kekurangannya meliputi sifat pasokan angin yang intermiten (fluktuatif), biaya investasi awal tinggi, kebisingan mekanis-aerodinamis, dan potensi risiko terhadap jalur terbang burung.',
      E: 'Kekurangannya hanya terletak pada ukuran bilah turbin yang terlalu kecil sehingga tidak mampu menggerakkan generator listrik.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Energi angin merupakan energi terbarukan dan bersih (nol emisi operasi), tetapi memiliki kelemahan utama berupa intermitensi angin, biaya modal tinggi, kebisingan aerodinamis, serta dampak ekologi lokal pada fauna terbang.',
    explanation: {
      basicConcept:
        'Setiap sumber energi alternatif tetap memiliki profil trade-off teknis, ekonomi, dan ekologi yang perlu diantisipasi dalam perencanaan rekayasa.',
      knownInfo: [
        'Proyek PLTB pesisir terbuka dengan turbin berkapasitas besar.',
      ],
      askedInfo: 'Evaluasi seimbang kelebihan dan kekurangan energi angin.',
      mainFormula: '\\text{PLTB}: \\text{Terbarukan & Nol Emisi} \\quad\\text{vs}\\quad \\text{Intermiten, Biaya Awal, Bising & Ekologi Burung}',
      systematicSteps: [
        'Verifikasi kelebihan utama: tidak habis dipakai, tidak membakar bahan bakar fosil saat operasi.',
        'Verifikasi kekurangan riil: angin berubah-ubah (butuh backup/baterai), investasi infrastruktur menara & jaringan tinggi, suara bilah, gangguan burung pesisir.',
      ],
      substitution: 'Seluruh poin berimbang pada Opsi D.',
      calculation: 'Opsi A, B, C, E mengandung klaim salah (misal menyebut PLTB menghasilkan CO$_2$ atau angin bisa habis).',
      finalResult: 'Evaluasi paling tepat terdapat pada Opsi D.',
      optionAnalysis: {
        A: 'Salah, angin sangat bergantung cuaca (tidak stabil konstan 24 jam) dan operasi turbin tidak mengemisikan CO$_2$.',
        B: 'Salah, investasi PLTB pesisir/lepas pantai mahal dan angin merupakan energi terbarukan yang tidak habis.',
        C: 'Salah, tidak ada pembangkit yang bebas kekurangan; sifat intermiten wajib dikelola.',
        D: 'Benar, merangkum kelebihan dan kekurangan energi angin secara objektif dan ilmiah.',
        E: 'Salah, bilah turbin modern justru sangat panjang untuk menangkap energi kinetik angin besar.',
      },
      formulaHighlights: [
        'Kelebihan: Terbarukan, bebas emisi operasi',
        'Kekurangan: Intermiten, modal awal besar, bising, risiko burung',
      ],
      mrJoReminder:
        'Tidak ada energi yang 100% sempurna tanpa tantangan! Dalam sains energi, kita selalu menimbang manfaat bersihnya terhadap tantangan intermitensi dan lingkungan.',
    },
    narratorQuestionScript:
      'Soal nomor 42. Pemerintah berencana membangun pembangkit listrik tenaga bayu di pesisir terbuka Kepulauan Riau. Evaluasi manakah yang paling seimbang dan akurat mengenai kelebihan sekaligus kekurangan energi angin?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Kelebihan energi angin adalah sifatnya yang terbarukan dan tidak menghasilkan emisi gas rumah kaca saat beroperasi. Namun kekurangannya meliputi sifat angin yang intermiten atau berubah-ubah, biaya investasi awal yang tinggi, kebisingan aerodinamis, serta potensi risiko terhadap burung yang melintas.',
  },

  // INDIKATOR 22 — Dampak Penggunaan Biomassa
  {
    id: 43,
    indicatorNumber: 22,
    indicatorTitle: 'Dampak Penggunaan Biomassa',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Sebuah fasilitas pengolahan limbah organik di kawasan agrobisnis Pulau Bintan mengolah cangkang kelapa sawit dan limbah organik pasar menjadi biogas (metana) melalui digester anaerob. Dari setiap $1\\ \\text{ton}$ ($1000\\ \\text{kg}$) limbah organik basah dihasilkan $60\\ \\text{m}^3$ biogas, di mana $1\\ \\text{m}^3$ biogas menghasilkan energi listrik efektif sebesar $2{,}0\\ \\text{kWh}$. Selain menghasilkan listrik, sistem ini menangkap gas metana ($\\text{CH}_4$) yang jika dibiarkan terlepas ke udara memiliki daya pemanasan global $28$ kali lebih kuat daripada $\\text{CO}_2$.',
    visual: {
      kind: 'image',
      title: 'Instalasi Digester Biogas dari Limbah Organik',
      src: '/src/assets/images/energy_biomass_plant_1796292547692.jpg',
      alt: 'Tangki digester biomassa dan biogas berbahan baja tahan karat di kawasan industri hijau',
      caption: 'Konversi limbah organik menjadi energi listrik dan pengurangan gas metana liar.',
    },
    question:
      'Jika fasilitas tersebut mengolah $5\\ \\text{ton}$ limbah organik per hari, berapakah energi listrik harian yang dihasilkan dan dampak lingkungan positif utama yang tercapai?',
    options: {
      A: '$600\\ \\text{kWh/hari}$ dan mencegah pelepasan gas metana liar dari pembusukan terbuka ke atmosfer.',
      B: '$300\\ \\text{kWh/hari}$ dan menghilangkan seluruh kandungan karbon di Bumi secara permanen.',
      C: '$120\\ \\text{kWh/hari}$ dan menaikkan konsentrasi metana atmosfer sebesar $28$ kali lipat.',
      D: '$1200\\ \\text{kWh/hari}$ tanpa menghasilkan residu pupuk organik padat maupun cair.',
      E: '$60\\ \\text{kWh/hari}$ karena seluruh energi limbah berubah menjadi air murni.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Energi listrik biomassa/biogas diperoleh dari $E = m_{\\text{limbah}} \\times \\text{rasio biogas} \\times \\text{konversi listrik}$, dan penangkapan metana mencegah emisi gas rumah kaca kuat ke atmosfer.',
    explanation: {
      basicConcept:
        'Pengolahan limbah organik dalam digester tertutup menghasilkan energi terbarukan sekaligus memitigasi emisi metana dari timbunan sampah terbuka.',
      knownInfo: [
        'Massa limbah harian $m = 5\\ \\text{ton/hari}$',
        'Produksi biogas $= 60\\ \\text{m}^3\\text{/ton}$',
        'Konversi listrik $= 2{,}0\\ \\text{kWh/m}^3$',
      ],
      askedInfo: 'Total energi listrik harian ($\text{kWh/hari}$) dan dampak positif lingkungan.',
      mainFormula: 'V_{\\text{biogas}} = m \\times 60\\ \\text{m}^3\\text{/ton},\\qquad E = V_{\\text{biogas}} \\times 2{,}0\\ \\text{kWh/m}^3',
      systematicSteps: [
        'Hitung volume biogas dari $5\\ \\text{ton}$ limbah: $5 \\times 60 = 300\\ \\text{m}^3$.',
        'Kalikan volume biogas dengan $2{,}0\\ \\text{kWh/m}^3$: $300 \\times 2{,}0 = 600\\ \\text{kWh/hari}$.',
        'Identifikasi dampak lingkungan: metana yang terperangkap dan dibakar terkontrol menjadi energi tidak terlepas bebas sebagai gas rumah kaca berdaya $28\\times \\text{CO}_2$.',
      ],
      substitution:
        '$$V_{\\text{biogas}} = 5 \\times 60\\ \\text{m}^3,\\qquad E = 300 \\times 2{,}0\\ \\text{kWh}$$',
      calculation:
        '$$V_{\\text{biogas}} = 300\\ \\text{m}^3/\\text{hari},\\qquad E = 600\\ \\text{kWh/hari}$$',
      finalResult: 'Menghasilkan $600\\ \\text{kWh/hari}$ sekaligus mencegah pelepasan metana liar (Opsi A).',
      optionAnalysis: {
        A: 'Benar, $5 \\times 60 \\times 2{,}0 = 600\\ \\text{kWh/hari}$ dan dampak mitigasi metana tepat.',
        B: 'Salah, $300$ adalah volume biogas ($\text{m}^3$), bukan $\\text{kWh}$, dan karbon tidak hilang dari Bumi.',
        C: 'Salah, perkalian keliru dan justru digester menurunkan emisi metana bebas.',
        D: 'Salah, digester anaerob menghasilkan produk sampingan berupa digestat/pupuk organik.',
        E: 'Salah, angka tidak sesuai perhitungan.',
      },
      formulaHighlights: [
        '$E_{\\text{listrik}} = 5\\ \\text{ton} \\times 60\\ \\frac{\\text{m}^3}{\\text{ton}} \\times 2{,}0\\ \\frac{\\text{kWh}}{\\text{m}^3} = 600\\ \\text{kWh}$',
      ],
      mrJoReminder:
        'Limbah organik yang dibiarkan membusuk terbuka menghasilkan gas metana yang sangat merusak iklim. Mengubahnya menjadi biogas memberi manfaat ganda: listrik bersih dan langit lebih terjaga!',
    },
    narratorQuestionScript:
      'Soal nomor 43. Sebuah fasilitas biogas mengolah 1 ton limbah organik menjadi 60 meter kubik biogas, dan tiap 1 meter kubik biogas menghasilkan 2,0 kilowatt jam listrik. Jika fasilitas mengolah 5 ton limbah per hari, berapakah energi listrik harian yang dihasilkan dan dampak lingkungan positif utamanya?',
    narratorExplanationScript:
      'Jawaban benar adalah A. Dari 5 ton limbah diperoleh 5 kali 60 sama dengan 300 meter kubik biogas per hari. Dikalikan 2,0 kilowatt jam per meter kubik menghasilkan 600 kilowatt jam per hari. Dampak positif utamanya adalah mencegah pelepasan gas metana liar dari pembusukan terbuka ke atmosfer.',
  },
  {
    id: 44,
    indicatorNumber: 22,
    indicatorTitle: 'Dampak Penggunaan Biomassa',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Penggunaan biomassa sebagai sumber energi alternatif (mulai dari pelet kayu, biodiesel nabati, hingga biogas limbah pertanian) terus meningkat. Namun, beberapa pakar lingkungan mengingatkan bahwa pemanfaatan biomassa secara tidak terkelola—seperti menebang hutan alam demi bahan bakar kayu atau membuka lahan secara masif untuk tanaman energi—dapat menimbulkan masalah lingkungan baru.',
    visual: {
      kind: 'diagram',
      title: 'Perbandingan Dampak Penggunaan Biomassa Berkelanjutan vs Tidak Terkelola',
      variant: 'biomass-chart',
      diagramNotes: [
        'Jalur Berkelanjutan: Menggunakan limbah pertanian/peternakan (sekam, serbuk kayu, kotoran ternak) $\\rightarrow$ emisi siklus karbon seimbang',
        'Jalur Bermasalah: Pembakaran kayu rumah tangga tidak efisien $\\rightarrow$ polusi partikulat (PM2.5) dan asap dalam ruangan',
        'Risiko Tata Guna Lahan: Konversi hutan menjadi perkebunan energi $\\rightarrow$ hilangnya keanekaragaman hayati dan serapan karbon',
      ],
      caption: 'Evaluasi dampak positif dan negatif pemanfaatan biomassa dalam kehidupan sehari-hari.',
    },
    question:
      'Evaluasi paling tepat mengenai dampak penggunaan biomassa dalam kehidupan sehari-hari adalah ...',
    options: {
      A: 'Biomassa selalu bebas asap, bebas abu, dan tidak pernah menghasilkan polusi udara dalam bentuk apa pun saat dibakar di tungku terbuka.',
      B: 'Penggunaan biomassa dari penebangan hutan primer tetap tergolong 100% ramah lingkungan karena pohon akan tumbuh kembali dalam satu minggu.',
      C: 'Biomassa dari limbah organik dapat mengurangi timbunan sampah dan ketergantungan fosil dengan siklus karbon relatif netral bila dikelola berkelanjutan, namun pembakaran langsung yang tidak sempurna dapat menimbulkan polusi asap/partikulat serta berisiko memicu alih fungsi hutan jika bahan bakunya tidak bersumber dari limbah.',
      D: 'Biomassa hanya dapat digunakan untuk menghasilkan bahan bakar pesawat terbang dan tidak bisa digunakan untuk memasak atau membangkitkan listrik.',
      E: 'Penggunaan biogas di pedesaan selalu meningkatkan risiko banjir bandang karena menghabiskan cadangan air tanah dalam jumlah besar.',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Biomassa bersifat terbarukan dan dapat menekan limbah jika bersumber dari residu organik, tetapi memiliki dampak negatif berupa emisi partikulat/CO jika dibakar tidak sempurna dan risiko deforestasi jika mengeksploitasi lahan hutan.',
    explanation: {
      basicConcept:
        'Penilaian kritis (C5) terhadap energi biomassa melihat dua sisi: manfaat ekonomi sirkular limbah vs risiko polusi asap domestik dan tekanan terhadap lahan hutan.',
      knownInfo: [
        'Terdapat beragam bentuk biomassa: limbah organik, pelet kayu, biodiesel.',
      ],
      askedInfo: 'Evaluasi dampak positif dan negatif biomassa secara komprehensif.',
      mainFormula: '\\text{Dampak Biomassa} = \\text{Manfaat (Reduksi Limbah)} + \\text{Risiko (Polusi Pembakaran & Alih Fungsi Lahan)}',
      systematicSteps: [
        'Identifikasi sisi positif: mengurangi volume limbah, sumber energi terbarukan, siklus karbon tertutup apabila ada penanaman ulang atau memakai limbah.',
        'Identifikasi sisi negatif: asap/jelaga pada tungku tradisional berdampak bagi paru-paru; eksploitasi kayu tanpa reboisasi atau konversi hutan merusak ekosistem.',
      ],
      substitution: 'Kedua aspek tersebut dirumuskan secara akurat pada Opsi C.',
      calculation: 'Opsi A, B, D, E menyangkal fakta fisika-lingkungan yang nyata.',
      finalResult: 'Opsi C merupakan evaluasi dampak biomassa yang paling tepat.',
      optionAnalysis: {
        A: 'Salah, pembakaran biomassa padat di tungku tradisional menghasilkan asap, CO, dan partikulat halus berbahaya.',
        B: 'Salah, pemulihan hutan alam memerlukan waktu puluhan tahun, bukan satu minggu.',
        C: 'Benar, menimbang dampak positif dan negatif biomassa secara kritis dan seimbang.',
        D: 'Salah, biomassa sangat luas dipakai untuk biogas memasak, pemanas, dan PLTBm listrik.',
        E: 'Salah, digester biogas justru memanfaatkan limbah yang sudah ada tanpa menguras air tanah secara masif.',
      },
      formulaHighlights: [
        'Syarat Biomassa Hijau: Bahan baku dari limbah/tanaman lestari + pembakaran bersih/biogas',
      ],
      mrJoReminder:
        'Biomassa itu baru benar-benar ramah lingkungan kalau berasal dari limbah atau kebun terkelola dan dibakar secara bersih—bukan dengan membabat hutan alam!',
    },
    narratorQuestionScript:
      'Soal nomor 44. Pemanfaatan biomassa mencakup penggunaan limbah organik menjadi biogas maupun pembakaran kayu dan tanaman energi. Evaluasi manakah yang paling tepat mengenai dampak positif dan negatif penggunaan biomassa dalam kehidupan sehari-hari?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Biomassa yang bersumber dari limbah organik bermanfaat mengurangi timbunan sampah dan ketergantungan bahan bakar fosil dengan siklus karbon yang relatif seimbang. Namun jika dibakar secara tidak sempurna dapat menimbulkan polusi asap dan partikulat, serta berisiko memicu alih fungsi hutan bila bahan bakunya tidak berasal dari limbah.',
  },

  // INDIKATOR 23 — Kekurangan Energi Panas Bumi di Indonesia
  {
    id: 45,
    indicatorNumber: 23,
    indicatorTitle: 'Kekurangan Energi Panas Bumi di Indonesia',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Indonesia terletak di jalur cincin api (*Ring of Fire*) dengan total potensi energi panas bumi (geotermal) nasional sekitar $24.000\\ \\text{MW}$. Namun hingga tahun 2025–2026, kapasitas terpasang PLTP baru mencapai sekitar $2.400\\ \\text{MW}$. Salah satu tantangan besarnya adalah lokasi sumber uap panas bumi umumnya berada di pegunungan vulkanik terpencil yang berjarak jauh dari pusat beban industri, serta biaya eksplorasi sumur bor awal yang tinggi disertai risiko kegagalan pengeboran.',
    visual: {
      kind: 'diagram',
      title: 'Perbandingan Potensi vs Kapasitas Terpasang Panas Bumi Indonesia',
      variant: 'geothermal-chart',
      chartData: [
        { label: 'Potensi Geotermal Nasional', value: 24000, unit: 'MW' },
        { label: 'Kapasitas Terpasang Saat Ini', value: 2400, unit: 'MW' },
        { label: 'Potensi Belum Dimanfaatkan', value: 21600, unit: 'MW' },
      ],
      formulas: ['\\%\\ \\text{Pemanfaatan} = \\frac{\\text{Kapasitas Terpasang}}{\\text{Potensi Total}} \\times 100\\%'],
      caption: 'Kesenjangan antara besarnya cadangan geotermal dengan pemanfaatan nyatanya di Indonesia.',
    },
    question:
      'Berdasarkan data kuantitatif tersebut, berapakah persentase potensi panas bumi Indonesia yang TELAH dimanfaatkan serta kapasitas yang belum termanfaatkan, dan faktor geografis-ekonomi utama apakah yang menjelaskan rendahnya angka pemanfaatan tersebut?',
    options: {
      A: '$24\\%$ telah dimanfaatkan ($18.000\\ \\text{MW}$ belum termanfaatkan); karena suhu uap di Indonesia terlalu rendah untuk memutar turbin.',
      B: '$15\\%$ telah dimanfaatkan ($20.400\\ \\text{MW}$ belum termanfaatkan); karena Indonesia tidak memiliki wilayah gunung berapi aktif.',
      C: '$10\\%$ telah dimanfaatkan ($21.600\\ \\text{MW}$ belum termanfaatkan); karena pembangkit panas bumi tidak dapat menghasilkan listrik pada malam hari.',
      D: '$50\\%$ telah dimanfaatkan ($12.000\\ \\text{MW}$ belum termanfaatkan); karena seluruh pembangkit panas bumi cepat habis dalam 2 tahun.',
      E: '$10\\%$ telah dimanfaatkan ($21.600\\ \\text{MW}$ belum termanfaatkan); karena tingginya biaya investasi dan risiko pengeboran awal, lokasi yang terpencil di pegunungan/hutan lindung, serta mahalnya infrastruktur transmisi ke pusat beban.',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Persentase pemanfaatan $= \\frac{2400}{24000} \\times 100\\% = 10\\%$, dengan sisa $21.600\\ \\text{MW}$. Tantangan utama geotermal Indonesia meliputi risiko investasi eksplorasi tinggi, lokasi terpencil di hutan konservasi/pegunungan, dan jarak transmisi.',
    explanation: {
      basicConcept:
        'Meskipun sangat stabil sebagai beban dasar (*baseload*), pengembangan panas bumi menghadapi hambatan modal awal dan akses geografis sehingga baru sebagian kecil potensinya yang beroperasi.',
      knownInfo: [
        'Potensi total $= 24.000\\ \\text{MW}$',
        'Kapasitas terpasang $= 2.400\\ \\text{MW}$',
      ],
      askedInfo: 'Persentase pemanfaatan, sisa kapasitas, dan penyebab utama rendahnya pemanfaatan.',
      mainFormula: '\\%\\ \\text{Terpasang} = \\frac{2.400}{24.000} \\times 100\\%,\\qquad \\text{Sisa} = 24.000 - 2.400',
      systematicSteps: [
        'Hitung persentase pemanfaatan: $(2400 / 24000) \\times 100\\% = 10\\%$.',
        'Hitung potensi belum dimanfaatkan: $24.000 - 2.400 = 21.600\\ \\text{MW}$.',
        'Hubungkan dengan konteks kendala pengeboran, lokasi pegunungan terpencil/konservasi, dan biaya transmisi.',
      ],
      substitution:
        '$$\\%\\ \\text{Terpasang} = \\frac{2400}{24000} \\times 100\\%,\\qquad \\text{Sisa} = 24000 - 2400$$',
      calculation:
        '$$\\%\\ \\text{Terpasang} = 10\\%,\\qquad \\text{Sisa} = 21.600\\ \\text{MW}$$',
      finalResult: '$10\\%$ dimanfaatkan dan $21.600\\ \\text{MW}$ belum dimanfaatkan akibat tantangan biaya eksplorasi, lokasi terpencil, dan transmisi (Opsi E).',
      optionAnalysis: {
        A: 'Salah, persentase keliru ($10\\%$, bukan $24\\%$) dan suhu geotermal Indonesia justru tinggi.',
        B: 'Salah, Indonesia memiliki banyak gunung api aktif di Sumatra, Jawa, Sulawesi, dan Nusa Tenggara.',
        C: 'Salah, panas bumi justru beroperasi terus 24 jam siang dan malam.',
        D: 'Salah, persentase dan pernyataan umur reservoir keliru.',
        E: 'Benar, perhitungan $10\\%$ serta $21.600\\ \\text{MW}$ tepat dan faktor hambatannya sesuai fakta Indonesia.',
      },
      formulaHighlights: [
        'Pemanfaatan Geotermal Indonesia $\\approx 10\\%$ ($2.400$ dari $24.000\\ \\text{MW}$)',
      ],
      mrJoReminder:
        'Berbeda dengan tenaga surya dan angin, PLTP panas bumi bisa menyala $24\\ \\text{jam}$ penuh! Kendala terbesarnya bukan cuaca, melainkan mahalnya pengeboran awal dan lokasi pegunungan yang sulit dijangkau.',
    },
    narratorQuestionScript:
      'Soal nomor 45. Potensi panas bumi Indonesia mencapai 24.000 megawatt, namun kapasitas terpasang baru sekitar 2.400 megawatt. Berapakah persentase potensi yang telah dimanfaatkan beserta sisa kapasitasnya, dan faktor apakah yang menjelaskan rendahnya angka pemanfaatan tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Persentase pemanfaatan adalah 2.400 dibagi 24.000 dikali 100 persen sama dengan 10 persen, dengan sisa potensi 21.600 megawatt yang belum dimanfaatkan. Faktor utamanya meliputi tingginya biaya dan risiko eksplorasi sumur bor awal, lokasi sumber di pegunungan atau kawasan hutan lindung terpencil, serta mahalnya infrastruktur jaringan transmisi ke pusat beban.',
  },
  {
    id: 46,
    indicatorNumber: 23,
    indicatorTitle: 'Kekurangan Energi Panas Bumi di Indonesia',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Pembangkit Listrik Tenaga Panas Bumi (PLTP) sering dipuji sebagai energi andal karena tidak bergantung pada cuaca. Namun dalam kajian pengembangan PLTP di daerah pegunungan vulkanik Indonesia, tim teknis dan lingkungan menemukan beberapa kelemahan yang wajib dimitigasi sejak tahap perencanaan.',
    visual: {
      kind: 'image',
      title: 'Pembangkit Listrik Tenaga Panas Bumi di Pegunungan Vulkanik Indonesia',
      src: '/src/assets/images/energy_geothermal_plant_1796292547177.jpg',
      alt: 'Pembangkit listrik tenaga panas bumi di pegunungan berkabut dengan pipa uap dan menara pendingin',
      caption: 'Operasi PLTP vulkanik beserta tantangan korosi pipa, emisi gas $\\text{H}_2\\text{S}$, dan kondisi lokasi.',
    },
    question:
      'Manakah pernyataan yang paling tepat mengevaluasi KEKURANGAN serta TANTANGAN pemanfaatan energi panas bumi di Indonesia?',
    options: {
      A: 'PLTP hanya dapat beroperasi pada siang hari saat matahari memanaskan permukaan gunung berapi.',
      B: 'Energi panas bumi dapat dipindahkan dengan mudah dalam bentuk bahan bakar cair ke pulau lain seperti halnya batu bara atau BBM.',
      C: 'Pembangunan PLTP tidak memerlukan pengeboran sumur dalam sehingga biayanya paling murah dibanding seluruh jenis pembangkit.',
      D: 'Panas bumi tidak dapat digunakan untuk membangkitkan listrik dan hanya berguna untuk kolam pemandian air hangat.',
      E: 'PLTP hanya bisa dibangun di lokasi bertemperatur reservoir khusus (tidak fleksibel lokasi), memerlukan modal pengeboran awal tinggi berisiko gagal, berpotensi melepaskan gas $\\text{H}_2\\text{S}$ berbau/korosif dari perut Bumi serta memicu penurunan tekanan reservoir bila injeksi balik air tidak dikelola baik.',
    },
    correctAnswer: 'E',
    theoryFoundation:
      'Kekurangan energi panas bumi meliputi keterbatasan lokasi spesifik (*site-specific*), biaya kapital & risiko eksplorasi tinggi, risiko pelepasan gas hidrogen sulfida ($\text{H}_2\\text{S}$) dan mineral korosif pada pipa, serta potensi penurunan tekanan reservoir atau mikroseismisitas.',
    explanation: {
      basicConcept:
        'Meskipun terbarukan, uap panas bumi dari kerak vulkanik tidak sepenuhnya murni $\\text{H}_2\\text{O}$; ia membawa gas terlarut seperti $\\text{H}_2\\text{S}$ yang korosif dan harus dikendalikan.',
      knownInfo: [
        'Karakteristik fisik lokasi PLTP di pegunungan vulkanik Indonesia.',
      ],
      askedInfo: 'Kekurangan dan tantangan teknis-lingkungan pemanfaatan energi panas bumi.',
      mainFormula: '\\text{Tantangan Geotermal} = \\{\\text{Site-Specific}, \\text{Biaya Bor}, \\text{Gas H}_2\\text{S/Korosi}, \\text{Tekanan Reservoir}\\}',
      systematicSteps: [
        'Evaluasi sifat keterikatan lokasi: PLTP harus berdiri tepat di atas sumber uap (tidak bisa diangkut seperti batu bara).',
        'Evaluasi aspek teknik-ekonomi: pengeboran hingga ribuan meter mahal dan belum tentu menemukan uap komersial.',
        'Evaluasi aspek kimia-lingkungan: gas $\\text{H}_2\\text{S}$ bersifat korosif dan berbau belerang; air kondensat harus diinjeksikan kembali menjaga tekanan reservoir.',
      ],
      substitution: 'Seluruh aspek kekurangan terangkum dalam Opsi E.',
      calculation: 'Opsi A–D keliru secara prinsip fisika panas bumi.',
      finalResult: 'Opsi E mengevaluasi kekurangan energi panas bumi di Indonesia secara paling akurat.',
      optionAnalysis: {
        A: 'Salah, panas berasal dari gradien panas magma dalam kerak Bumi, bukan sinar matahari.',
        B: 'Salah, panas bumi bersifat terikat lokasi (*site-specific*), tidak dapat dikapalkan.',
        C: 'Salah, biaya eksplorasi pengeboran sumur geotermal sangat mahal.',
        D: 'Salah, uap panas bumi bertekanan tinggi memutar turbin generator listrik skala ratusan megawatt.',
        E: 'Benar, mencakup keterikatan lokasi, risiko pengeboran, gas $\\text{H}_2\\text{S}$ korosif, dan manajemen reservoir.',
      },
      formulaHighlights: [
        'Sifat khusus geotermal: *Site-specific* (tidak bisa dipindahkan) + risiko gas $\\text{H}_2\\text{S}$',
      ],
      mrJoReminder:
        'Berbeda dengan batu bara atau LNG yang bisa dikirim ke Batam lewat kapal, panas bumi harus diubah jadi listrik langsung di lokasi pegunungannya!',
    },
    narratorQuestionScript:
      'Soal nomor 46. Dalam kajian pengembangan Pembangkit Listrik Tenaga Panas Bumi di Indonesia, terdapat sejumlah tantangan teknis dan lingkungan. Pernyataan manakah yang paling tepat mengevaluasi kekurangan pemanfaatan energi panas bumi di Indonesia?',
    narratorExplanationScript:
      'Jawaban benar adalah E. Kekurangan energi panas bumi meliputi keterbatasan lokasi yang terikat langsung pada titik reservoir, biaya serta risiko pengeboran awal yang tinggi, potensi pelepasan gas hidrogen sulfida yang korosif, serta perlunya injeksi balik air untuk menjaga tekanan reservoir.',
  },

  // INDIKATOR 24 — Deforestasi dan Akibatnya
  {
    id: 47,
    indicatorNumber: 24,
    indicatorTitle: 'Deforestasi dan Akibatnya',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Citra pemantauan tutupan hutan di sebuah daerah aliran sungai (DAS) memperlihatkan luas hutan lindung penyangga waduk turun dari $4.000\\ \\text{hektare}$ pada tahun 2016 menjadi $2.800\\ \\text{hektare}$ pada tahun 2026 akibat deforestasi. Berdasarkan pengukuran hidrologi, koefisien limpasan permukaan ($C$) naik dari $0{,}20$ saat berhutan lebat menjadi $0{,}55$ pada lahan gundul. Saat curah hujan lebat terjadi, volume air hujan total yang jatuh di wilayah $1.200\\ \\text{hektare}$ area terdampak tersebut adalah $600.000\\ \\text{m}^3$.',
    visual: {
      kind: 'diagram',
      title: 'Perubahan Tutupan Hutan dan Limpasan Air Permukaan (2016–2026)',
      variant: 'deforestation-chart',
      chartData: [
        { label: 'Tutupan Hutan Tahun 2016', value: 4000, unit: 'ha' },
        { label: 'Tutupan Hutan Tahun 2026', value: 2800, unit: 'ha' },
        { label: 'Luas Deforestasi 10 Tahun', value: 1200, unit: 'ha' },
      ],
      formulas: ['V_{\\text{limpasan}} = C \\times V_{\\text{hujan}}'],
      caption: 'Analisis kuantitatif laju deforestasi dan peningkatan volume banjir permukaan.',
    },
    question:
      'Berdasarkan data tersebut, berapakah persentase penyusutan luas hutan selama 10 tahun tersebut dan berapakah tambahan volume limpasan air permukaan ($\\Delta V_{\\text{limpasan}}$) akibat hilangnya tutupan hutan pada area $1.200\\ \\text{ha}$ tersebut?',
    options: {
      A: 'Penyusutan $25\\%$; tambahan limpasan $120.000\\ \\text{m}^3$',
      B: 'Penyusutan $30\\%$; tambahan limpasan $330.000\\ \\text{m}^3$',
      C: 'Penyusutan $30\\%$; tambahan limpasan sebesar $210.000\\ \\text{m}^3$ yang meningkatkan risiko banjir bandang dan erosi.',
      D: 'Penyusutan $40\\%$; tambahan limpasan $210.000\\ \\text{m}^3$',
      E: 'Penyusutan $70\\%$; tambahan limpasan $180.000\\ \\text{m}^3$',
    },
    correctAnswer: 'C',
    theoryFoundation:
      'Persentase deforestasi $= \\frac{A_{\\text{awal}} - A_{\\text{akhir}}}{A_{\\text{awal}}} \\times 100\\%$. Kenaikan koefisien limpasan $\\Delta C$ meningkatkan volume air yang langsung mengalir di permukaan tanpa meresap ke tanah.',
    explanation: {
      basicConcept:
        'Akar pepohonan dan serasah hutan memperlambat aliran air hujan agar meresap menjadi air tanah. Deforestasi menaikkan koefisien limpasan ($C$), memicu banjir saat hujan dan kekeringan saat kemarau.',
      knownInfo: [
        'Luas awal $2016 = 4.000\\ \\text{ha}$, Luas $2026 = 2.800\\ \\text{ha}$',
        'Luas deforestasi $= 1.200\\ \\text{ha}$',
        '$C_{\\text{hutan}} = 0{,}20$, $C_{\\text{gundul}} = 0{,}55$',
        '$V_{\\text{hujan}} = 600.000\\ \\text{m}^3$',
      ],
      askedInfo: 'Persentase penyusutan hutan dan tambahan volume limpasan $\\Delta V_{\\text{limpasan}}$.',
      mainFormula: '\\%\\ \\text{Susut} = \\frac{\\Delta A}{A_{\\text{awal}}} \\times 100\\%,\\qquad \\Delta V = (C_2 - C_1) \\times V_{\\text{hujan}}',
      systematicSteps: [
        'Hitung persentase penyusutan: $(1200 / 4000) \\times 100\\% = 30\\%$.',
        'Hitung kenaikan koefisien limpasan: $\\Delta C = 0{,}55 - 0{,}20 = 0{,}35$.',
        'Hitung tambahan volume limpasan: $0{,}35 \\times 600.000\\ \\text{m}^3 = 210.000\\ \\text{m}^3$.',
      ],
      substitution:
        '$$\\%\\ \\text{Susut} = \\frac{4000 - 2800}{4000} \\times 100\\%,\\qquad \\Delta V = (0{,}55 - 0{,}20) \\times 600.000$$',
      calculation:
        '$$\\%\\ \\text{Susut} = 30\\%,\\qquad \\Delta V = 0{,}35 \\times 600.000 = 210.000\\ \\text{m}^3$$',
      finalResult: 'Hutan menyusut $30\\%$ dan limpasan permukaan bertambah $210.000\\ \\text{m}^3$ (Opsi C).',
      optionAnalysis: {
        A: 'Salah, $1200/4000 = 30\\%$ bukan $25\\%$, dan $120.000\\ \\text{m}^3$ adalah limpasan awal.',
        B: 'Salah, $330.000\\ \\text{m}^3$ adalah limpasan akhir total ($0{,}55 \\times 600.000$), bukan tambahannya.',
        C: 'Benar, kedua perhitungan persentase dan selisih volume limpasan tepat.',
        D: 'Salah, $30\\%$ bukan $40\\%$.',
        E: 'Salah, $70\\%$ adalah sisa tutupan hutan ($2800/4000$), bukan penyusutannya.',
      },
      formulaHighlights: [
        '$\\Delta V_{\\text{limpasan}} = (C_{\\text{akhir}} - C_{\\text{awal}}) \\times V_{\\text{hujan}}$',
      ],
      mrJoReminder:
        'Hati-hati membaca soal! $70\\%$ adalah hutan yang TERSISA, sedangkan yang ditanyakan adalah persentase PENYUSUTAN ($30\\%$), dan yang ditanya adalah TAMBAHAN limpasan ($210.000\\ \\text{m}^3$), bukan limpasan akhir ($330.000\\ \\text{m}^3$)!',
    },
    narratorQuestionScript:
      'Soal nomor 47. Luas hutan penyangga waduk menyusut dari 4000 hektare pada 2016 menjadi 2800 hektare pada 2026. Koefisien limpasan naik dari 0,20 menjadi 0,55 dengan volume hujan di area deforestasi sebesar 600.000 meter kubik. Berapakah persentase penyusutan hutan dan tambahan volume limpasan air permukaan akibat deforestasi tersebut?',
    narratorExplanationScript:
      'Jawaban benar adalah C. Hutan menyusut sebesar 1200 hektare dari 4000 hektare, yaitu 30 persen. Kenaikan koefisien limpasan sebesar 0,55 dikurangi 0,20 sama dengan 0,35. Dikalikan 600.000 meter kubik menghasilkan tambahan volume limpasan permukaan sebesar 210.000 meter kubik yang memperbesar risiko banjir dan erosi.',
  },
  {
    id: 48,
    indicatorNumber: 24,
    indicatorTitle: 'Deforestasi dan Akibatnya',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Citra udara berikut memperlihatkan batas kontras antara hutan tropis lebat dan lereng perbukitan yang telah mengalami penggundulan (deforestasi) di sekitar wilayah tangkapan air. Hilangnya tutupan kanopi memengaruhi keseimbangan siklus karbon, erosi tanah, hingga keberlanjutan pembangkit listrik tenaga air (PLTA) dan cadangan air waduk di hilir.',
    visual: {
      kind: 'image',
      title: 'Dampak Deforestasi terhadap Ekosistem dan Keberlanjutan Energi Air',
      src: '/src/assets/images/energy_deforestation_impact_1796292547480.jpg',
      alt: 'Foto udara kontras antara hutan tropis hijau lebat dan lereng gundul tererosi',
      caption: 'Hilangnya tutupan vegetasi memicu erosi tanah dan gangguan siklus hidrologi waduk.',
    },
    question:
      'Analisis hubungan sebab-akibat yang paling tepat antara deforestasi dengan kerusakan lingkungan serta keberlanjutan sumber energi terbarukan adalah ...',
    options: {
      A: 'Deforestasi mempercepat pengisian waduk secara bersih sehingga umur turbin PLTA bertambah dua kali lipat tanpa endapan lumpur.',
      B: 'Deforestasi menghilangkan penyerap karbon alami sehingga mempercepat pemanasan global, memicu erosi dan sedimentasi lumpur yang mendangkalkan waduk PLTA/PLTS terapung, serta merusak resapan air sehingga debit pembangkit air anjlok saat kemarau.',
      C: 'Penebangan hutan secara menyeluruh di hulu waduk menurunkan suhu permukaan tanah dan menghentikan seluruh laju penguapan air.',
      D: 'Deforestasi tidak memiliki keterkaitan apa pun dengan ketersediaan energi listrik di daerah hilir.',
      E: 'Penggundulan hutan justru meningkatkan keanekaragaman hayati karena seluruh satwa berpindah ke area berbatu.',
    },
    correctAnswer: 'B',
    theoryFoundation:
      'Deforestasi melepaskan cadangan karbon dan menghilangkan daya serap $\\text{CO}_2$, memperparah erosi tanah yang menyebabkan pendangkalan waduk (sedimentasi), serta mengganggu kestabilan debit air penggerak PLTA.',
    explanation: {
      basicConcept:
        'Hutan di hulu berfungsi sebagai pengatur tata air alami dan penahan tanah. Kerusakan hutan langsung merusak kualitas dan umur infrastruktur energi air dan waduk di hilir.',
      knownInfo: [
        'Kontras lahan berhutan lebat vs lahan terdeforestasi dengan alur erosi.',
      ],
      askedInfo: 'Hubungan sebab-akibat deforestasi terhadap lingkungan dan keberlanjutan energi.',
      mainFormula: '\\text{Deforestasi} \\implies \\uparrow \\text{CO}_2\\ \\&\\ \\uparrow \\text{Erosi/Sedimentasi} \\implies \\downarrow \\text{Keandalan Waduk/PLTA}',
      systematicSteps: [
        'Kaitkan deforestasi dengan hilangnya penyerap karbon ($\\text{CO}_2$) -> perubahan iklim.',
        'Kaitkan tanah terbuka tanpa akar dengan erosi -> lumpur terbawa ke sungai/waduk -> pendangkalan waduk PLTA.',
        'Kaitkan minimnya infiltrasi tanah dengan kemarau kering -> debit air PLTA turun drastis.',
      ],
      substitution: 'Seluruh rantai sebab-akibat dijelaskan lengkap pada Opsi B.',
      calculation: 'Opsi A, C, D, E bertentangan dengan hukum ekologi dan hidrologi.',
      finalResult: 'Opsi B menjelaskan dampak lingkungan dan energi akibat deforestasi secara tepat.',
      optionAnalysis: {
        A: 'Salah, air dari lahan gundul membawa lumpur berat (sedimentasi) yang justru menyumbat dan merusak turbin PLTA.',
        B: 'Benar, mengaitkan deforestasi dengan emisi karbon, sedimentasi waduk, dan ketidakstabilan debit energi air.',
        C: 'Salah, hilangnya kanopi membuat tanah terpapar langsung sinar matahari sehingga suhu tanah naik.',
        D: 'Salah, hutan penyangga hulu sangat menentukan keberlanjutan air waduk dan PLTA.',
        E: 'Salah, deforestasi adalah penyebab utama kepunahan habitat dan penurunan biodiversitas.',
      },
      formulaHighlights: [
        'Hutan Rusak $\\rightarrow$ Erosi & Sedimentasi Waduk $\\rightarrow$ Umur & Daya PLTA Menurun',
      ],
      mrJoReminder:
        'Menjaga hutan di hulu berarti menjaga pasokan energi listrik dan air bersih di hilir! Tanpa akar pohon, air hujan membawa lumpur yang mendangkalkan waduk.',
    },
    narratorQuestionScript:
      'Soal nomor 48. Perhatikan foto udara batas antara hutan tropis lebat dan lereng perbukitan yang terdeforestasi. Analisis hubungan sebab-akibat manakah yang paling tepat antara deforestasi dengan kerusakan lingkungan serta keberlanjutan sumber energi?',
    narratorExplanationScript:
      'Jawaban benar adalah B. Deforestasi menghilangkan penyerap karbon alami sehingga mempercepat pemanasan global, memicu erosi dan sedimentasi lumpur yang mendangkalkan waduk PLTA, serta merusak daya resap tanah sehingga debit air pembangkit anjlok saat musim kemarau.',
  },

  // INDIKATOR 25 — Definisi Energi Alternatif
  {
    id: 49,
    indicatorNumber: 25,
    indicatorTitle: 'Definisi Energi Alternatif',
    topic: 'Energi Alternatif',
    type: 'matematis',
    stimulusText:
      'Sebuah kawasan industri di Batam memiliki kebutuhan energi listrik total sebesar $50.000\\ \\text{MWh/tahun}$. Pemerintah menargetkan transisi dari bauran energi lama (tahun 2022) menuju bauran energi baru (tahun 2026) yang meningkatkan porsi sumber energi non-fosil seperti surya, angin pesisir, dan biomassa untuk menggantikan batu bara serta minyak bumi.',
    visual: {
      kind: 'table',
      title: 'Tabel 11. Data Bauran Pasokan Listrik Kawasan Industri (Total 50.000 MWh/tahun)',
      headers: ['Sumber Energi', 'Kategori', 'Porsi 2022', 'Porsi 2026'],
      rows: [
        ['Batu bara & Solar industri', 'Energi Konvensional (Fosil)', '$88\\%$', '$62\\%$'],
        ['PLTS Atap & Terapung', 'Energi Alternatif', '$6\\%$', '$22\\%$'],
        ['Turbin Angin Pesisir', 'Energi Alternatif', '$2\\%$', '$8\\%$'],
        ['Biogas Limbah Organik', 'Energi Alternatif', '$4\\%$', '$8\\%$'],
      ],
      caption: 'Bandingkan kontribusi energi alternatif terhadap energi konvensional pada 2022 dan 2026.',
    },
    question:
      'Berdasarkan data tabel bauran energi tersebut, berapakah kenaikan total pasokan energi alternatif (dalam $\\text{MWh/tahun}$) dari tahun 2022 ke tahun 2026 serta penurunan persentase ketergantungan terhadap energi konvensional?',
    options: {
      A: 'Energi alternatif naik sebesar $13.000\\ \\text{MWh/tahun}$ (dari $6.000$ menjadi $19.000\\ \\text{MWh}$), dan energi konvensional turun $26$ poin persen.',
      B: 'Energi alternatif naik sebesar $8.000\\ \\text{MWh/tahun}$ (dari $6.000$ menjadi $14.000\\ \\text{MWh}$), dan energi konvensional turun $16$ poin persen.',
      C: 'Energi alternatif naik sebesar $19.000\\ \\text{MWh/tahun}$, dan energi konvensional menjadi $0\\%$.',
      D: 'Energi alternatif turun sebesar $13.000\\ \\text{MWh/tahun}$ karena porsi surya dan angin berkurang.',
      E: 'Total energi alternatif tahun 2026 adalah $31.000\\ \\text{MWh/tahun}$, lebih besar daripada energi konvensional.',
    },
    correctAnswer: 'A',
    theoryFoundation:
      'Total energi alternatif adalah penjumlahan seluruh sumber non-fosil pengganti energi fosil konvensional: $\\%_{\\text{alt}} = \\%_{\\text{PLTS}} + \\%_{\\text{Angin}} + \\%_{\\text{Biogas}}$.',
    explanation: {
      basicConcept:
        'Energi alternatif berperan menggantikan dominasi energi fosil konvensional (batu bara, minyak, gas bumi) secara bertahap dengan sumber terbarukan yang lebih bersih.',
      knownInfo: [
        'Total kebutuhan $= 50.000\\ \\text{MWh/tahun}$',
        'Total alternatif 2022 $= 6\\% + 2\\% + 4\\% = 12\\%$',
        'Total alternatif 2026 $= 22\\% + 8\\% + 8\\% = 38\\%$',
        'Konvensional 2022 $= 88\\%$, Konvensional 2026 $= 62\\%$',
      ],
      askedInfo: 'Kenaikan pasokan energi alternatif ($\text{MWh/tahun}$) dan penurunan poin persen energi konvensional.',
      mainFormula: 'E_{\\text{alt}} = \\%_{\\text{alt}} \\times E_{\\text{total}},\\qquad \\Delta E_{\\text{alt}} = E_{2026} - E_{2022}',
      systematicSteps: [
        'Hitung energi alternatif 2022: $12\\% \\times 50.000 = 6.000\\ \\text{MWh/tahun}$.',
        'Hitung energi alternatif 2026: $38\\% \\times 50.000 = 19.000\\ \\text{MWh/tahun}$.',
        'Hitung kenaikan energi alternatif: $19.000 - 6.000 = 13.000\\ \\text{MWh/tahun}$.',
        'Hitung penurunan energi konvensional: $88\\% - 62\\% = 26$ poin persen.',
      ],
      substitution:
        '$$E_{2022} = 0{,}12 \\times 50.000,\\quad E_{2026} = 0{,}38 \\times 50.000,\\quad \\Delta\\%_{\\text{konv}} = 88\\% - 62\\%$$',
      calculation:
        '$$E_{2022} = 6.000\\ \\text{MWh},\\quad E_{2026} = 19.000\\ \\text{MWh},\\quad \\Delta E = 13.000\\ \\text{MWh},\\quad \\Delta\\%_{\\text{konv}} = 26\\%$$',
      finalResult: 'Energi alternatif naik $13.000\\ \\text{MWh/tahun}$ dan konvensional turun $26$ poin persen (Opsi A).',
      optionAnalysis: {
        A: 'Benar, perhitungan total energi alternatif 2022, 2026, selisih kenaikan, dan penurunan fosil tepat.',
        B: 'Salah, hanya menghitung PLTS tanpa menjumlahkan angin dan biogas.',
        C: 'Salah, $19.000\\ \\text{MWh}$ adalah total tahun 2026, bukan kenaikannya.',
        D: 'Salah, porsi seluruh energi alternatif justru meningkat.',
        E: 'Salah, $31.000\\ \\text{MWh}$ adalah energi konvensional tahun 2026 ($62\\% \\times 50.000$).',
      },
      formulaHighlights: [
        '$E_{\\text{2022}} = 6.000\\ \\text{MWh} \\to E_{\\text{2026}} = 19.000\\ \\text{MWh}$',
        '$\\Delta E = +13.000\\ \\text{MWh}$ ($+26\\%$ porsi bauran)',
      ],
      mrJoReminder:
        'Dalam membaca tabel bauran energi, selalu jumlahkan seluruh jenis energi alternatif (surya + angin + biogas) sebelum dikalikan dengan total energi!',
    },
    narratorQuestionScript:
      'Soal nomor 49. Sebuah kawasan industri di Batam memiliki kebutuhan listrik 50.000 megawatt jam per tahun. Porsi energi alternatif naik dari total 12 persen pada 2022 menjadi 38 persen pada 2026, sementara energi fosil turun dari 88 persen menjadi 62 persen. Berapakah kenaikan pasokan energi alternatif dalam megawatt jam dan penurunan persentase energi konvensional?',
    narratorExplanationScript:
      'Jawaban benar adalah A. Pada tahun 2022, 12 persen dari 50.000 adalah 6.000 megawatt jam. Pada tahun 2026, 38 persen dari 50.000 adalah 19.000 megawatt jam. Jadi kenaikannya adalah 13.000 megawatt jam per tahun, dan porsi energi konvensional turun sebesar 26 poin persen.',
  },
  {
    id: 50,
    indicatorNumber: 25,
    indicatorTitle: 'Definisi Energi Alternatif',
    topic: 'Energi Alternatif',
    type: 'teoritis',
    stimulusText:
      'Warga di sebuah pulau kecil di perairan Belakang Padang, Batam, selama bertahun-tahun mengandalkan generator diesel berbahan bakar solar untuk menyalakan lampu rumah pada malam hari. Ketika pasokan solar terhambat ombak besar dan harganya melonjak, sekolah dan warga setempat memasang panel surya atap serta memanfaatkan limbah minyak jelantah dan biogas untuk kebutuhan energi harian yang bersih dan berkelanjutan.',
    visual: {
      kind: 'diagram',
      title: 'Konsep Transisi Menuju Energi Alternatif di Pulau Pesisir',
      variant: 'energy-mix-chart',
      diagramNotes: [
        'Energi Konvensional (Fosil): Batu bara, minyak bumi/solar, gas alam — terbatas dan menghasilkan emisi karbon tinggi',
        'Energi Alternatif: Sumber energi non-fosil pengganti (surya, angin, air, panas bumi, biomassa) — dapat diperbarui dan lebih ramah lingkungan',
        'Tujuan utama: Ketahanan energi dan kelestarian ekosistem jangka panjang',
      ],
      caption: 'Pengertian energi alternatif berdasarkan fenomena transisi energi masyarakat pesisir.',
    },
    question:
      'Berdasarkan fenomena kontekstual tersebut, pengertian energi alternatif yang paling tepat adalah ...',
    options: {
      A: 'Semua bentuk energi yang hanya dapat diperoleh dengan membakar bahan bakar minyak atau batu bara menggunakan mesin generator modern.',
      B: 'Energi yang tidak mematuhi hukum kekekalan energi sehingga dapat tercipta dari ketiadaan tanpa sumber alam.',
      C: 'Energi cadangan berbahan dasar bensin dan solar yang disimpan di dalam tangki besi untuk keadaan darurat.',
      D: 'Semua sumber energi pengganti bahan bakar fosil konvensional (seperti matahari, angin, air, panas bumi, dan biomassa) yang sifatnya dapat diperbarui, berkelanjutan, dan berdampak lingkungan jauh lebih rendah.',
      E: 'Energi listrik yang hanya dapat digunakan pada pulau-pulau kecil yang belum memiliki jaringan jalan raya.',
    },
    correctAnswer: 'D',
    theoryFoundation:
      'Energi alternatif merujuk pada segala sumber energi yang digunakan untuk menggantikan sumber energi konvensional berbahan bakar fosil, umumnya bersifat terbarukan dan ramah lingkungan.',
    explanation: {
      basicConcept:
        'Istilah "alternatif" berarti pilihan pengganti bagi energi fosil tak terbarukan (minyak bumi, gas alam, batu bara) agar pasokan energi tetap berkelanjutan dan minim polusi.',
      knownInfo: [
        'Transisi warga pulau dari diesel berbahan bakar solar (fosil) ke panel surya dan biogas.',
      ],
      askedInfo: 'Definisi konseptual energi alternatif yang paling tepat.',
      mainFormula: '\\text{Energi Alternatif} \\equiv \\text{Pengganti Energi Fosil Konvensional (Terbarukan & Ramah Lingkungan)}',
      systematicSteps: [
        'Identifikasi energi yang digantikan pada cerita: bahan bakar solar (energi fosil/konvensional).',
        'Identifikasi penggantinya: cahaya matahari dan biogas (energi terbarukan/ramah lingkungan).',
        'Rumuskan pengertian umum energi alternatif secara ilmiah.',
      ],
      substitution: 'Opsi D memenuhi seluruh unsur definisi ilmiah energi alternatif.',
      calculation: 'Opsi A, B, C, E bertentangan dengan definisi fisika energi.',
      finalResult: 'Pengertian energi alternatif yang paling tepat ada pada Opsi D.',
      optionAnalysis: {
        A: 'Salah, minyak dan batu bara justru termasuk energi konvensional (fosil).',
        B: 'Salah, seluruh sistem energi tetap tunduk mutlak pada Hukum Kekekalan Energi.',
        C: 'Salah, bensin dan solar tetap merupakan bahan bakar fosil tak terbarukan.',
        D: 'Benar, merangkum hakikat energi alternatif sebagai pengganti fosil yang terbarukan dan rendah dampak.',
        E: 'Salah, energi alternatif diterapkan di seluruh dunia baik di pulau kecil maupun kota industri besar.',
      },
      formulaHighlights: [
        'Kata kunci Energi Alternatif: Pengganti Fosil + Terbarukan + Ramah Lingkungan',
      ],
      mrJoReminder:
        'Selamat telah menuntaskan 50 soal! Pesan penutup MR JO: Energi memang kekal, tidak bisa diciptakan atau dimusnahkan—tugas kita sebagai ilmuwan muda adalah memilih cara mengubah energi yang paling cerdas dan lestari bagi Bumi!',
    },
    narratorQuestionScript:
      'Soal nomor 50, soal terakhir. Warga di sebuah pulau kecil di Belakang Padang beralih dari generator diesel berbahan bakar solar ke panel surya dan biogas. Berdasarkan fenomena kontekstual tersebut, manakah pengertian energi alternatif yang paling tepat?',
    narratorExplanationScript:
      'Jawaban benar adalah D. Energi alternatif adalah semua sumber energi pengganti bahan bakar fosil konvensional, seperti matahari, angin, air, panas bumi, dan biomassa, yang bersifat dapat diperbarui, berkelanjutan, serta memiliki dampak lingkungan yang jauh lebih rendah.',
  },
];
