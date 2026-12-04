import {
  Dumbbell,
  Eye,
  Flame,
  Handshake,
  HeartPulse,
  Target,
  Users,
  Wallet,
  Wind,
} from 'lucide-react'

import gym1 from '../assets/images/gym-1.jpeg'
import gym2 from '../assets/images/gym-2.jpeg'
import gym3 from '../assets/images/gym-3.jpeg'
import gym4 from '../assets/images/gym-4.jpeg'
import gym5 from '../assets/images/gym-5.jpeg'
import gym6 from '../assets/images/gym-6.jpeg'
import gym7 from '../assets/images/gym-7.jpeg'
import locationPhoto from '../assets/images/lokasi-1.jpeg'
import exterior from '../assets/images/raider-gym.png'
import gymTour from '../assets/media/gym-tour.mp4'

export const images = {
  exterior,
  location: locationPhoto,
  gym1,
  gym2,
  gym3,
  gym4,
  gym5,
  gym6,
  gym7,
  gymTour,
}

export const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Contact', to: '/contact' },
  { label: 'Peta', to: '/peta' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
]

const mapQuery = encodeURIComponent('YONIF R 323 Buaya Putih Kostrad')

export const site = {
  name: 'RAIDER',
  fullName: 'RAIDER Gym',
  tagline: 'Latihan serius. Suasana bersahabat.',
  description:
    'RAIDER adalah gym lokal dengan peralatan lengkap, ruang latihan yang nyaman, dan komunitas yang mendukung siapa pun yang ingin mulai bergerak.',

  whatsapp: '6281200000000',
  whatsappDisplay: '+62 812-0000-0000',
  phone: '0264-000000',
  phoneDisplay: '(0264) 000-000',
  email: 'hello@raidergym.id',
  instagramHandle: '@raidergym',
  instagramUrl: 'https://instagram.com/raidergym',

  address: 'Jl. Contoh Raya No. 00, Kota Anda',
  addressNote:
    'Alamat contoh — perbarui dengan lokasi asli RAIDER Gym di src/data/site.js.',
  landmark: 'Patokan: gerbang Yonif R 323 / Buaya Putih Kostrad',
  mapQuery: 'YONIF R 323 Buaya Putih Kostrad',
  mapEmbedUrl: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,

  hours: [
    { day: 'Senin – Jumat', time: '06.00 – 22.00' },
    { day: 'Sabtu', time: '06.00 – 21.00' },
    { day: 'Minggu', time: '07.00 – 20.00' },
    { day: 'Hari libur nasional', time: '08.00 – 20.00' },
  ],
}

export const stats = [
  { value: '30+', label: 'Peralatan latihan' },
  { value: '7', label: 'Hari buka / minggu' },
  { value: '06–22', label: 'Jam operasional' },
  { value: 'All', label: 'Level pengalaman' },
]

export const whyChoose = [
  {
    icon: Dumbbell,
    title: 'Peralatan Lengkap',
    description:
      'Mesin strength, free weights, hingga cardio tersedia dalam satu ruang. Tidak perlu berpindah tempat untuk melatih seluruh tubuh.',
  },
  {
    icon: Wind,
    title: 'Lingkungan Nyaman',
    description:
      'Ruang ber-AC, pencahayaan cukup, dan area latihan yang bersih. Fokus latihan tanpa distraksi yang tidak perlu.',
  },
  {
    icon: Wallet,
    title: 'Harga Terjangkau',
    description:
      'Pilihan membership harian, bulanan, dan tahunan dengan harga yang wajar untuk gym lokal berkualitas.',
  },
  {
    icon: Users,
    title: 'Suasana Mendukung',
    description:
      'Komunitas yang ramah untuk pemula maupun yang sudah berpengalaman. Tidak ada intimidasi, hanya kemajuan bersama.',
  },
]

export const memberships = [
  {
    name: 'Harian',
    price: '10.000',
    period: '/ hari',
    description: 'Coba dulu, rasakan suasananya.',
    features: [
      'Akses seluruh area latihan',
      'Locker & ruang ganti',
      'Tanpa komitmen',
      'Konsultasi singkat di resepsionis',
    ],
    highlighted: false,
  },
  {
    name: 'Bulanan',
    price: '300.000',
    period: '/ bulan',
    description: 'Pilihan tepat untuk rutinitas baru.',
    features: [
      'Akses seluruh area latihan',
      '1 sesi konsultasi personal trainer',
      'Panduan program latihan pemula',
      'Locker & shower',
    ],
    highlighted: true,
    badge: 'Paling Populer',
  },
  {
    name: 'Tahunan',
    price: '3.650.000',
    period: '/ tahun',
    description: 'Komitmen penuh, hasil maksimal.',
    features: [
      'Semua benefit paket bulanan',
      '4 sesi personal trainer',
      'Prioritas jadwal konsultasi',
      'Lebih hemat dibanding bayar bulanan',
    ],
    highlighted: false,
  },
]

export const testimonials = [
  {
    name: 'Rangga P.',
    initial: 'RP',
    role: 'Member · Data demo',
    quote:
      'Tempatnya bersih dan alatnya lengkap. Sebagai pemula, saya tetap merasa nyaman karena suasananya tidak intimidatif.',
    rating: 5,
  },
  {
    name: 'Nadia S.',
    initial: 'NS',
    role: 'Member · Data demo',
    quote:
      'Harga bulanannya masuk akal untuk fasilitas yang didapat. Jam bukanya fleksibel, jadi bisa latihan sebelum atau sesudah kerja.',
    rating: 5,
  },
  {
    name: 'Yoga A.',
    initial: 'YA',
    role: 'Member · Data demo',
    quote:
      'Yang bikin betah itu komunitasnya. Sering dapat tips latihan dari member lain dan trainer-nya responsif.',
    rating: 5,
  },
]

export const faqs = [
  {
    question: 'Apakah pemula bisa bergabung?',
    answer:
      'Tentu. Sebagian besar member RAIDER memulai dari nol. Anda bisa berkonsultasi dengan trainer untuk mendapatkan panduan gerakan dasar, program latihan yang sesuai, dan pengaturan beban yang aman.',
  },
  {
    question: 'Apa saja yang perlu dibawa saat latihan?',
    answer:
      'Cukup pakaian olahraga, sepatu, handuk pribadi, dan botol minum. Locker tersedia untuk menyimpan barang bawaan. Untuk sesi pertama, datang 10–15 menit lebih awal agar bisa beradaptasi dengan area latihan.',
  },
  {
    question: 'Bagaimana cara mendaftar?',
    answer:
      'Daftar langsung di resepsionis atau hubungi kami melalui WhatsApp. Tim RAIDER akan menjelaskan pilihan paket, fasilitas, dan jadwal kunjungan sebelum Anda memutuskan.',
  },
  {
    question: 'Bagaimana sistem membership?',
    answer:
      'Tersedia paket harian, bulanan, dan tahunan. Paket dihitung sejak tanggal aktivasi dan dapat diperpanjang sebelum masa berlaku berakhir. Detail serta promo terbaru dapat ditanyakan langsung ke tim kami.',
  },
  {
    question: 'Apakah tersedia personal trainer?',
    answer:
      'Ya. Personal trainer tersedia untuk sesi satu-on-satu maupun konsultasi singkat. Sesi dapat dipesan terpisah atau sudah termasuk dalam paket tertentu. Sampaikan tujuan latihan Anda agar program dapat disusun lebih tepat.',
  },
]

export const facilities = [
  {
    title: 'Weight Training Area',
    category: 'Strength',
    description:
      'Area utama untuk latihan beban dengan barbell, bench press, squat rack, dan platform yang mendukung gerakan compound.',
    image: gym1,
    icon: Dumbbell,
  },
  {
    title: 'Cardio Equipment',
    category: 'Cardio',
    description:
      'Treadmill, elliptical, dan sepeda statis untuk latihan kardio, pemanasan, maupun sesi pembakaran kalori.',
    image: gym5,
    icon: HeartPulse,
  },
  {
    title: 'Dumbbell & Free Weights',
    category: 'Strength',
    description:
      'Rak dumbbell dengan variasi beban serta area free weights untuk melatih keseimbangan dan stabilisasi otot.',
    image: gym3,
    icon: Dumbbell,
  },
  {
    title: 'Strength Training Machines',
    category: 'Strength',
    description:
      'Mesin latihan terisolasi untuk dada, punggung, kaki, dan bahu. Cocok untuk pemula yang ingin memahami pola gerakan.',
    image: gym4,
    icon: Target,
  },
  {
    title: 'Cable & Functional Area',
    category: 'Functional',
    description:
      'Cable crossover dan ruang gerak bebas untuk latihan fungsional, core, serta variasi gerakan dengan rentang lebih luas.',
    image: gym7,
    icon: Flame,
  },
  {
    title: 'Ruang Latihan Utama',
    category: 'Area',
    description:
      'Lantai luas dengan sirkulasi udara yang baik, pencahayaan terang, dan cermin besar untuk membantu memperbaiki postur.',
    image: gym2,
    icon: Eye,
  },
]

export const supportingFacilities = [
  'Locker & ruang ganti',
  'Shower',
  'AC & ventilasi',
  'Area parkir',
  'Air minum',
  'Wi-Fi',
]

export const gallery = [
  { image: gym1, caption: 'Area free weights', span: 'tall' },
  { image: gym5, caption: 'Mesin kardio', span: 'normal' },
  { image: gym6, caption: 'Mesin strength', span: 'normal' },
  { image: gym7, caption: 'Cable & functional', span: 'wide' },
  { image: gym3, caption: 'Sudut latihan', span: 'normal' },
  { image: gym2, caption: 'Lantai latihan utama', span: 'normal' },
]

export const locationDetails = {
  directions: [
    {
      title: 'Mulai dari Google Maps',
      description:
        'Gunakan tombol “Buka di Google Maps” untuk menghitung rute dari posisi Anda saat ini. Rute mengikuti kondisi lalu lintas terkini.',
    },
    {
      title: 'Cari patokan gerbang',
      description:
        'Patokan yang dipakai saat ini adalah gerbang Yonif R 323 / Buaya Putih Kostrad. Gapura besar tersebut menjadi titik acuan sebelum menuju gym.',
    },
    {
      title: 'Temukan papan nama RAIDER',
      description:
        'Cari papan nama RAIDER GYM di bagian depan bangunan. Area gym berada di sekitar patokan tersebut dan mudah terlihat dari jalan.',
    },
    {
      title: 'Parkir dan masuk',
      description:
        'Area parkir tersedia di depan gym. Masuk melalui pintu utama, lalu hubungi resepsionis jika ini kunjungan pertama Anda.',
    },
  ],
  arrivalTips: [
    'Datang 10–15 menit lebih awal pada kunjungan pertama.',
    'Bawa handuk, botol minum, dan sepatu olahraga.',
    'Hubungi WhatsApp sebelum datang jika ingin dijadwalkan tur singkat.',
    'Jam operasional dapat berubah pada hari libur nasional.',
  ],
  note:
    'Alamat, koordinat, dan petunjuk arah pada halaman ini masih berupa placeholder. Perbarui melalui src/data/site.js setelah lokasi resmi ditetapkan.',
}

export const aboutStory = {
  paragraphs: [
    'RAIDER bermula dari satu pengamatan sederhana: banyak orang ingin mulai berolahraga, tetapi ragu masuk ke gym karena merasa belum cukup siap. Kami ingin membangun tempat yang menghapus rasa ragu itu.',
    'Dari situ, RAIDER tumbuh sebagai gym lokal yang menekankan tiga hal—peralatan yang lengkap dan terawat, ruang latihan yang bersih dan nyaman, serta suasana yang bersahabat bagi pemula maupun member berpengalaman.',
    'Kami percaya hasil tidak datang dari program yang rumit, melainkan dari kebiasaan yang bisa dijalani. Karena itu setiap keputusan, mulai dari tata letak alat hingga pilihan paket, dibuat agar latihan terasa lebih mudah dimulai dan dipertahankan.',
  ],
  quote: 'Latihan serius tidak harus terasa menakutkan.',
  quoteNote: 'Prinsip yang kami pegang sejak hari pertama.',
}

export const values = [
  {
    icon: Flame,
    title: 'Disiplin',
    description:
      'Kemajuan tidak datang dari satu sesi yang berat, tetapi dari kebiasaan yang dijalankan konsisten.',
  },
  {
    icon: Target,
    title: 'Konsistensi',
    description:
      'Kami membantu member membangun ritme latihan yang realistis dan bisa dipertahankan jangka panjang.',
  },
  {
    icon: Handshake,
    title: 'Respek',
    description:
      'Semua orang berhak merasa nyaman di ruang latihan, apa pun level pengalaman dan bentuk tubuhnya.',
  },
  {
    icon: Users,
    title: 'Komunitas',
    description:
      'RAIDER tumbuh bersama membernya. Saling mendukung, berbagi pengalaman, dan merayakan kemajuan kecil.',
  },
]

export const visionMission = {
  vision:
    'Menjadi gym lokal yang dipercaya sebagai tempat pertama—dan tempat kembali—untuk membangun gaya hidup aktif.',
  missions: [
    'Menyediakan peralatan latihan yang lengkap dan terawat untuk semua level.',
    'Menjaga suasana gym yang bersih, aman, dan ramah bagi pemula.',
    'Menawarkan harga membership yang masuk akal tanpa mengorbankan kualitas.',
    'Membangun komunitas yang saling mendukung dan menghargai proses setiap orang.',
  ],
  goals: [
    {
      title: 'Aksesibel',
      description:
        'Membuat latihan terasa dekat dan mungkin dijalani oleh siapa pun, bukan hanya segelintir orang.',
    },
    {
      title: 'Berkelanjutan',
      description:
        'Membangun kebiasaan sehat yang tidak berhenti setelah semangat awal memudar.',
    },
    {
      title: 'Terpercaya',
      description:
        'Menjadi tempat yang dikenal karena peralatan terawat, pengelolaan rapi, dan pelayanan yang jelas.',
    },
  ],
}
