import {
  BadgeInfo,
  EnergyFormItem,
  EnergyTransformItem,
  EvaluationTopicItem,
  LabGuideDetail,
  LkpdCase,
  SimulationId,
  SimulationQuestion,
  UnderstandingLevel,
} from '../types';

export const BERANDA_CURRICULUM_DATA = {
  gradeLabel: 'IPAS Kelas IV SD/MI · Energi dan Perubahannya',
  materiCoverage: [
    'Pengertian energi sebagai kemampuan melakukan kerja atau usaha',
    'Jenis energi di sekitar kita: gerak (kinetik), panas, cahaya, listrik, kimia, dan bunyi',
    'Perubahan energi pada lampu, kipas, kompor gas, makanan, senter, dan panel surya',
    'Cara menghemat energi dan mengenal energi alternatif (matahari, angin, air)',
  ],
  capaianPembelajaran:
    'Kamu mampu menjelaskan arti energi, mengenali jenis-jenis energi, mengamati perubahan energi dalam kehidupan sehari-hari, serta menggunakan energi dengan bijak.',
  tujuanPembelajaran: [
    'Memahami pengertian energi dan mengapa kita membutuhkannya.',
    'Mengenal jenis energi gerak, panas, cahaya, listrik, kimia, dan bunyi.',
    'Mencoba 5 simulasi perubahan energi langsung di Lab.',
    'Membiasakan hemat energi dan mengenal energi alternatif ramah lingkungan.',
  ],
  petunjukPenggunaan: [
    { step: '1. Beranda', desc: 'Baca materi yang dipelajari dan tujuan petualangan hari ini.' },
    { step: '2. Materi', desc: 'Tonton video pembelajarannya lalu baca ringkasan & dengar suara.' },
    { step: '3. Lab', desc: 'Praktikkan lampu, kipas, kompor gas, senter, dan panel surya!' },
    { step: '4. LKPD & Evaluasi', desc: 'Jawab kuis LKPD lalu beri tahu seberapa paham kamu!' },
  ],
  narrationText:
    'Halo teman-teman kelas empat! Selamat datang di Detektif Energi! Hari ini kita akan belajar tentang energi dan perubahannya dengan cara yang mudah dan menyenangkan. Yuk tonton videonya, baca materi singkat, coba praktik di Lab, dan selesaikan misimu!',
};

export const LAB_GUIDE_DETAILS: Record<SimulationId, LabGuideDetail> = {
  lampu: {
    simId: 'lampu',
    title: 'Praktik 1: Lampu',
    energyAnswerTitle: 'Energi Listrik → Energi Cahaya + Panas',
    writtenExplanation:
      'Sesuai video pembelajaran, saat lampu dinyalakan, energi listrik mengalir lewat kabel lalu berubah menjadi energi cahaya dan panas.',
    practiceSteps: [
      'Tekan sakelar ON agar listrik mengalir ke lampu.',
      'Amati aliran biru di kabel menuju bohlam.',
      'Lihat cahaya kuning terang dan sedikit panas di atas lampu.',
    ],
    realLifeExample: 'Contoh: Lampu di kamar dan ruang kelas saat kita belajar.',
    audioScript:
      'Ayo praktik yang pertama, lampu! Saat sakelar ditekan, energi listrik mengalir ke lampu dan langsung berubah menjadi energi cahaya dan panas.',
  },
  kipas: {
    simId: 'kipas',
    title: 'Praktik 2: Kipas Angin',
    energyAnswerTitle: 'Energi Listrik → Energi Gerak',
    writtenExplanation:
      'Pada kipas angin, energi listrik diubah menjadi energi gerak sehingga baling-baling kipas bisa berputar dan meniupkan angin sejuk.',
    practiceSteps: [
      'Tekan tombol Nyalakan Kipas.',
      'Geser kecepatan dari Level 1 sampai Level 3.',
      'Lihat baling-baling kipas dan kincir kertas berputar!',
    ],
    realLifeExample: 'Contoh: Kipas angin di ruang kelas atau ruang tamu.',
    audioScript:
      'Sekarang praktik kedua, kipas angin! Nyalakan kipas lalu atur kecepatannya. Pada kipas angin, energi listrik diubah menjadi energi gerak sehingga kipas bisa berputar!',
  },
  kompor_gas: {
    simId: 'kompor_gas',
    title: 'Praktik 3: Kompor Gas',
    energyAnswerTitle: 'Energi Kimia (Gas) → Energi Panas',
    writtenExplanation:
      'Energi kimia yang tersimpan di dalam gas berubah menjadi energi panas saat kompor dinyalakan untuk memasak makanan.',
    practiceSteps: [
      'Putar atau tekan tombol Nyalakan Kompor Gas.',
      'Atur besar api dari Api Kecil hingga Api Besar.',
      'Amati nyala api biru dan uap panas dari panci!',
    ],
    realLifeExample: 'Contoh: Kompor gas di dapur untuk memasak air dan makanan.',
    audioScript:
      'Yuk coba praktik ketiga, kompor gas! Nyalakan kompornya ya. Energi kimia dari gas langsung berubah menjadi energi panas untuk memasak makanan!',
  },
  senter: {
    simId: 'senter',
    title: 'Praktik 4: Baterai pada Senter',
    energyAnswerTitle: 'Energi Kimia → Energi Listrik → Energi Cahaya',
    writtenExplanation:
      'Energi kimia yang tersimpan dalam baterai berubah menjadi energi listrik, lalu berubah menjadi energi cahaya saat senter dinyalakan.',
    practiceSteps: [
      'Tarik baterai kuning ke dalam senter atau klik Pasang.',
      'Tekan sakelar senter untuk menyalakannya.',
      'Lihat perubahan Kimia, lalu Listrik, menjadi Cahaya!',
    ],
    realLifeExample: 'Contoh: Senter yang dinyalakan saat ruangan gelap atau mati lampu.',
    audioScript:
      'Sekarang kita praktik baterai pada senter! Pasang baterai kuning ke dalam senter, lalu tekan sakelarnya. Hebat! Energi kimia dalam baterai berubah menjadi listrik, lalu menjadi energi cahaya!',
  },
  panel_surya: {
    simId: 'panel_surya',
    title: 'Praktik 5: Panel Surya (Energi Alternatif)',
    energyAnswerTitle: 'Energi Matahari → Energi Listrik → Cahaya',
    writtenExplanation:
      'Energi matahari adalah energi alternatif yang ramah lingkungan dan tidak akan habis. Panel surya menangkap cahaya matahari menjadi listrik untuk menyalakan lampu.',
    practiceSteps: [
      'Geser cahaya matahari dari 0% sampai di atas 40%.',
      'Amati sinar matahari mengenai panel biru.',
      'Lihat lampu menyala bersih dari energi alternatif matahari!',
    ],
    realLifeExample: 'Contoh: Panel surya di atap rumah dan lampu jalan tenaga matahari.',
    audioScript:
      'Yang kelima, panel surya! Energi matahari adalah energi alternatif yang tidak akan habis. Geser cahaya mataharinya, maka panel surya mengubah sinar matahari menjadi listrik untuk menyalakan lampu!',
  },
};

export const MENGENAL_ENERGI_DATA = {
  title: 'Energi dan Perubahannya',
  lead: 'Energi adalah kemampuan untuk melakukan kerja atau usaha. Tanpa energi, kita tidak bisa berjalan, lampu tidak bisa menyala, dan kipas angin tidak bisa berputar.',
  keyPoints: [
    {
      heading: 'Apa Itu Energi?',
      body: 'Energi adalah kemampuan untuk melakukan kerja atau usaha. Artinya, tanpa energi kita tidak bisa melakukan apa-apa.',
    },
    {
      heading: 'Energi Tidak Bisa Hilang',
      body: 'Energi tidak bisa diciptakan atau dimusnahkan. Energi hanya bisa berubah bentuk menjadi bentuk energi lain. Ini disebut perubahan energi.',
    },
    {
      heading: 'Bijak & Hemat Energi',
      body: 'Minyak bumi, gas, dan batu bara bisa habis. Yuk hemat listrik dan air, serta gunakan energi alternatif matahari, angin, dan air!',
    },
  ],
  energyQaList: [
    {
      id: 'qa-apa-energi',
      question: 'Apa itu energi?',
      answer:
        'Energi adalah kemampuan untuk melakukan kerja atau usaha. Berkat energi, kita bisa berjalan dan benda seperti lampu serta kipas bisa bekerja.',
    },
    {
      id: 'qa-gerak',
      question: 'Bagaimana penjelasan energi gerak?',
      answer:
        'Energi gerak atau energi kinetik dimiliki oleh benda yang bergerak. Contohnya bola yang menggelinding, sepeda yang berjalan, dan air yang mengalir.',
    },
    {
      id: 'qa-panas-cahaya',
      question: 'Bagaimana penjelasan energi panas dan cahaya?',
      answer:
        'Energi panas menghasilkan panas, contohnya api dan sinar matahari. Energi cahaya menghasilkan cahaya terang, contohnya matahari, lampu, dan lilin.',
    },
    {
      id: 'qa-listrik',
      question: 'Bagaimana penjelasan energi listrik?',
      answer:
        'Energi listrik berasal dari aliran listrik yang membuat peralatan di rumah bekerja, contohnya televisi, radio, lampu, dan kipas angin.',
    },
    {
      id: 'qa-kimia',
      question: 'Bagaimana penjelasan energi kimia?',
      answer:
        'Energi kimia adalah energi yang tersimpan di dalam suatu bahan, contohnya makanan yang kita makan, baterai, dan bahan bakar seperti bensin dan gas.',
    },
    {
      id: 'qa-bunyi',
      question: 'Bagaimana penjelasan energi bunyi?',
      answer:
        'Energi bunyi muncul dari benda yang bergetar hingga menghasilkan suara, misalnya suara radio yang menyala, bel sekolah, atau alat musik.',
    },
  ],
  savingAndAlternative: {
    finiteSources: ['Minyak bumi', 'Gas', 'Batu bara'],
    savingTips: [
      'Mematikan lampu saat tidak digunakan',
      'Menggunakan air secukupnya',
      'Tidak boros menggunakan listrik',
    ],
    alternativeEnergies: [
      { name: 'Energi Matahari', desc: 'Dimanfaatkan dengan panel surya, ramah lingkungan dan tidak habis.' },
      { name: 'Energi Angin', desc: 'Menggerakkan kincir angin tanpa menghasilkan asap.' },
      { name: 'Energi Air', desc: 'Aliran air deras membantu memutar turbin pembangkit listrik.' },
    ],
    conclusions: [
      'Energi adalah kemampuan untuk melakukan kerja.',
      'Jenis energi meliputi gerak, panas, cahaya, listrik, dan kimia.',
      'Energi tidak bisa hilang, tetapi bisa berubah bentuk.',
      'Perubahan energi terjadi setiap hari di sekitar kita.',
      'Kita harus menggunakan energi dengan bijak dan hemat.',
    ],
    narrationText:
      'Teman-teman, energi sangat membantu hidup kita! Tapi ingat, minyak bumi, gas, dan batu bara bisa habis. Yuk kita hemat energi dengan mematikan lampu saat tidak dipakai, memakai air secukupnya, dan tidak boros listrik. Kita juga bisa memakai energi alternatif yang ramah lingkungan, yaitu energi matahari, energi angin, dan energi air!',
  },
  narrationText:
    'Halo teman-teman! Hari ini kita belajar tentang energi dan perubahannya. Energi adalah kemampuan untuk melakukan kerja atau usaha. Tanpa energi, kita tidak bisa berjalan, lampu tidak menyala, dan kipas tidak berputar. Energi ada banyak jenisnya, seperti energi gerak, panas, cahaya, listrik, dan kimia. Energi tidak bisa hilang, hanya berubah bentuk! Jadi yuk gunakan energi dengan bijak!',
};

export const ENERGY_FORMS: EnergyFormItem[] = [
  {
    id: 'gerak',
    title: 'Energi Gerak (Kinetik)',
    shortDesc: 'Energi yang dimiliki oleh benda yang bergerak.',
    detailDesc:
      'Bagaimana penjelasan energi gerak? Energi gerak atau kinetik dimiliki oleh setiap benda yang bergerak. Contohnya bola menggelinding, sepeda berjalan, dan air mengalir.',
    examples: ['Bola menggelinding', 'Sepeda berjalan', 'Air mengalir'],
    colorKey: 'green',
    narrationText:
      'Yang pertama, energi gerak atau energi kinetik! Energi ini dimiliki oleh benda yang bergerak. Contohnya bola yang menggelinding, sepeda yang berjalan, dan air yang mengalir.',
  },
  {
    id: 'panas',
    title: 'Energi Panas',
    shortDesc: 'Energi yang menghasilkan panas.',
    detailDesc:
      'Energi panas adalah energi yang menghasilkan rasa hangat atau panas. Contohnya api unggun, api kompor, dan sinar matahari yang menghangatkan Bumi.',
    examples: ['Api unggun', 'Sinar matahari', 'Api kompor gas'],
    colorKey: 'orange',
    narrationText:
      'Yang kedua, energi panas! Energi ini menghasilkan panas. Contohnya api dan sinar matahari yang terasa hangat!',
  },
  {
    id: 'cahaya',
    title: 'Energi Cahaya',
    shortDesc: 'Energi yang menghasilkan cahaya terang.',
    detailDesc:
      'Energi cahaya memancarkan cahaya agar kita bisa melihat di tempat gelap. Contohnya matahari di siang hari, lampu belajar, dan lilin yang menyala.',
    examples: ['Matahari', 'Lampu menyala', 'Lilin menyala'],
    colorKey: 'yellow',
    narrationText:
      'Yang ketiga, energi cahaya! Energi ini menghasilkan cahaya sehingga ruangan menjadi terang. Contohnya matahari, lampu, dan lilin!',
  },
  {
    id: 'listrik',
    title: 'Energi Listrik',
    shortDesc: 'Energi yang berasal dari aliran listrik.',
    detailDesc:
      'Bagaimana penjelasan energi listrik? Energi listrik berasal dari aliran listrik untuk menyalakan alat rumah seperti televisi, radio, lampu, dan kipas angin.',
    examples: ['Televisi', 'Radio', 'Kipas angin'],
    colorKey: 'blue',
    narrationText:
      'Yang keempat, energi listrik! Energi ini berasal dari aliran listrik. Contohnya pada televisi, radio, dan kipas angin di rumahmu!',
  },
  {
    id: 'kimia',
    title: 'Energi Kimia',
    shortDesc: 'Energi yang tersimpan di dalam bahan.',
    detailDesc:
      'Bagaimana penjelasan energi kimia? Energi kimia tersimpan rapi di dalam suatu bahan, seperti makanan yang kita makan, baterai senter, dan bahan bakar kendaraan.',
    examples: ['Makanan yang kita makan', 'Baterai', 'Bahan bakar (gas/bensin)'],
    colorKey: 'amber',
    narrationText:
      'Yang kelima, energi kimia! Energi ini tersimpan di dalam bahan. Contohnya makanan yang kita makan, baterai, dan bahan bakar seperti bensin dan gas!',
  },
  {
    id: 'bunyi',
    title: 'Energi Bunyi',
    shortDesc: 'Energi suara dari benda yang bergetar.',
    detailDesc:
      'Bagaimana penjelasan energi bunyi? Energi bunyi muncul dari benda yang bergetar dan merambat lewat udara hingga terdengar di telinga kita, seperti suara radio atau bel.',
    examples: ['Suara radio', 'Bel sekolah', 'Alat musik dipukul'],
    colorKey: 'sky',
    narrationText:
      'Ada juga energi bunyi! Energi bunyi muncul saat benda bergetar sehingga menghasilkan suara, misalnya suara radio, bel sekolah, atau gendang.',
  },
];

export const ENERGY_TRANSFORMS: EnergyTransformItem[] = [
  {
    id: 'lampu',
    title: 'Lampu',
    fromEnergy: 'Energi Listrik',
    toEnergy: 'Energi Cahaya',
    extraEnergy: 'Panas',
    explanation: 'Saat lampu dinyalakan, energi listrik berubah menjadi energi cahaya dan panas.',
    steps: ['Sakelar lampu ditekan', 'Aliran listrik masuk ke lampu', 'Lampu bercahaya dan hangat'],
    narrationText:
      'Contoh pertama, lampu. Saat lampu dinyalakan, energi listrik berubah menjadi energi cahaya dan panas.',
  },
  {
    id: 'kipas',
    title: 'Kipas Angin',
    fromEnergy: 'Energi Listrik',
    toEnergy: 'Energi Gerak',
    explanation: 'Pada kipas angin, energi listrik diubah menjadi energi gerak sehingga kipas bisa berputar.',
    steps: ['Kipas dinyalakan', 'Listrik memutar motor kipas', 'Baling-baling berputar kencang'],
    narrationText:
      'Contoh kedua, kipas angin. Pada kipas angin, energi listrik diubah menjadi energi gerak sehingga kipas bisa berputar.',
  },
  {
    id: 'kompor_gas',
    title: 'Kompor Gas',
    fromEnergy: 'Energi Kimia',
    toEnergy: 'Energi Panas',
    explanation: 'Energi kimia yang tersimpan dalam gas berubah menjadi energi panas untuk memasak.',
    steps: ['Kompor gas diputar ON', 'Gas mengalir ke tungku', 'Api menghasilkan energi panas'],
    narrationText:
      'Contoh ketiga, kompor gas. Energi kimia dari gas berubah menjadi energi panas untuk memasak makanan.',
  },
  {
    id: 'makanan',
    title: 'Makanan di Tubuh',
    fromEnergy: 'Energi Kimia',
    toEnergy: 'Energi Gerak',
    explanation: 'Energi kimia dari makanan yang kita makan berubah menjadi energi gerak saat kita beraktivitas.',
    steps: ['Kita makan makanan bergizi', 'Tubuh mengolah energi kimia', 'Kita kuat berjalan dan bermain'],
    narrationText:
      'Contoh keempat, makanan dalam tubuh kita. Energi kimia dari makanan berubah menjadi energi gerak saat kita beraktivitas.',
  },
  {
    id: 'senter',
    title: 'Baterai Senter',
    fromEnergy: 'Energi Kimia',
    toEnergy: 'Listrik → Cahaya',
    explanation: 'Energi kimia dalam baterai berubah menjadi energi listrik, lalu menjadi energi cahaya.',
    steps: ['Baterai dipasang ke senter', 'Kimia jadi energi listrik', 'Senter memancarkan cahaya'],
    narrationText:
      'Contoh kelima, baterai pada senter. Energi kimia dalam baterai berubah menjadi energi listrik, lalu menjadi energi cahaya.',
  },
  {
    id: 'panel_surya',
    title: 'Panel Surya',
    fromEnergy: 'Energi Matahari',
    toEnergy: 'Listrik → Cahaya',
    explanation: 'Energi matahari adalah energi alternatif ramah lingkungan yang diubah panel surya menjadi listrik.',
    steps: ['Matahari menyinari panel surya', 'Panel menghasilkan listrik', 'Lampu menyala hemat energi'],
    narrationText:
      'Energi matahari adalah contoh energi alternatif yang tidak akan habis! Panel surya mengubah energi matahari menjadi energi listrik yang ramah lingkungan.',
  },
];

export const SIMULATION_QUESTIONS: Record<SimulationId, SimulationQuestion> = {
  lampu: {
    simId: 'lampu',
    title: 'Kuis Mini Lampu',
    question: 'Saat lampu dinyalakan, energi listrik berubah menjadi energi apa?',
    options: [
      { key: 'A', text: 'Energi gerak dan kimia' },
      { key: 'B', text: 'Energi cahaya dan panas' },
      { key: 'C', text: 'Energi kimia dan air' },
      { key: 'D', text: 'Energi angin dan bunyi' },
    ],
    correctKey: 'B',
    feedbackCorrect: 'Betul! Saat lampu dinyalakan, energi listrik berubah menjadi energi cahaya dan panas.',
    feedbackWrong: 'Coba nyalakan lagi sakelarnya lalu lihat cahaya kuning dan uap hangatnya!',
  },
  kipas: {
    simId: 'kipas',
    title: 'Kuis Mini Kipas Angin',
    question: 'Pada kipas angin, energi listrik diubah menjadi ....',
    options: [
      { key: 'A', text: 'Energi kimia' },
      { key: 'B', text: 'Energi cahaya' },
      { key: 'C', text: 'Energi gerak sehingga kipas berputar' },
      { key: 'D', text: 'Energi batu bara' },
    ],
    correctKey: 'C',
    feedbackCorrect: 'Hebat! Pada kipas angin, energi listrik diubah menjadi energi gerak.',
    feedbackWrong: 'Coba nyalakan kipas dan perhatikan baling-baling yang berputar!',
  },
  kompor_gas: {
    simId: 'kompor_gas',
    title: 'Kuis Mini Kompor Gas',
    question: 'Energi kimia dari gas pada kompor berubah menjadi energi apa untuk memasak?',
    options: [
      { key: 'A', text: 'Energi panas' },
      { key: 'B', text: 'Energi bunyi' },
      { key: 'C', text: 'Energi es' },
      { key: 'D', text: 'Energi angin' },
    ],
    correctKey: 'A',
    feedbackCorrect: 'Tepat sekali! Energi kimia dari gas berubah menjadi energi panas untuk memasak.',
    feedbackWrong: 'Coba nyalakan kompor gasnya dan perhatikan api biru serta uap panas di panci!',
  },
  senter: {
    simId: 'senter',
    title: 'Kuis Mini Senter',
    question: 'Urutan perubahan energi pada baterai senter saat menyala adalah ....',
    options: [
      { key: 'A', text: 'Kimia → Listrik → Cahaya' },
      { key: 'B', text: 'Angin → Cahaya → Air' },
      { key: 'C', text: 'Panas → Bunyi → Kimia' },
      { key: 'D', text: 'Gerak → Air → Listrik' },
    ],
    correctKey: 'A',
    feedbackCorrect: 'Pintar! Energi kimia dalam baterai berubah menjadi listrik, lalu menjadi cahaya.',
    feedbackWrong: 'Pasang baterai kuning lalu nyalakan sakelar senter untuk melihat urutannya!',
  },
  panel_surya: {
    simId: 'panel_surya',
    title: 'Kuis Mini Panel Surya',
    question: 'Mengapa energi matahari disebut energi alternatif yang baik bagi lingkungan?',
    options: [
      { key: 'A', text: 'Karena cepat habis dalam sehari' },
      { key: 'B', text: 'Karena tidak akan habis dan ramah lingkungan' },
      { key: 'C', text: 'Karena berasal dari batu bara' },
      { key: 'D', text: 'Karena hanya muncul di dalam kulkas' },
    ],
    correctKey: 'B',
    feedbackCorrect: 'Benar sekali! Energi matahari tidak akan habis dan ramah lingkungan!',
    feedbackWrong: 'Ingat penjelasan di video tentang energi alternatif matahari, angin, dan air ya!',
  },
};

export const LKPD_CASES: LkpdCase[] = [
  {
    id: 'kasus_1',
    number: 1,
    title: 'Kasus 1: Lampu & Hemat Listrik',
    location: 'Video, Materi & Lab 1 · Lampu',
    story:
      'Sore hari Raka menyalakan lampu di ruang belajar karena mulai gelap. Setelah pagi tiba dan matahari masuk lewat jendela, Raka segera mematikan sakelar lampu.',
    clueNote: 'Ingat penjelasan arti energi, perubahan pada lampu, dan cara hemat energi!',
    questions: [
      {
        id: 'k1_q1',
        prompt: '1. Menurut video pembelajaran, apa arti energi?',
        options: [
          { key: 'A', text: 'Benda yang sangat berat' },
          { key: 'B', text: 'Kemampuan untuk melakukan kerja atau usaha' },
          { key: 'C', text: 'Air yang membeku di kulkas' },
          { key: 'D', text: 'Mainan yang berwarna kuning' },
        ],
        correctKey: 'B',
        explanation: 'Energi adalah kemampuan untuk melakukan kerja atau usaha.',
      },
      {
        id: 'k1_q2',
        prompt: '2. Saat lampu dinyalakan, energi listrik berubah menjadi ....',
        options: [
          { key: 'A', text: 'Energi cahaya dan panas' },
          { key: 'B', text: 'Energi gerak dan bunyi' },
          { key: 'C', text: 'Energi kimia dan air' },
          { key: 'D', text: 'Energi angin' },
        ],
        correctKey: 'A',
        explanation: 'Sesuai video dan Lab 1, lampu mengubah energi listrik menjadi cahaya dan panas.',
      },
      {
        id: 'k1_q3',
        prompt: '3. Sikap Raka mematikan lampu saat tidak digunakan adalah contoh ....',
        options: [
          { key: 'A', text: 'Memboroskan energi' },
          { key: 'B', text: 'Menghemat energi listrik' },
          { key: 'C', text: 'Memusnahkan energi' },
          { key: 'D', text: 'Membuat energi kimia' },
        ],
        correctKey: 'B',
        explanation: 'Mematikan lampu saat tidak digunakan adalah cara menghemat energi.',
      },
    ],
    discussionSummary:
      'Energi adalah kemampuan melakukan kerja. Lampu mengubah listrik menjadi cahaya dan panas, dan harus dimatikan saat tidak dipakai.',
  },
  {
    id: 'kasus_2',
    number: 2,
    title: 'Kasus 2: Kipas Angin & Energi Gerak',
    location: 'Video, Materi & Lab 2 · Kipas & Gerak',
    story:
      'Di sekolah Siti menyalakan kipas angin saat udara panas. Di lapangan, teman-teman sedang menendang bola yang menggelinding cepat dan mengayuh sepeda.',
    clueNote: 'Ingat penjelasan energi gerak (kinetik) dan praktik kipas angin di Lab!',
    questions: [
      {
        id: 'k2_q1',
        prompt: '1. Pada kipas angin yang menyala, energi listrik diubah menjadi ....',
        options: [
          { key: 'A', text: 'Energi panas' },
          { key: 'B', text: 'Energi gerak' },
          { key: 'C', text: 'Energi kimia' },
          { key: 'D', text: 'Energi cahaya' },
        ],
        correctKey: 'B',
        explanation: 'Pada kipas angin, energi listrik diubah menjadi energi gerak sehingga kipas berputar.',
      },
      {
        id: 'k2_q2',
        prompt: '2. Nama lain dari energi gerak yang dimiliki bola menggelinding dan sepeda berjalan adalah ....',
        options: [
          { key: 'A', text: 'Energi kinetik' },
          { key: 'B', text: 'Energi kimia' },
          { key: 'C', text: 'Energi lilin' },
          { key: 'D', text: 'Energi batu bara' },
        ],
        correctKey: 'A',
        explanation: 'Energi gerak disebut juga energi kinetik, dimiliki oleh benda yang bergerak.',
      },
      {
        id: 'k2_q3',
        prompt: '3. Manakah yang merupakan contoh alat yang menggunakan energi listrik?',
        options: [
          { key: 'A', text: 'Api unggun dan lilin' },
          { key: 'B', text: 'Bola dan sepeda' },
          { key: 'C', text: 'Televisi, radio, dan kipas angin' },
          { key: 'D', text: 'Nasi dan bensin' },
        ],
        correctKey: 'C',
        explanation: 'Televisi, radio, dan kipas angin bekerja dengan aliran energi listrik.',
      },
    ],
    discussionSummary:
      'Kipas angin mengubah energi listrik menjadi energi gerak (kinetik). Benda bergerak seperti bola dan sepeda memiliki energi gerak.',
  },
  {
    id: 'kasus_3',
    number: 3,
    title: 'Kasus 3: Kompor Gas, Makanan & Senter',
    location: 'Video, Materi & Lab 3–4 · Energi Kimia',
    story:
      'Sebelum berangkat kemah, Ibu memasak air di kompor gas dan menyiapkan bekal makanan. Di malam hari saat berkemah, kita menyalakan senter memakai baterai.',
    clueNote: 'Ingat tiga contoh energi kimia dari video: makanan, baterai, dan bahan bakar!',
    questions: [
      {
        id: 'k3_q1',
        prompt: '1. Pada kompor gas yang menyala, terjadi perubahan energi ....',
        options: [
          { key: 'A', text: 'Kimia dari gas menjadi energi panas' },
          { key: 'B', text: 'Gerak menjadi cahaya' },
          { key: 'C', text: 'Cahaya menjadi angin' },
          { key: 'D', text: 'Listrik menjadi air' },
        ],
        correctKey: 'A',
        explanation: 'Sesuai video dan Lab 3, energi kimia dari gas berubah menjadi energi panas untuk memasak.',
      },
      {
        id: 'k3_q2',
        prompt: '2. Energi kimia dari makanan dalam tubuh kita berubah menjadi .... saat beraktivitas.',
        options: [
          { key: 'A', text: 'Energi listrik' },
          { key: 'B', text: 'Energi gerak' },
          { key: 'C', text: 'Energi api' },
          { key: 'D', text: 'Energi batu bara' },
        ],
        correctKey: 'B',
        explanation: 'Energi kimia dari makanan berubah menjadi energi gerak agar kita kuat beraktivitas.',
      },
      {
        id: 'k3_q3',
        prompt: '3. Bagaimana urutan perubahan energi pada baterai senter saat dinyalakan?',
        options: [
          { key: 'A', text: 'Kimia → Listrik → Cahaya' },
          { key: 'B', text: 'Cahaya → Gerak → Kimia' },
          { key: 'C', text: 'Air → Panas → Listrik' },
          { key: 'D', text: 'Panas → Kimia → Angin' },
        ],
        correctKey: 'A',
        explanation: 'Energi kimia di dalam baterai berubah menjadi listrik lalu menjadi cahaya senter.',
      },
    ],
    discussionSummary:
      'Makanan, baterai, dan gas menyimpan energi kimia yang bisa berubah menjadi energi gerak, listrik, cahaya, atau panas.',
  },
  {
    id: 'kasus_4',
    number: 4,
    title: 'Kasus 4: Panel Surya & Energi Alternatif',
    location: 'Video, Materi & Lab 5 · Bijak Energi',
    story:
      'Atap sekolah memakai panel surya yang menangkap sinar matahari. Sumber energi seperti minyak bumi, gas, dan batu bara bisa habis jika kita boros.',
    clueNote: 'Ingat bagian pentingnya energi, sumber yang bisa habis, dan energi alternatif di video!',
    questions: [
      {
        id: 'k4_q1',
        prompt: '1. Berikut ini sumber energi yang bisa habis jika dipakai terus-menerus adalah ....',
        options: [
          { key: 'A', text: 'Minyak bumi, gas, dan batu bara' },
          { key: 'B', text: 'Matahari, angin, dan air' },
          { key: 'C', text: 'Cahaya dan angin' },
          { key: 'D', text: 'Matahari saja' },
        ],
        correctKey: 'A',
        explanation: 'Minyak bumi, gas, dan batu bara adalah sumber energi yang jumlahnya terbatas dan bisa habis.',
      },
      {
        id: 'k4_q2',
        prompt: '2. Tiga contoh energi alternatif yang ramah lingkungan dan tidak akan habis adalah ....',
        options: [
          { key: 'A', text: 'Bensin, solar, dan batu bara' },
          { key: 'B', text: 'Energi matahari, energi angin, dan energi air' },
          { key: 'C', text: 'Gas, plastik, dan kertas' },
          { key: 'D', text: 'Batu bara, minyak, dan lilin' },
        ],
        correctKey: 'B',
        explanation: 'Matahari, angin, dan air adalah energi alternatif ramah lingkungan yang tidak akan habis.',
      },
      {
        id: 'k4_q3',
        prompt: '3. Bagaimana sifat utama energi menurut hukum perubahan energi?',
        options: [
          { key: 'A', text: 'Bisa dimusnahkan sesuka hati' },
          { key: 'B', text: 'Tidak bisa diciptakan atau dimusnahkan, hanya berubah bentuk' },
          { key: 'C', text: 'Selalu hilang setelah dipakai' },
          { key: 'D', text: 'Hanya ada di malam hari' },
        ],
        correctKey: 'B',
        explanation: 'Energi tidak dapat diciptakan atau dimusnahkan, energi hanya bisa berubah bentuk.',
      },
    ],
    discussionSummary:
      'Kita perlu menghemat energi karena minyak bumi, gas, dan batu bara bisa habis, serta memanfaatkan energi alternatif matahari, angin, dan air.',
  },
];

export const UNDERSTANDING_OPTIONS: {
  key: UnderstandingLevel;
  label: string;
  emoji: string;
  desc: string;
}[] = [
  {
    key: 'paham_baik',
    label: 'Saya bisa paham materi ini dengan baik',
    emoji: '😄',
    desc: 'Sudah mengerti dan siap cerita ke teman!',
  },
  {
    key: 'cukup_paham',
    label: 'Saya cukup paham, tinggal lihat contoh lagi',
    emoji: '🙂',
    desc: 'Sudah mengerti sebagian besar isinya.',
  },
  {
    key: 'agak_bingung',
    label: 'Saya masih sedikit bingung bagian ini',
    emoji: '🤔',
    desc: 'Ingin mengulang sebentar biar makin mantap.',
  },
  {
    key: 'kesulitan',
    label: 'Saya kesulitan memahami bagian ini',
    emoji: '😅',
    desc: 'Butuh bantuan penjelasan atau coba Lab lagi.',
  },
];

export const EVALUATION_TOPICS: EvaluationTopicItem[] = [
  {
    id: 1,
    topicTitle: '1. Pengertian Energi',
    statement: 'Apakah kamu sudah paham bahwa energi adalah kemampuan untuk melakukan kerja atau usaha?',
    helpTargetScreen: 'materi',
    helpLabel: 'Tonton Video & Baca Materi Energi',
  },
  {
    id: 2,
    topicTitle: '2. Jenis-Jenis Energi',
    statement: 'Apakah kamu sudah bisa membedakan energi gerak (kinetik), panas, cahaya, listrik, kimia, dan bunyi?',
    helpTargetScreen: 'materi',
    helpLabel: 'Cek Kartu Jenis Energi',
  },
  {
    id: 3,
    topicTitle: '3. Perubahan Energi Lampu & Kipas',
    statement: 'Bagaimana pemahamanmu setelah mencoba Lampu dan Kipas Angin di Lab?',
    helpTargetScreen: 'lab',
    helpLabel: 'Coba Ulang Lab Lampu & Kipas',
  },
  {
    id: 4,
    topicTitle: '4. Kompor Gas, Makanan & Senter',
    statement: 'Apakah kamu sudah paham cara energi kimia berubah pada kompor gas, makanan, dan baterai senter?',
    helpTargetScreen: 'lab',
    helpLabel: 'Coba Ulang Lab Kompor & Senter',
  },
  {
    id: 5,
    topicTitle: '5. Hemat Energi & Energi Alternatif',
    statement: 'Apakah kamu sudah tahu cara menghemat energi dan contoh energi alternatif (matahari, angin, air)?',
    helpTargetScreen: 'materi',
    helpLabel: 'Baca Materi Hemat Energi',
  },
];

export const CLOSING_MATERIAL_SUMMARY = {
  title: 'Pesan Hebat untuk Detektif Energi!',
  body: 'Terima kasih sudah belajar bersama hari ini! Ingat pesan video: gunakan energi dengan baik dan tidak boros agar kehidupan kita tetap nyaman dan lingkungan tetap terjaga!',
};

export const BADGES: BadgeInfo[] = [
  {
    id: 'penjelajah',
    title: 'Penjelajah Energi',
    subtitle: 'Jagoan Lab Praktik',
    requirement: 'Selesaikan minimal 2 simulasi di menu Lab.',
    colorKey: 'blue',
  },
  {
    id: 'penyelidik',
    title: 'Penyelidik Energi',
    subtitle: 'Penyelesai Misi LKPD',
    requirement: 'Jawab dan kumpulkan 4 kasus pilihan ganda LKPD.',
    colorKey: 'green',
  },
  {
    id: 'detektif_hebat',
    title: 'Detektif Energi Hebat',
    subtitle: 'Bintang Refleksi Belajar',
    requirement: 'Selesaikan Evaluasi pemahamanmu di menu Evaluasi.',
    colorKey: 'amber',
  },
];
