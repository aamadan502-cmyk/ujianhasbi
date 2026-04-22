import { Question } from './types';

export const EXAM_QUESTIONS: Question[] = [
  // Easy - General/Common Sense/Basic Logic
  {
    id: '1',
    text: 'Apa kepanjangan dari SMK?',
    options: ['Sekolah Menengah Kejuruan', 'Sekolah Menengah Kita', 'Sekolah Menuju Kerja', 'Sekolah Mandiri Kerja'],
    correctAnswer: 0,
    difficulty: 'easy',
    major: 'GENERAL'
  },
  {
    id: '2',
    text: 'Sila pertama dalam Pancasila adalah...',
    options: ['Kemanusiaan yang adil dan beradab', 'Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Keadilan sosial bagi seluruh rakyat'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'GENERAL'
  },
  {
    id: '3',
    text: 'Siapakah presiden pertama Indonesia?',
    options: ['Soeharto', 'BJ Habibie', 'Ir. Soekarno', 'Joko Widodo'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'GENERAL'
  },
  {
    id: '4',
    text: 'Ibukota negara Indonesia saat ini (sebelum IKN) adalah...',
    options: ['Bandung', 'Surabaya', 'Jakarta', 'Medan'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'GENERAL'
  },
  {
    id: '5',
    text: 'Berapa hasil dari 15 + 25?',
    options: ['30', '40', '50', '35'],
    correctAnswer: 1,
    difficulty: 'easy',
    major: 'GENERAL'
  },
  // Hard - Specific Core Logic
  {
    id: '6',
    text: 'Dalam pemrograman, manakah tipe data yang digunakan untuk menyimpan angka desimal?',
    options: ['String', 'Integer', 'Boolean', 'Float'],
    correctAnswer: 3,
    difficulty: 'hard',
    major: 'TKJ'
  },
  {
    id: '7',
    text: 'Protokol mana yang digunakan untuk mengirim email?',
    options: ['HTTP', 'FTP', 'SMTP', 'SSH'],
    correctAnswer: 2,
    difficulty: 'hard',
    major: 'TKJ'
  },
  {
    id: '8',
    text: 'Alat yang digunakan untuk menyatukan kabel UTP dengan konektor RJ-45 adalah...',
    options: ['Tang Potong', 'Crimping Tools', 'Obeng', 'Solder'],
    correctAnswer: 1,
    difficulty: 'hard',
    major: 'TKJ'
  },
  {
    id: '9',
    text: 'Di DKV, apa yang dimaksud dengan tipografi?',
    options: ['Seni menata huruf', 'Seni memotret', 'Teknik mencetak gambar', 'Seni menggambar pemandangan'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'DKV'
  },
  {
    id: '10',
    text: 'Kombinasi warna primer (Merah, Kuning, Biru) jika dicampur semua akan mendekati warna...',
    options: ['Hijau', 'Ungu', 'Hitam/Coklat Tua', 'Putih'],
    correctAnswer: 2,
    difficulty: 'hard',
    major: 'DKV'
  },
  {
    id: '11',
    text: 'Dalam Akuntansi, persamaan dasar akuntansi yang benar adalah...',
    options: ['Aset = Liabilitas - Ekuitas', 'Aset = Liabilitas + Ekuitas', 'Ekuitas = Aset + Liabilitas', 'Aset + Ekuitas = Liabilitas'],
    correctAnswer: 1,
    difficulty: 'hard',
    major: 'AK'
  },
  {
    id: '12',
    text: 'Laporan yang menunjukkan posisi keuangan perusahaan pada tanggal tertentu adalah...',
    options: ['Laporan Laba Rugi', 'Laporan Perubahan Modal', 'Neraca', 'Laporan Arus Kas'],
    correctAnswer: 2,
    difficulty: 'hard',
    major: 'AK'
  },
  {
    id: '13',
    text: 'Alat musik ritmis berfungsi untuk...',
    options: ['Mengatur nada', 'Mengatur irama/tempo', 'Memperindah melodi', 'Memberi harmonisasi'],
    correctAnswer: 1,
    difficulty: 'hard',
    major: 'BC'
  },
  {
    id: '14',
    text: 'Istilah "Take" dalam produksi film berarti...',
    options: ['Mengambil gambar berulang kali hingga benar', 'Memutar film', 'Menulis skrip', 'Mengedit video'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'BC'
  },
  {
    id: '15',
    text: 'Surat yang isinya penting bagi kelangsungan perusahaan disebut surat...',
    options: ['Dinas', 'Pribadi', 'Niaga', 'Sosial'],
    correctAnswer: 2,
    difficulty: 'hard',
    major: 'MPLB'
  },
  {
    id: '16',
    text: 'Aplikasi perkantoran pengolah angka adalah...',
    options: ['Word', 'Excel', 'PowerPoint', 'Access'],
    correctAnswer: 1,
    difficulty: 'easy',
    major: 'MPLB'
  },
  {
    id: '17',
    text: 'Apa itu Dropshipping dalam Bisnis Digital?',
    options: ['Menjual barang tanpa stok', 'Menjual barang di pasar', 'Memproduksi barang sendiri', 'Mengirim barang lewat udara'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'BD'
  },
  {
    id: '18',
    text: 'SEO adalah singkatan dari...',
    options: ['Search Engine Optimization', 'Social Engine Office', 'System Electronic Online', 'Service Entry Order'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'BD'
  },
  {
    id: '19',
    text: 'Manakah yang termasuk hardware output?',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Scanner'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'TKJ'
  },
  {
    id: '20',
    text: 'RAM adalah singkatan dari...',
    options: ['Read Access Memory', 'Random Access Memory', 'Ready Active Member', 'Run Access Module'],
    correctAnswer: 1,
    difficulty: 'easy',
    major: 'TKJ'
  },
  {
    id: '21',
    text: 'Warna RGB singkatan dari...',
    options: ['Red Green Blue', 'Red Gray Black', 'Rose Gold Blue', 'Red Gold Brown'],
    correctAnswer: 0,
    difficulty: 'easy',
    major: 'DKV'
  },
  {
    id: '22',
    text: 'Logo yang hanya berupa teks disebut...',
    options: ['Logogram', 'Icon', 'Logotype', 'Pictogram'],
    correctAnswer: 2,
    difficulty: 'hard',
    major: 'DKV'
  },
  {
    id: '23',
    text: 'Pihak yang memiliki perusahaan disebut...',
    options: ['Karyawan', 'Manajer', 'Investor/Pemilik', 'Suppier'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'AK'
  },
  {
    id: '24',
    text: 'Debit dan Kredit harus selalu...',
    options: ['Besar Debit', 'Besar Kredit', 'Balance/Seimbang', 'Bebas'],
    correctAnswer: 2,
    difficulty: 'easy',
    major: 'AK'
  },
  {
    id: '25',
    text: 'Lensa yang jangkauan sudut pandangnya lebar adalah...',
    options: ['Tele', 'Wide', 'Macro', 'Prime'],
    correctAnswer: 1,
    difficulty: 'hard',
    major: 'BC'
  },
  {
    id: '26',
    text: 'Dalam radio, VO singkatan dari...',
    options: ['Video Only', 'Voice Over', 'Value Office', 'Volume Output'],
    correctAnswer: 1,
    difficulty: 'easy',
    major: 'BC'
  },
  {
    id: '27',
    text: 'Arsip yang masih sering digunakan disebut...',
    options: ['Arsip Aktif', 'Arsip Inaktif', 'Arsip Statis', 'Arsip Vital'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'MPLB'
  },
  {
    id: '28',
    text: 'Kepanjangan dari KPI adalah...',
    options: ['Key Performance Indicator', 'Key Point Interest', 'Knowledge Point Information', 'Known Power Index'],
    correctAnswer: 0,
    difficulty: 'hard',
    major: 'BD'
  },
  {
    id: '29',
    text: 'Pemasaran produk melalui media sosial disebut...',
    options: ['Offline Marketing', 'Social Media Marketing', 'Direct Selling', 'Retail'],
    correctAnswer: 1,
    difficulty: 'easy',
    major: 'BD'
  },
  {
    id: '30',
    text: 'KKM singkatan dari...',
    options: ['Kriteria Kelulusan Minimal', 'Kondisi Kerja Mandiri', 'Kurikulum Kerja Merdeka', 'Kriteria Ketuntasan Minimal'],
    correctAnswer: 3,
    difficulty: 'easy',
    major: 'GENERAL'
  }
];
