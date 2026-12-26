export type ProductCategory = 'rdp' | 'vps' | 'game' | 'panel';

export type BillingCycle = 'monthly' | 'annual';

export interface HostingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  cpu: string;
  ram: string;
  storage: string;
  bandwidth: string;
  popular?: boolean;
}

export interface ProductItem {
  id: ProductCategory;
  name: string;
  shortDesc: string;
  startingPrice: number;
  periodLabel: string;
  fullDesc: string;
  regionOptions: string[];
  environmentLabel: string;
  environmentOptions: string[];
  plans: HostingPlan[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'rdp',
    name: 'RDP Windows',
    shortDesc: 'Remote Desktop Protocol dengan performa tinggi.',
    startingPrice: 50000,
    periodLabel: '/ bulan',
    fullDesc:
      'Akses desktop Windows penuh 24/7 dengan SSD NVMe, koneksi gigabit stabil, dan hak administrator penuh untuk kebutuhan otomasi maupun pekerjaan remote.',
    regionOptions: ['Singapore (SG-1)', 'Jakarta (ID-1)', 'Japan (JP-1)'],
    environmentLabel: 'Sistem Operasi',
    environmentOptions: [
      'Windows Server 2022',
      'Windows Server 2019',
      'Windows 10 Pro',
    ],
    plans: [
      {
        id: 'rdp-starter',
        name: 'RDP Starter',
        monthlyPrice: 50000,
        cpu: '2 vCPU',
        ram: '4 GB RAM',
        storage: '60 GB NVMe',
        bandwidth: 'Unlimited',
      },
      {
        id: 'rdp-pro',
        name: 'RDP Pro',
        monthlyPrice: 95000,
        cpu: '4 vCPU',
        ram: '8 GB RAM',
        storage: '100 GB NVMe',
        bandwidth: 'Unlimited',
        popular: true,
      },
      {
        id: 'rdp-ultra',
        name: 'RDP Ultra',
        monthlyPrice: 175000,
        cpu: '8 vCPU',
        ram: '16 GB RAM',
        storage: '160 GB NVMe',
        bandwidth: 'Unlimited',
      },
    ],
  },
  {
    id: 'vps',
    name: 'VPS',
    shortDesc: 'Virtual Private Server dengan resource dedicated.',
    startingPrice: 75000,
    periodLabel: '/ bulan',
    fullDesc:
      'Server virtual berbasis KVM dengan CPU dan RAM terisolasi, akses root penuh, serta proteksi DDoS aktif untuk website, API, bot, dan aplikasi produksi.',
    regionOptions: ['Singapore (SG-1)', 'Jakarta (ID-1)', 'Germany (DE-1)'],
    environmentLabel: 'Image OS',
    environmentOptions: ['Ubuntu 24.04 LTS', 'Debian 12', 'AlmaLinux 9'],
    plans: [
      {
        id: 'vps-basic',
        name: 'VPS Basic',
        monthlyPrice: 75000,
        cpu: '2 vCPU KVM',
        ram: '4 GB DDR5',
        storage: '50 GB NVMe',
        bandwidth: '2 TB / bln',
      },
      {
        id: 'vps-power',
        name: 'VPS Power',
        monthlyPrice: 145000,
        cpu: '4 vCPU KVM',
        ram: '8 GB DDR5',
        storage: '100 GB NVMe',
        bandwidth: '4 TB / bln',
        popular: true,
      },
      {
        id: 'vps-enterprise',
        name: 'VPS Scale',
        monthlyPrice: 280000,
        cpu: '6 vCPU KVM',
        ram: '16 GB DDR5',
        storage: '200 GB NVMe',
        bandwidth: '8 TB / bln',
      },
    ],
  },
  {
    id: 'game',
    name: 'Game Hosting',
    shortDesc: 'Hosting untuk game favoritmu dengan ping rendah.',
    startingPrice: 30000,
    periodLabel: '/ bulan',
    fullDesc:
      'Server game berlatensi rendah dengan routing khusus Asia Tenggara, instalasi mod satu klik, backup otomatis, dan panel Pterodactyl responsif.',
    regionOptions: ['Singapore (Low Ping)', 'Jakarta (ID Gaming)'],
    environmentLabel: 'Pilih Game',
    environmentOptions: ['Minecraft Paper/Forge', 'SA-MP / FiveM', 'Terraria / Valheim'],
    plans: [
      {
        id: 'game-squad',
        name: 'Game Squad',
        monthlyPrice: 30000,
        cpu: '2 vCPU Ryzen',
        ram: '2 GB DDR5',
        storage: '25 GB NVMe',
        bandwidth: 'Unmetered',
      },
      {
        id: 'game-guild',
        name: 'Game Guild',
        monthlyPrice: 65000,
        cpu: '3 vCPU Ryzen',
        ram: '4 GB DDR5',
        storage: '50 GB NVMe',
        bandwidth: 'Unmetered',
        popular: true,
      },
      {
        id: 'game-realm',
        name: 'Game Realm',
        monthlyPrice: 120000,
        cpu: '4 vCPU Ryzen',
        ram: '8 GB DDR5',
        storage: '90 GB NVMe',
        bandwidth: 'Unmetered',
      },
    ],
  },
  {
    id: 'panel',
    name: 'Panel & Tools',
    shortDesc: 'Kelola server lebih mudah dengan panel modern.',
    startingPrice: 10000,
    periodLabel: '/ bulan',
    fullDesc:
      'Beragam lisensi panel, bot runner Node.js/Python, serta utilitas monitoring praktis untuk mengelola seluruh infrastruktur hosting Anda dari satu dashboard.',
    regionOptions: ['Singapore (SG-1)', 'Jakarta (ID-1)'],
    environmentLabel: 'Jenis Layanan',
    environmentOptions: ['Pterodactyl Panel', 'Bot Hosting Node.js', 'Bot Hosting Python'],
    plans: [
      {
        id: 'panel-mini',
        name: 'Panel Mini',
        monthlyPrice: 10000,
        cpu: '1 vCPU',
        ram: '1 GB RAM',
        storage: '10 GB NVMe',
        bandwidth: 'Unlimited',
      },
      {
        id: 'panel-plus',
        name: 'Panel Plus',
        monthlyPrice: 25000,
        cpu: '2 vCPU',
        ram: '2 GB RAM',
        storage: '25 GB NVMe',
        bandwidth: 'Unlimited',
        popular: true,
      },
      {
        id: 'panel-reseller',
        name: 'Panel Reseller',
        monthlyPrice: 55000,
        cpu: '4 vCPU',
        ram: '6 GB RAM',
        storage: '60 GB NVMe',
        bandwidth: 'Unlimited',
      },
    ],
  },
];

export const HERO_CHECKLIST = [
  'Server Super Cepat',
  'Uptime 99.9%',
  'Support 24/7',
  'Harga Terjangkau',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Andi Pratama',
    role: 'Pemilik Komunitas Minecraft',
    rating: 5,
    quote:
      'Pelayanan sangat cepat dan servernya stabil. Rell Store memang top!',
  },
  {
    id: 't2',
    name: 'Nadia Kusuma',
    role: 'Web Developer Freelance',
    rating: 5,
    quote:
      'Migrasi VPS ke Rell Store cuma butuh 15 menit. Uptime terjaga dan respon tim support ramah banget.',
  },
  {
    id: 't3',
    name: 'Rizky Mahendra',
    role: 'Admin Bot & Digital Agency',
    rating: 5,
    quote:
      'Harga bersahabat tapi performa RDP Windows-nya kencang untuk kerja harian tanpa lag.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Berapa lama proses aktivasi RDP, VPS, atau Game Hosting?',
    answer:
      'Seluruh layanan diproses secara otomatis begitu pembayaran terkonfirmasi. Rata-rata server aktif dalam 2 hingga 5 menit dan kredensial langsung dikirimkan ke akun Anda.',
  },
  {
    id: 'faq-2',
    question: 'Di mana lokasi data center yang tersedia?',
    answer:
      'Kami menyediakan pilihan server berlatensi rendah di Jakarta (ID), Singapore (SG), Tokyo (JP), dan Frankfurt (DE) dengan dukungan routing khusus Asia Tenggara.',
  },
  {
    id: 'faq-3',
    question: 'Metode pembayaran apa saja yang didukung?',
    answer:
      'Anda dapat membayar melalui QRIS, transfer bank (BCA, Mandiri, BRI, BNI), serta e-wallet populer seperti DANA, OVO, GoPay, dan ShopeePay.',
  },
  {
    id: 'faq-4',
    question: 'Apakah saya bisa upgrade paket di tengah masa aktif?',
    answer:
      'Bisa. Anda dapat menaikkan spesifikasi CPU, RAM, atau penyimpanan kapan saja tanpa kehilangan data, cukup membayar selisih harga prorata bulan berjalan.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana jika server mengalami kendala di luar jam kerja?',
    answer:
      'Tim teknis Rell Store siaga 24 jam sehari melalui Discord, WhatsApp, dan Telegram untuk membantu troubleshooting, reinstall OS, maupun pemulihan backup.',
  },
];

export const ANNUAL_DISCOUNT_RATE = 0.15;
