export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'build' | 'design' | 'renovation' | 'permit';
}

export interface PortfolioWork {
  id: string;
  title: string;
  category: string;
  location: string;
  specLabel: string;
  image: string;
  alt: string;
  description: string;
}

export interface ConstructionProject {
  no: number;
  company: string;
  location: string;
  field: string;
  period: string;
  activity: string;
  value: string;
}

export interface PbgProject {
  no: number;
  client: string;
  location: string;
  field: string;
  period: string;
  activity: string;
  notes: string;
}

export interface FleetAsset {
  code: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const COMPANY_INFO = {
  name: 'CV. Arthamas Graha',
  tagline: 'Kontraktor Perdagangan dan Jasa',
  logo: '/assets/logo-ag.png',
  address: 'Jl. Gerilya No. 08, Kel. Teluk, Kec. Purwokerto Selatan, Kab. Banyumas',
  email: 'arthamasgraha18@gmail.com',
  phoneDisplay: '0857-4109-6008',
  phoneRaw: '085741096008',
  whatsappUrl: 'https://wa.me/6285741096008',
  instagram: '@cv_arthamasgraha',
  instagramUrl: 'https://www.instagram.com/cv_arthamasgraha/',
  facebook: 'Arthamas Graha Property',
  facebookUrl: 'https://web.facebook.com/muhghufron.property.1',
  serviceArea: 'Banyumas, Purbalingga, Banjarnegara, Cilacap, Bumiayu & Jawa Tengah',
  establishedYear: '2018',
};

export const HERO_STATS = [
  { value: '2018', label: 'BERPENGALAMAN SEJAK' },
  { value: '50+ Unit', label: 'PROYEK & PERIZINAN PBG' },
  { value: '100%', label: 'AKAD SYARI’AH & AMANAH' },
];

export const ABOUT_CONTENT = {
  headline: 'Dedikasi, pengalaman, dan ketepatan konstruksi.',
  paragraphs: [
    'CV. Arthamas Graha bergerak di bidang Pengadaan & Jasa Konstruksi, melayani pembangunan serta renovasi berbasis prinsip syari’ah yang transparan dan bebas riba di Jawa Tengah—khususnya Banyumas, Purbalingga, Banjarnegara, dan Bumiayu.',
    'Berbadan hukum Perseroan Komanditer dengan Dewan Komisaris, Dewan Direksi, dan Team Penasehat, operasional kami ditunjang tenaga ahli multidisipliner (Sipil, Arsitektur, Planologi, Mekanikal Elektrikal, Ekonomi) bersama tim teknisi, drafter, dan pengawas proyek yang berdedikasi pada proyek pemerintah maupun swasta.',
  ],
  officeImage: '/assets/pdf/office_meeting_clean.jpg',
  officeImageAlt: 'Konsultasi proyek bersama tim manajemen CV. Arthamas Graha',
  commitmentImage: '/assets/pdf/komitmen_banner.jpg',
  commitmentImageAlt: 'Komitmen CV. Arthamas Graha terus membangun',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'bangun-dari-nol',
    title: 'Bangun Rumah dari Nol',
    description:
      'Punya lahan kosong? Kami siap membantu mewujudkan hunian idaman Anda dari perencanaan hingga serah terima tanpa riba.',
    iconKey: 'build',
  },
  {
    id: 'desain-eksterior-interior',
    title: 'Desain Eksterior & Interior',
    description:
      'Rancangan arsitektur 2D/3D yang selaras dengan kebutuhan, estetika modern, serta gaya hidup keluarga Anda.',
    iconKey: 'design',
  },
  {
    id: 'renovasi-rumah',
    title: 'Renovasi Rumah & Bangunan',
    description:
      'Layanan pembaruan struktur maupun tampilan hunian agar kembali nyaman, kokoh, dan sesuai rencana anggaran.',
    iconKey: 'renovation',
  },
  {
    id: 'konsultan-pbg-slf',
    title: 'Konsultan PBG / SLF & Perijinan',
    description:
      'Pengurusan dokumen perijinan pembangunan rumah, kawasan perumahan, kos, gudang, hingga komersial di Indonesia.',
    iconKey: 'permit',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'diamond-kost',
    title: 'Diamond Kost 2 Lantai',
    category: 'Rumah Kos 2 Lantai',
    location: 'Purwokerto',
    specLabel: 'Purwokerto · Rp 840 Juta',
    image: '/assets/pdf/diamond_kost.jpg',
    alt: 'Pembangunan Rumah Kos 2 Lantai Diamond Kost di Purwokerto',
    description:
      'Pembangunan penuh gedung rumah kos 2 lantai dengan tata ruang efisien, fasad modern, serta pengurusan PBG.',
  },
  {
    id: 'g-residence',
    title: 'G Residence — Desain Kos',
    category: 'Desain Arsitektur',
    location: 'Jawa Tengah',
    specLabel: 'Desain 2 Lantai · Eksterior',
    image: '/assets/pdf/img_97_1280x720.jpg',
    alt: 'Contoh Desain Kos-Kosan G Residence oleh CV. Arthamas Graha',
    description:
      'Konsep desain eksterior & tata kawasan hunian kos 2 lantai lengkap dengan area parkir, akses gerbang, dan fasad batu alam.',
  },
  {
    id: 'rumah-2-lantai',
    title: 'Hunian Pribadi 2 Lantai',
    category: 'Rumah Tinggal',
    location: 'Purwokerto',
    specLabel: '2 Lantai · Kanopi & Carport',
    image: '/assets/pdf/rumah_2_lantai.jpg',
    alt: 'Pembangunan Rumah Tinggal 2 Lantai modern oleh CV. Arthamas Graha',
    description:
      'Pembangunan rumah tinggal 2 lantai bergaya klasik modern dengan carport luas, pagar panel berornamen, dan balkon lantai atas.',
  },
  {
    id: 'pengembangan-perumahan',
    title: 'Kawasan Perumahan & Kantor',
    category: 'Perumahan',
    location: 'Kab. Banyumas',
    specLabel: 'Type 52 & 90 · Paving Blok',
    image: '/assets/pdf/img_94_1080x481.jpg',
    alt: 'Pembangunan kawasan perumahan dan kantor pemasaran oleh CV. Arthamas Graha',
    description:
      'Pengembangan unit rumah tipe 52 & tipe 90 di kawasan Griya Purnama dan Bukit Nirwana lengkap dengan infrastruktur jalan paving.',
  },
];

export const CONSTRUCTION_PROJECTS: ConstructionProject[] = [
  {
    no: 1,
    company: 'CV. Arthamas Graha',
    location: 'Sokaraja, Purwokerto',
    field: 'Rumah Tinggal',
    period: '2021',
    activity: 'Pembangunan Rumah Tinggal Pribadi',
    value: 'Rp 230.000.000',
  },
  {
    no: 2,
    company: 'CV. Arthamas Graha',
    location: 'Purwokerto',
    field: 'Rumah Kos 2 Lantai',
    period: '2021',
    activity: 'Pembangunan Rumah Kos-Kosan 2 Lantai',
    value: 'Rp 840.000.000',
  },
  {
    no: 3,
    company: 'CV. Arthamas Graha',
    location: 'Toyareja, Purbalingga',
    field: 'Rumah Tinggal',
    period: '2022',
    activity: 'Pembangunan Rumah Tinggal Type 210',
    value: 'Rp 720.000.000',
  },
  {
    no: 4,
    company: 'CV. Arthamas Graha',
    location: 'Purwokerto',
    field: 'Perumahan',
    period: '2023',
    activity: 'Pembangunan Rumah Type 52 Perum Griya Purnama',
    value: 'Rp 160.000.000',
  },
  {
    no: 5,
    company: 'CV. Arthamas Graha',
    location: 'Purwokerto',
    field: 'Perumahan',
    period: '2022',
    activity: 'Pembangunan Rumah Type 90 Perum Bukit Nirwana',
    value: 'Rp 270.000.000',
  },
  {
    no: 6,
    company: 'CV. Arthamas Graha',
    location: 'Purwokerto',
    field: 'Rumah Tinggal',
    period: '2019',
    activity: 'Pembangunan Rumah Tinggal Pribadi',
    value: 'Rp 189.000.000',
  },
];

export const PBG_PROJECTS: PbgProject[] = [
  {
    no: 1,
    client: 'Kawasan Perumahan',
    location: 'Kedung Wringin, Patikraja, Banyumas',
    field: 'Perizinan Perumahan',
    period: '2022',
    activity: 'Ijin Perumahan Bukit Nirwana',
    notes: '21 unit',
  },
  {
    no: 2,
    client: 'Kawasan Perumahan',
    location: 'Karang Klesem, Purwokerto Selatan, Banyumas',
    field: 'Perizinan Perumahan',
    period: '2023',
    activity: 'Perijinan Perumahan Griya Purnama Purwokerto',
    notes: '16 unit',
  },
  {
    no: 3,
    client: 'Hunian Pribadi',
    location: 'Karang Pucung',
    field: 'PBG Rumah Tinggal 2 Lt',
    period: '2023',
    activity: 'Ijin PBG Rumah Tinggal 2 Lantai',
    notes: '2 unit',
  },
  {
    no: 4,
    client: 'Properti Kos',
    location: 'Purwokerto',
    field: 'PBG Rumah Kos',
    period: '2023',
    activity: 'Ijin PBG Rumah Kos 2 Lantai',
    notes: '1 unit',
  },
  {
    no: 5,
    client: 'Fasilitas Gudang',
    location: 'Purwokerto',
    field: 'PBG Gudang',
    period: '2023',
    activity: 'PBG Gudang Pertanian',
    notes: '1 unit',
  },
  {
    no: 6,
    client: 'Properti Usaha',
    location: 'Banjarnegara',
    field: 'PBG Rumah Makan',
    period: '2023',
    activity: 'PBG Rumah dan Warung Makan',
    notes: '1 unit',
  },
];

export const FLEET_ASSETS: FleetAsset[] = [
  {
    code: 'A',
    name: 'Toyota Dina',
    role: 'Angkutan material curah & mobilisasi proyek skala besar',
    image: '/assets/pdf/img_90_282x178.jpg',
    alt: 'Toyota Dina milik CV. Arthamas Graha',
  },
  {
    code: 'B',
    name: 'Pick Up Carry',
    role: 'Distribusi cepat perlengkapan lapangan & logistik harian',
    image: '/assets/pdf/img_91_620x465.jpg',
    alt: 'Pick Up Carry milik CV. Arthamas Graha',
  },
  {
    code: 'C',
    name: 'Beton Molen',
    role: 'Pencampuran adukan beton struktural yang konsisten di lokasi',
    image: '/assets/pdf/img_92_472x472.jpg',
    alt: 'Beton Molen sarana kerja CV. Arthamas Graha',
  },
];

export const VISION_MISSION = {
  vision:
    'Menjadi perusahaan Developer, Property Consultant & Investment ber-Standar Nasional Indonesia (SNI) yang mampu berkompetisi di pasar global, menjadi yang terbaik di bidang perumahan, produktif, berorientasi ke depan, serta berasas kekeluargaan dengan profesionalisme kerja tinggi.',
  missions: [
    'Menghasilkan produk berkualitas, aman, dan sehat dengan mengutamakan konsep Green Home Environment.',
    'Menciptakan sistem operasional yang efisien (low cost operations).',
    'Memberikan nilai tambah dan profit berkelanjutan kepada shareholder dan stakeholder.',
    'Memperhatikan kesejahteraan serta pengembangan kompetensi karyawan.',
    'Berpartisipasi aktif dalam usaha untuk kesejahteraan masyarakat sekitar.',
  ],
  organization: [
    { role: 'Dewan Komisaris', detail: 'Menetapkan kebijaksanaan umum serta arah strategis perusahaan.' },
    { role: 'Dewan Direksi', detail: 'Memimpin seluruh kegiatan unit perusahaan dan pelaksanaan proyek.' },
    { role: 'Team Penasehat & Tenaga Ahli', detail: 'Disiplin ilmu Sipil, Arsitektur, Planologi, Mekanikal Elektrikal, Ekonomi, serta tim pengawas dan drafter.' },
  ],
};
