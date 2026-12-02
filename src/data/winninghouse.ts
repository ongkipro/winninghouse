import { BRAND_ASSETS, type ImageAsset } from './assets';

export interface NavItem {
  label: string;
  href: string;
}

export interface CoreValue {
  index: string;
  title: string;
  enTitle: string;
  description: string;
  operationalProof: string;
  metricHighlight: string;
}

export interface ProblemSolutionRow {
  number: string;
  aspect: string;
  problem: string;
  problemMetric: string;
  solutionTitle: string;
  solutionDetail: string;
  impact: string;
  impactMetric: string;
}

export interface OperationalStage {
  step: string;
  code: string;
  title: string;
  slaTag: string;
  costTag: string;
  summary: string;
  bullets: string[];
  systemCheckpoints: string[];
}

export interface CostComparisonRow {
  no: string;
  component: string;
  inHouseEstimate: string;
  otherEstimate: string;
  otherStatus: string;
  winningStatus: string;
  winningRate: string;
}

export interface PackagingMaterial {
  layer: string;
  code: string;
  name: string;
  spec: string;
  description: string;
  costLabel: string;
}

export interface RegionalTransitSpec {
  region: string;
  hubAssigned: string;
  singleHubDays: string;
  dualHubDays: string;
  ongkirSavings: string;
}

export interface WarehouseHub {
  id: 'jakarta' | 'surabaya';
  code: string;
  shortName: string;
  name: string;
  cityRegion: string;
  slug: string;
  fullAddress: string;
  postalCode: string;
  googleMapsUrl: string;
  coverageAreas: string[];
  highlights: string[];
  transportAccess: string[];
  facilitySpecs: {
    label: string;
    value: string;
  }[];
  courierCutoffs: {
    service: string;
    schedule: string;
    handoverMethod: string;
  }[];
}

export interface ClientBrand {
  no: number;
  name: string;
  monogram: string;
  mainProduct: string;
  industryCategory: string;
  clusterId: 'skincare' | 'nutrition' | 'herbal' | 'fashion';
  handlingFocus: string;
  skuProfile: string;
  packagingProtocol: string;
  slaOutcome: string;
}

export interface CategoryCluster {
  id: 'skincare' | 'nutrition' | 'herbal' | 'fashion';
  label: string;
  shortLabel: string;
  headline: string;
  sopSummary: string;
  temperatureSpec: string;
  qcProtocol: string;
  packagingSpec: string;
  technicalSpecs: string[];
  image: ImageAsset;
}

export interface OnboardingStep {
  step: string;
  code: string;
  title: string;
  durationTag: string;
  ownerRole: string;
  winningHouseRole: string;
  description: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const COMPANY_PROFILE = {
  brandName: 'Winning House',
  legalEntity: 'Winning House',
  industry: 'Layanan E-Commerce Fulfillment & Manajemen Logistik Terintegrasi (End-to-End)',
  primaryDomain: 'winninghouse.id',
  legacyDomain: 'www.winning-house.com',
  taglines: [
    'Atur bisnis Anda bersama Winning House, fulfillment untuk produktivitas dan kemudahan.',
    'Rangkul Hari Bersama Winning House.',
    'All-In Price: Bersama Winning cukup membayar biaya per pack, tanpa ada biaya tambahan.',
  ],
  coreValueStatement: 'Membuang waktu dan biaya adalah epidemi. Kami hadir untuk mengatasinya.',
  closingStatement: 'Ubah waktu dan bisnis Anda menjadi momen yang lebih berharga bersama Winning House.',
  aboutParagraphs: [
    'Winning House adalah penyedia layanan fulfillment yang menawarkan solusi end-to-end bagi bisnis e-commerce di Indonesia—mulai dari penerimaan barang (inbound), penyimpanan gudang, pengelolaan inventaris real-time, pengemasan berstandar tinggi (packing), hingga pengiriman pesanan ke tangan pelanggan dan manajemen retur.',
    'Didukung oleh sistem manajemen gudang (Warehouse Management System / WMS) yang terintegrasi langsung dengan berbagai marketplace serta lokasi gudang strategis yang berdampingan dengan hub kurir utama, Winning House membantu pemilik brand mengoptimalkan efisiensi operasional, memangkas biaya logistik hingga lebih dari 50%, dan meningkatkan kepuasan pelanggan melalui pengiriman yang cepat serta akurat.',
    'Winning House berkomitmen mendukung pertumbuhan ekonomi nasional dengan memberikan kemudahan operasional bagi UMKM, local brand, dan pebisnis online agar dapat fokus sepenuhnya pada pengembangan produk, strategi pemasaran, dan scale-up bisnis.',
  ],
  vision:
    'Menjadi penyedia layanan fulfillment terdepan di Indonesia yang berbasis teknologi, efisien, dan terpercaya, serta mendukung pertumbuhan e-commerce melalui solusi logistik yang inovatif dan berkelanjutan.',
  missions: [
    {
      code: 'M-01',
      title: 'Kecepatan & Akurasi Berbasis Teknologi',
      detail: 'Menyediakan layanan fulfillment yang cepat, akurat, dan efisien melalui sistem manajemen gudang (WMS) terotomatisasi.',
    },
    {
      code: 'M-02',
      title: 'Integrasi Multi-Channel yang Fleksibel',
      detail: 'Meningkatkan kepuasan pelanggan dengan menghadirkan solusi logistik yang adaptif dan terintegrasi langsung dengan berbagai platform e-commerce.',
    },
    {
      code: 'M-03',
      title: 'Ekspansi Jaringan Hub Strategis',
      detail: 'Memperluas jaringan gudang di titik-titik logistik utama untuk mempercepat distribusi nasional dan menekan ongkos kirim bagi pembeli.',
    },
    {
      code: 'M-04',
      title: 'Keunggulan Tim Profesional',
      detail: 'Membangun sumber daya manusia yang profesional, terlatih, dan inovatif dalam menghadapi dinamika industri e-commerce.',
    },
  ],
  contact: {
    whatsappDisplay: '+62 823-1127-8861',
    whatsappE164: '6282311278861',
    whatsappNumberClean: '6282311278861',
    whatsappBaseUrl: 'https://wa.me/6282311278861',
    officePhoneDisplay: '021 - 38874009',
    officePhoneHref: 'tel:+622138874009',
    email: 'winninghouse.ubm@gmail.com',
    emailHref: 'mailto:winninghouse.ubm@gmail.com',
  },
  integratedChannels: [
    'Shopee',
    'TikTok Shop',
    'Tokopedia',
    'Lazada',
    'Shopify',
    'WooCommerce',
  ],
  couriers: [
    'JNE Express',
    'J&T Express',
    'SiCepat Ekspres',
    'SPX Express',
    'J&T Cargo',
    'Ninja Xpress',
    'ID Express',
    'GoSend & GrabExpress',
  ],
  telemetryStats: [
    { code: 'TARIF ALL-IN', value: 'Rp 3.000', unit: '/ pack', detail: 'Termasuk 4 lapis material kemasan dasar' },
    { code: 'BIAYA TETAP', value: 'Rp 0', unit: '/ CBM', detail: 'Bebas sewa gudang, inbound, opname & retur' },
    { code: 'AKURASI STOK', value: '99.9%', unit: 'WMS Barcode', detail: 'Double barcode scanning & rotasi FEFO' },
    { code: 'EFISIENSI BIAYA', value: '> 50%', unit: 'Penghematan', detail: 'Dibanding gudang mandiri & 3PL berlapis' },
  ],
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Layanan', href: '/layanan/' },
  { label: 'Harga', href: '/harga/' },
  { label: 'Gudang', href: '/gudang/' },
  { label: 'Klien', href: '/klien/' },
  { label: 'Tentang', href: '/tentang/' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Fleksibel',
    enTitle: 'Flexible',
    description:
      'Skema layanan adaptif tanpa klausul kontrak yang kaku atau kuota minimal yang memberatkan. Kapasitas ruang dan tim mengikuti ritme pertumbuhan order bisnis Anda, termasuk saat lonjakan kampanye tanggal kembar (double date) maupun flash sale.',
    operationalProof: 'Kapasitas rak dan personel packer otomatis ditingkatkan hingga 10x lipat saat kampanye 9.9, 11.11, 12.12, dan Ramadhan tanpa penalti kuota saat hari biasa.',
    metricHighlight: 'Tanpa Kontrak Kaku · Kapasitas Elastis 10x',
  },
  {
    index: '02',
    title: 'Komunikatif',
    enTitle: 'Communicative',
    description:
      'Hadir sebagai mitra dan teman diskusi bisnis Anda, bukan sekadar vendor logistik yang birokratis. Segala kebutuhan operasional, kustomisasi pengemasan, hingga penanganan komplain dapat dikomunikasikan secara transparan dan solutif.',
    operationalProof: 'Jalur komunikasi langsung dengan tim operasional gudang dan Customer Support 24/7 untuk kustomisasi unboxing, sisipan kartu, bundling mendadak, hingga klaim kurir.',
    metricHighlight: 'Support 24/7 · Diskusi Langsung Tim Operasional',
  },
  {
    index: '03',
    title: 'Tanpa Biaya Tambahan',
    enTitle: 'No Extra Cost',
    description:
      'Mengusung skema All-In Per Pack. Anda hanya membayar biaya pick & pack saat produk terjual dan dikirim—tanpa biaya sewa gudang bulanan, tanpa biaya inbound, dan tanpa tagihan tersembunyi di akhir bulan.',
    operationalProof: 'Seluruh aktivitas bongkar muat kontainer, pelabelan barcode, penyimpanan rak CBM, stock opname berkala, dan pemeriksaan paket retur (RTO) dijamin Rp 0.',
    metricHighlight: 'All-In Mulai Rp 3.000/Pack · 0 Tagihan Tersembunyi',
  },
];

export const PROBLEM_SOLUTIONS: ProblemSolutionRow[] = [
  {
    number: '01',
    aspect: 'Lokasi & Kecepatan Distribusi',
    problem:
      'Gudang jauh dari pusat sortir ekspedisi membuat paket lambat masuk ke jaringan kurir, waktu transit lama, dan ongkir mahal.',
    problemMetric: 'Transit +1–2 hari lebih lambat · Ongkir luar pulau tinggi',
    solutionTitle: 'Lokasi Dual Hub Strategis (Jakarta & Surabaya)',
    solutionDetail:
      'Berdampingan langsung dengan Hub Pusat Ekspedisi di Cakung (Jakarta Timur) dan By Pass Juanda (Sidoarjo).',
    impact:
      'Paket langsung masuk line sortir kurir tanpa transit berulang, cut-off order lebih malam, dan rating toko meningkat.',
    impactMetric: 'Direct Line Sortir · Cut-Off Malam Hari',
  },
  {
    number: '02',
    aspect: 'Pencatatan & Akurasi Stok',
    problem:
      'Pencatatan manual menyebabkan selisih stok, pembaruan data terlambat, risiko overselling (batal kirim), atau penumpukan dead stock.',
    problemMetric: 'Selisih stok 3–8% · Risiko penalti batal kirim marketplace',
    solutionTitle: 'Sistem WMS Real-Time Berbasis Barcode',
    solutionDetail:
      'Terhubung otomatis dengan Shopee, TikTok Shop, Tokopedia, Lazada, Shopify, dan WooCommerce.',
    impact:
      'Akurasi stok mendekati 100%, sinkronisasi stok otomatis lintas toko, dan pencegahan human error.',
    impactMetric: 'Akurasi ~99.9% · Sinkronisasi Multi-Toko Otomatis',
  },
  {
    number: '03',
    aspect: 'Kesiapan Tim Packing',
    problem:
      'Rekrutmen dan pengelolaan tim gudang mandiri rawan turnover tinggi, kualitas packing tidak standar, dan kewalahan saat order membludak.',
    problemMetric: 'Beban gaji tetap & lembur · Salah kirim varian saat ramai',
    solutionTitle: 'Tim Packer Profesional & Terstandarisasi SOP',
    solutionDetail:
      'Dilengkapi verifikasi double barcode scanning sebelum paket disegel dan diserahkan ke kurir.',
    impact:
      'Operasional stabil meski order naik berkali-kali lipat, packing rapi & aman, serta bebas pusing urusan SDM gudang.',
    impactMetric: 'Double Barcode Scan · Bebas Beban Gaji SDM',
  },
  {
    number: '04',
    aspect: 'Fokus & Skalabilitas (Scale-Up)',
    problem:
      'Waktu dan energi pemilik bisnis habis tersita untuk urusan kardus, lakban, hitung stok, dan komplain kurir sehingga bisnis stagnan.',
    problemMetric: '60%+ waktu owner tersita di urusan teknis gudang harian',
    solutionTitle: 'Delegasi Operasional End-to-End',
    solutionDetail:
      'Seluruh siklus logistik diserahkan ke infrastruktur, sistem WMS, dan tim profesional Winning House.',
    impact:
      'Pemilik bisnis bebas fokus 100% pada riset produk baru, branding, iklan/pemasaran, dan ekspansi omzet.',
    impactMetric: '100% Fokus Scale-Up, Riset Produk & Pemasaran',
  },
];

export const OPERATIONAL_STAGES: OperationalStage[] = [
  {
    step: '01',
    code: 'INBOUND & QC AWAL',
    title: 'Inbound Logistic & Quality Control Awal',
    slaTag: 'Input Sistem < 24 Jam',
    costTag: 'Rp 0 (Gratis)',
    summary:
      'Penerimaan barang dari pabrik, supplier, maupun kontainer impor di Gudang Jakarta atau Surabaya dengan pemeriksaan fisik berlapis.',
    bullets: [
      'Bongkar muat, penghitungan kuantitas fisik, dan pemeriksaan kondisi kemasan (Quality Control tahap awal) untuk mendeteksi barang cacat/rusak sejak dini.',
      'Pelabelan barcode per SKU dan penempatan barang ke rak gudang (putaway) berdasarkan kategori produk.',
      'Pengaturan posisi stok berdasarkan nomor batch / masa kedaluwarsa (FEFO - First Expired First Out) serta tingkat perputaran produk (fast-moving vs slow-moving).',
    ],
    systemCheckpoints: [
      'Berita Acara Penerimaan Fisik vs Packing List',
      'Karantina Otomatis Unit Cacat / Segel Rusak',
      'Registrasi Lot Batch & Tanggal Kedaluwarsa (FEFO)',
    ],
  },
  {
    step: '02',
    code: 'WMS & PENYIMPANAN FEFO',
    title: 'Sistem Manajemen Inventaris (WMS) & Penyimpanan Terjaga',
    slaTag: 'Sinkronisasi Real-Time',
    costTag: 'Rp 0 / CBM',
    summary:
      'Pemantauan stok secara real-time yang dapat diakses transparan oleh pemilik brand dengan perlindungan khusus produk sensitif.',
    bullets: [
      'Integrasi otomatis (multi-channel) dengan Shopee, TikTok Shop, Tokopedia, Lazada, Shopify, dan WooCommerce untuk otomatisasi tarikan order.',
      'Penanganan Khusus Produk Sensitif: Area penyimpanan dilengkapi sirkulasi udara optimal serta pemantauan suhu dan kelembaban berkala (skincare, kosmetik, suplemen, susu, herbal, pangan fungsional).',
      'Pelaksanaan stock opname berkala secara gratis untuk menjamin kesesuaian stok fisik dan sistem.',
    ],
    systemCheckpoints: [
      'Auto-Lock Stok Lintas Marketplace Saat Checkout',
      'Log Pemantauan Suhu & Sirkulasi Udara Harian',
      'Audit Stock Opname Berkala Tanpa Biaya',
    ],
  },
  {
    step: '03',
    code: 'OUTBOUND PICK & PACK',
    title: 'Outbound Logistic (Picking & Packing Presisi)',
    slaTag: 'Double Barcode Scan',
    costTag: 'All-In Mulai Rp 3.000/Pack',
    summary:
      'Penarikan barang berbasis sistem dan verifikasi double barcode scanning untuk meminimalkan risiko salah ambil varian atau ukuran.',
    bullets: [
      'Pemeriksaan kualitas akhir (Pre-Dispatch QC) sebelum produk dikemas.',
      'Pengemasan berstandar keamanan tinggi menggunakan material pelindung lengkap gratis (Bubble Wrap, Lakban, Plastik Polymailer, dan Label Resi Thermal).',
      'Mendukung kemasan custom box berlogo sendiri, thank you card, maupun skema bundling multi-item sesuai SOP branding klien.',
    ],
    systemCheckpoints: [
      'Scan Barcode 1: Pengambilan Barang di Rak (Picking)',
      'Scan Barcode 2: Verifikasi Meja Packing & Cetak Resi',
      'Standar Proteksi 4-Lapis / Custom Box Klien',
    ],
  },
  {
    step: '04',
    code: 'DISPATCH & HANDOVER KURIR',
    title: 'Dispatch & Pemilihan Kurir Optimal',
    slaTag: 'Pickup Rutin Harian–Malam',
    costTag: 'Direct Line Sortir',
    summary:
      'Serah terima paket (handover) langsung ke kurir ekspedisi dengan jadwal pickup rutin harian hingga malam hari.',
    bullets: [
      'Lokasi gudang berdampingan langsung dengan Hub Sortir Utama ekspedisi nasional sehingga paket langsung masuk line sortir tanpa transit berulang.',
      'Dukungan penuh untuk berbagai layanan pengiriman: Reguler, Hemat/Kargo, COD (Cash on Delivery), hingga Instan/Sameday.',
      'Pemantauan resi secara real-time dari gudang hingga paket diterima pelanggan.',
    ],
    systemCheckpoints: [
      'Manifest Handover Digital per Ekspedisi',
      'Prioritas Sortir Langsung di Hub Cakung & Juanda',
      'Pelacakan Pergerakan Resi Real-Time',
    ],
  },
  {
    step: '05',
    code: 'MANAJEMEN RETUR & CS 24/7',
    title: 'Manajemen Retur Otomatis & Customer Support 24/7',
    slaTag: 'Support Operasional 24/7',
    costTag: 'Rp 0 Biaya Retur',
    summary:
      'Penanganan paket gagal kirim / Return to Origin (RTO) secara terstruktur tanpa biaya tambahan.',
    bullets: [
      'Setiap paket retur diperiksa kembali segel dan kelayakan fisiknya oleh tim QC.',
      'Barang yang masih layak jual otomatis dikembalikan ke stok aktif (restock), sedangkan barang rusak dipisahkan untuk dilaporkan kepada pemilik brand.',
      'Didukung layanan Customer Support 24/7 yang responsif dalam menangani pertanyaan operasional, pelacakan kendala kurir, dan klaim ekspedisi.',
    ],
    systemCheckpoints: [
      'Inspeksi Fisik & Segel Paket RTO',
      'Auto-Restock Unit Layak Jual ke WMS',
      'Pendampingan Klaim Kurir oleh CS 24/7',
    ],
  },
];

export const FOUR_FREE_GUARANTEES = [
  {
    no: '01',
    code: 'Rp 0',
    title: 'Bebas Biaya Inbound / Bongkar Muat',
    sub: 'Penerimaan barang pabrik/kontainer, hitung fisik, QC awal, dan pelabelan barcode SKU sepenuhnya gratis.',
  },
  {
    no: '02',
    code: 'Rp 0 / CBM',
    title: 'Bebas Biaya Sewa Gudang Bulanan',
    sub: 'Tanpa tagihan sewa ruang kubikasi (CBM) bulanan selama stok produk aktif berputar dan dijual di gudang kami.',
  },
  {
    no: '03',
    code: 'Rp 0',
    title: 'Bebas Biaya Picking & Material Dasar',
    sub: 'Penarikan barang dari rak serta Bubble Wrap, Lakban, Polymailer, dan Label Resi Thermal sudah termasuk di tarif pack.',
  },
  {
    no: '04',
    code: 'Rp 0',
    title: 'Bebas Biaya Stock Opname & Retur',
    sub: 'Audit kesesuaian stok berkala dan pemeriksaan ulang paket gagal kirim (RTO) hingga restock tanpa biaya tambahan.',
  },
] as const;

export const COST_COMPARISON_MATRIX: CostComparisonRow[] = [
  {
    no: '01',
    component: 'Biaya Inbound (Barang Masuk)',
    inHouseEstimate: 'Lembur kuli angkut & staf hitung',
    otherEstimate: 'Rp 400 – Rp 1.000 / unit',
    otherStatus: 'Dikenakan Biaya',
    winningStatus: 'Bebas Biaya',
    winningRate: 'Rp 0 (GRATIS)',
  },
  {
    no: '02',
    component: 'Biaya Sewa Gudang Bulanan',
    inHouseEstimate: 'Rp 50–150 Juta / tahun (Bayar di muka)',
    otherEstimate: 'Rp 30.000 – Rp 50.000 / CBM / bln',
    otherStatus: 'Dikenakan Biaya',
    winningStatus: 'Bebas Biaya',
    winningRate: 'Rp 0 (GRATIS)',
  },
  {
    no: '03',
    component: 'Biaya Pick & Pack + Material',
    inHouseEstimate: 'Gaji tetap UMR + beli bubble/lakban',
    otherEstimate: 'Rp 3.000 – Rp 6.000 / pack',
    otherStatus: 'Dikenakan Biaya (Belum Material)',
    winningStatus: 'All-In Per Pack',
    winningRate: 'Mulai Rp 3.000 / pack',
  },
  {
    no: '04',
    component: 'Biaya Stock Opname Berkala',
    inHouseEstimate: 'Toko tutup sementara saat hitung stok',
    otherEstimate: 'Rp 2.000.000 – Rp 5.000.000 / sesi',
    otherStatus: 'Dikenakan Biaya',
    winningStatus: 'Bebas Biaya',
    winningRate: 'Rp 0 (GRATIS)',
  },
  {
    no: '05',
    component: 'Biaya Penanganan Retur (RTO)',
    inHouseEstimate: 'Paket retur menumpuk tak tercatat',
    otherEstimate: 'Rp 500 – Rp 1.000 / pack',
    otherStatus: 'Dikenakan Biaya',
    winningStatus: 'Bebas Biaya',
    winningRate: 'Rp 0 (GRATIS)',
  },
];

export const FREE_PACKAGING_MATERIALS: PackagingMaterial[] = [
  {
    layer: 'LAPIS 01',
    code: 'SHOCK-ABSORB',
    name: 'Bubble Wrap Pelindung',
    spec: 'Polietilena Berongga Udara Penahan Benturan',
    description: 'Lapisan pelindung benturan utama untuk menjaga keamanan botol, jar kosmetik, karton susu, dan produk cair selama perjalanan ekspedisi.',
    costLabel: 'Rp 0 · Termasuk All-In',
  },
  {
    layer: 'LAPIS 02',
    code: 'OUTER-SHIELD',
    name: 'Plastik Polymailer',
    spec: 'LDPE Co-Extruded Tahan Air & Tidak Tembus Pandang',
    description: 'Kemasan luar tahan air, ulet, menjaga privasi isi paket, dan dilengkapi lem perekat permanen anti-buka paksa.',
    costLabel: 'Rp 0 · Termasuk All-In',
  },
  {
    layer: 'LAPIS 03',
    code: 'TIGHT-SEAL',
    name: 'Lakban Berkualitas Tinggi',
    spec: 'High-Tack Acrylic Sealant Standar Logistik',
    description: 'Perekat kuat dan rapat di seluruh sisi lipatan serta sudut kardus untuk memastikan segel kemasan tidak mudah terbuka.',
    costLabel: 'Rp 0 · Termasuk All-In',
  },
  {
    layer: 'LAPIS 04',
    code: 'THERMAL-ID',
    name: 'Label Resi Thermal',
    spec: 'Direct Thermal Barcode Tahan Air & Gesekan',
    description: 'Kertas barcode pengiriman cetak thermal beresolusi tajam yang mudah dipindai mesin sortir ekspedisi dan tidak luntur.',
    costLabel: 'Rp 0 · Termasuk All-In',
  },
];

export const REGIONAL_TRANSIT_SPECS: RegionalTransitSpec[] = [
  {
    region: 'Jabodetabek, Jawa Barat & Banten',
    hubAssigned: 'Hub Jakarta (Cakung)',
    singleHubDays: '1 – 2 Hari',
    dualHubDays: 'Sameday / 1 Hari',
    ongkirSavings: 'Tarif Lokal Dalam Kota',
  },
  {
    region: 'Sumatera & Kalimantan Barat',
    hubAssigned: 'Hub Jakarta (Cakung)',
    singleHubDays: '3 – 5 Hari',
    dualHubDays: '2 – 3 Hari (Direct Sortir)',
    ongkirSavings: 'Hemat Transit Sortir 24 Jam',
  },
  {
    region: 'Jawa Timur, Jawa Tengah & DIY',
    hubAssigned: 'Hub Surabaya (By Pass Juanda)',
    singleHubDays: '2 – 4 Hari (Dari Jakarta)',
    dualHubDays: 'Sameday / 1 – 2 Hari',
    ongkirSavings: 'Hemat Ongkir hingga 45%',
  },
  {
    region: 'Bali, NTB & NTT',
    hubAssigned: 'Hub Surabaya (By Pass Juanda)',
    singleHubDays: '4 – 6 Hari (Dari Jakarta)',
    dualHubDays: '1 – 3 Hari',
    ongkirSavings: 'Hemat Ongkir hingga 50%',
  },
  {
    region: 'Sulawesi, Kalimantan Timur, Maluku & Papua',
    hubAssigned: 'Hub Surabaya (By Pass Juanda)',
    singleHubDays: '5 – 8 Hari (Dari Jakarta)',
    dualHubDays: '2 – 4 Hari (Via Juanda/Perak)',
    ongkirSavings: 'Hemat Ongkir 35% – 55%',
  },
];

export const WAREHOUSE_HUBS: WarehouseHub[] = [
  {
    id: 'jakarta',
    code: 'HUB 01 · KORIDOR BARAT',
    shortName: 'Hub Jakarta Timur',
    name: 'Hub Jakarta (Cakung — Jakarta Timur)',
    cityRegion: 'Jakarta Timur, DKI Jakarta',
    slug: '/gudang/jakarta-timur/',
    fullAddress: 'Central Cakung Business Park, Blok L No 16 & Blok G2 No 56, Cakung, Jakarta Timur, DKI Jakarta 13910',
    postalCode: '13910',
    googleMapsUrl:
      'https://www.google.com/search?sca_esv=4840bec288ff1e54&sxsrf=AKL5yDhz9FrtuxBicD_zLWTHWyUD8xsxyw:1796237832735&q=winning+house+jakarta&source=lnms&fbs=ACAhTvwdifjn2dKXmjtOfBxVFl_koHVe5RLSnJlTH2QYaq_YVfV7IrCC-uMahHi-o76ZNK2KX0nQxu9aV3pvclTi3XOfbyDvA67U-XW8tZvOukDXYlUkzKnGYrMmeWRpHpyqkoy5Rc0jXkQkBqaByVJdhyigw4I5pchRq7u8NvEbtOhN6dJ82hSAVkG4gTr6XKR0Ua68hOUf0AL-9fnjK7pFFQd61bBRxw&sa=X&ved=2ahUKEwj11M6vs7WYAxXWzzgGHX31LxUQ0pQJegQIDhAB&biw=1470&bih=746&dpr=1.25#sv=CCYSxwEKEgoDdGJzEgtscmY6ITNzSUFFPQoaCgFxEhV3aW5uaW5nIGhvdXNlIGpha2FydGEKBwoDdWRtEgAQARoQcHYtL2cvMTF6Njc4OWxfNSouCg0vZy8xMXo2Nzg5bF81IhMKDXdpbm5pbmcgaG91c2UQAhgDiQFScpnsImsGDjJIChV3aW5uaW5nIGhvdXNlIGpha2FydGFI5ZeT9Ji-gIAIWiUQABABGAAYARgCIhV3aW5uaW5nIGhvdXNlIGpha2FydGEyAmlkGAog9Nzo6AI',
    coverageAreas: ['Jabodetabek', 'Jawa Barat', 'Banten', 'Sumatera', 'Kalimantan', 'Jalur Nasional'],
    highlights: [
      'Berada di kawasan pergudangan terpadu Central Cakung Business Park yang berdampingan langsung dengan Hub Sortir Utama ekspedisi nasional.',
      'Akses jalan lebar untuk kontainer 20ft & 40ft, memudahkan bongkar muat barang pabrik maupun kontainer impor tanpa biaya langsir.',
      'Dua unit fasilitas gudang aktif (Blok L No 16 & Blok G2 No 56) dengan jam cut-off pengiriman hingga malam hari.',
    ],
    transportAccess: ['Gerbang Tol Cakung Barat', 'Tol Cibitung–Cilincing', 'Pelabuhan Tanjung Priok (Koridor Timur)'],
    facilitySpecs: [
      { label: 'Unit Gudang Aktif', value: 'Blok L No 16 & Blok G2 No 56' },
      { label: 'Akses Armada Inbound', value: 'Blindvan, CDD/Fuso, Kontainer 20ft & 40ft' },
      { label: 'Standar Penyimpanan', value: 'Selective Pallet Racking + Shelving Bin FEFO' },
      { label: 'Keamanan & Lingkungan', value: 'CCTV 24 Jam, One-Gate Security, Sirkulasi Udara Terpantau' },
    ],
    courierCutoffs: [
      { service: 'Instan & Sameday (GoSend / Grab / SPX)', schedule: '09.00 – 17.00 WIB', handoverMethod: 'Pickup Prioritas Langsung' },
      { service: 'Reguler & COD (JNE, J&T, SiCepat, SPX, Ninja)', schedule: 'Gelombang Sore & Malam', handoverMethod: 'Direct Handover ke Hub Sortir Cakung' },
      { service: 'Kargo & Partai Besar (J&T Cargo, JNE Trucking)', schedule: 'Pickup Harian Terjadwal', handoverMethod: 'Loading Dock Armada Besar' },
    ],
  },
  {
    id: 'surabaya',
    code: 'HUB 02 · KORIDOR TIMUR',
    shortName: 'Hub Surabaya–Sidoarjo',
    name: 'Hub Surabaya (By Pass Juanda — Sidoarjo)',
    cityRegion: 'Sidoarjo, Jawa Timur',
    slug: '/gudang/surabaya-sidoarjo/',
    fullAddress: 'Pergudangan Ramajaya No 3, Jl. By Pass Juanda, Sedati, Sidoarjo, Jawa Timur 61253',
    postalCode: '61253',
    googleMapsUrl:
      'https://www.google.com/maps/place/Winning+House+Surabaya/@-7.3737003,112.7600395,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd7e50025fa3717:0x3f4a4ba6021aabd!8m2!3d-7.3737003!4d112.7600395!16s%2Fg%2F11yvhbtb2d?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    coverageAreas: ['Jawa Timur', 'Jawa Tengah', 'Bali', 'NTB & NTT', 'Sulawesi', 'Maluku & Papua'],
    highlights: [
      'Terletak tepat di jalur utama Jl. By Pass Juanda dengan konektivitas langsung ke kargo udara Bandara Juanda dan Pelabuhan Tanjung Perak.',
      'Memangkas ongkos kirim dan waktu tempuh secara signifikan hingga 50% untuk pelanggan di wilayah Jawa Timur, Bali, Nusa Tenggara, Sulawesi, dan Indonesia Timur.',
      'Sistem WMS terhubung terpusat dengan Hub Jakarta sehingga pemilik brand dapat membagi stok (split inventory) secara otomatis.',
    ],
    transportAccess: ['Bandara Internasional Juanda (5 Menit)', 'Tol Waru–Juanda', 'Pelabuhan Tanjung Perak Surabaya'],
    facilitySpecs: [
      { label: 'Unit Gudang Aktif', value: 'Pergudangan Ramajaya No 3 (By Pass Juanda)' },
      { label: 'Akses Armada Inbound', value: 'Truk Wingbox, Kontainer 20ft/40ft, Ekspedisi Antar-Pulau' },
      { label: 'Standar Penyimpanan', value: 'Rak Bebas Lembab Berventilasi + Lot Tracking FEFO' },
      { label: 'Keamanan & Lingkungan', value: 'CCTV 24 Jam, Akses Terbatas, Kontrol Suhu & Kelembaban' },
    ],
    courierCutoffs: [
      { service: 'Instan & Sameday Area Gerbangkertosusila', schedule: '09.00 – 17.00 WIB', handoverMethod: 'Pickup Langsung Gudang Sedati' },
      { service: 'Reguler & COD (JNE, J&T, SiCepat, SPX, ID Express)', schedule: 'Gelombang Sore & Malam', handoverMethod: 'Direct Handover ke Hub Sortir Juanda/Waru' },
      { service: 'Ekspedisi Laut & Udara Indonesia Timur', schedule: 'Koneksi Harian Juanda & Perak', handoverMethod: 'Prioritas Jalur Lintas Pulau' },
    ],
  },
];

export const CLIENT_BRANDS: ClientBrand[] = [
  {
    no: 1,
    name: 'Etawanesia',
    monogram: 'ETW',
    mainProduct: 'Susu Kambing Etawa Bubuk Moringa (Ekstrak Daun Kelor)',
    industryCategory: 'Susu Kesehatan & Herbal',
    clusterId: 'nutrition',
    handlingFocus: 'Rotasi Batch FEFO & Kelembaban Terjaga',
    skuProfile: 'Kemasan Box Karton & Pouch Aluminium Susu Bubuk',
    packagingProtocol: 'Rak kering bebas lembab, pencatatan tanggal kedaluwarsa per batch produksi (FEFO), serta bubble wrap pelindung agar sudut kotak susu tidak penyok.',
    slaOutcome: '0 Kasus Barang Kedaluwarsa · Kemasan Box Utuh',
  },
  {
    no: 2,
    name: 'Pherini',
    monogram: 'PHR',
    mainProduct: 'Pherini Body Care Specialist',
    industryCategory: 'Body Care & Kosmetik',
    clusterId: 'skincare',
    handlingFocus: 'Suhu Terpantau & QC Segel Kemasan',
    skuProfile: 'Lotion, Serum Tubuh & Krim Pencerah Berizin BPOM',
    packagingProtocol: 'Penyimpanan di zona bersirkulasi udara sejuk untuk menjaga stabilitas bahan aktif, ditambah segel anti-tumpah pada leher botol/tube sebelum masuk polymailer.',
    slaOutcome: 'Stabilitas Formula Terjaga · Pengiriman Cepat',
  },
  {
    no: 3,
    name: 'Fimory',
    monogram: 'FMR',
    mainProduct: 'Fimory Gastro (Nutrisi Sereal Kesehatan Lambung & Pencernaan)',
    industryCategory: 'Pangan Fungsional & Kesehatan',
    clusterId: 'nutrition',
    handlingFocus: 'Manajemen Masa Kedaluwarsa FEFO & Karton Aman',
    skuProfile: 'Minuman Sereal Nutrisi Lambung Multi-Paket',
    packagingProtocol: 'Penerapan sistem First Expired First Out (FEFO) otomatis di WMS dan verifikasi double barcode untuk pesanan paket terapi 2–4 box.',
    slaOutcome: 'Akurasi Paket Bundling 99.9% · Rotasi Stok Rapi',
  },
  {
    no: 4,
    name: 'Flyon',
    monogram: 'FLY',
    mainProduct: 'Bundling Mix Susu Flyon (Susu Penambah Berat Badan & Nafsu Makan)',
    industryCategory: 'Susu & Suplemen',
    clusterId: 'nutrition',
    handlingFocus: 'Akurasi Bundling Multi-Varian Double Scan',
    skuProfile: 'Paket Bundling Kombinasi Rasa & Varian Susu',
    packagingProtocol: 'Pemindaian barcode per item penyusun bundling (Double Barcode Scan) sehingga kombinasi varian rasa yang dikirim 100% sesuai pesanan pembeli.',
    slaOutcome: 'Bebas Salah Kirim Varian Bundling Saat Flash Sale',
  },
  {
    no: 5,
    name: 'LEO',
    monogram: 'LEO',
    mainProduct: 'LEO — Skincare Nya Kaum Adam',
    industryCategory: "Men's Skincare & Grooming",
    clusterId: 'skincare',
    handlingFocus: 'Custom Unboxing Rapi & Fast-Moving Dispatch',
    skuProfile: 'Facial Wash, Serum & Paket Grooming Pria',
    packagingProtocol: 'Penempatan di rak fast-moving dekat stasiun packing untuk percepatan serah terima kurir di hari yang sama, lengkap dengan kerapian kemasan maskulin.',
    slaOutcome: 'Same-Day Handover Kurir · Rating Toko Optimal',
  },
  {
    no: 6,
    name: 'Enzhico / Zhithera',
    monogram: 'ZHT',
    mainProduct: 'Inhaler Vertigo Zhithera (Aromaterapi Terdaftar BPOM)',
    industryCategory: 'Aromaterapi & Kesehatan',
    clusterId: 'herbal',
    handlingFocus: 'Verifikasi Nomor Batch BPOM & Segel Higienis',
    skuProfile: 'Unit Kecil High-Velocity Inhaler Aromaterapi',
    packagingProtocol: 'Penyimpanan bin khusus SKU dimensi kecil dengan pemeriksaan keutuhan segel higienis BPOM pada tahap Pre-Dispatch QC agar tidak ada unit tertukar.',
    slaOutcome: 'Presisi Stok Unit Kecil · Segel BPOM Terjamin',
  },
  {
    no: 7,
    name: 'Madevine',
    monogram: 'MDV',
    mainProduct: 'Hair Treatment Oil (Perawatan Rambut Intensif)',
    industryCategory: 'Hair Care & Kecantikan',
    clusterId: 'skincare',
    handlingFocus: 'Proteksi Ekstra Botol Oil Anti-Bocor',
    skuProfile: 'Botol Pipet / Pump Minyak Perawatan Rambut',
    packagingProtocol: 'Penguncian tutup botol dan pembungkusan bubble wrap berlapis rapat untuk mencegah rembesan oil selama guncangan pengiriman darat maupun udara.',
    slaOutcome: '0 Komplain Botol Rembes / Bocor di Perjalanan',
  },
  {
    no: 8,
    name: 'Vitasoap',
    monogram: 'VTS',
    mainProduct: 'Skin Love and Protection (Sabun Perawatan Kulit)',
    industryCategory: 'Sabun & Skincare',
    clusterId: 'skincare',
    handlingFocus: 'Penyimpanan Kering Berventilasi & Multi-SKU',
    skuProfile: 'Sabun Batang & Cair Perawatan Kulit Multi-Varian',
    packagingProtocol: 'Pemisahan rak penyimpanan kering berventilasi agar aroma dan tekstur sabun tetap terjaga, disertai verifikasi barcode untuk pesanan multi-item.',
    slaOutcome: 'Kualitas Aroma & Kemasan Sabun Tetap Prima',
  },
  {
    no: 9,
    name: 'Madu Maagcare',
    monogram: 'MMC',
    mainProduct: 'Madu Herbal Atasi Gerd, Maag, & Asam Lambung',
    industryCategory: 'Herbal & Kesehatan',
    clusterId: 'herbal',
    handlingFocus: 'Bubble Wrap Berlapis Anti-Pecah & Anti-Rembes',
    skuProfile: 'Botol Madu Herbal Cairan Kental Rentan Benturan',
    packagingProtocol: 'Inspeksi segel tutup botol saat Inbound & Outbound, dilanjutkan proteksi bubble wrap tebal dan lakban penuh untuk menahan tekanan tumpukan kargo.',
    slaOutcome: 'Keamanan Botol Madu Terjaga Lintas Pulau',
  },
  {
    no: 10,
    name: 'Ostofit',
    monogram: 'OST',
    mainProduct: 'Ostofit Susu Herbal Kesehatan Tulang & Sendi (BPOM RI MD)',
    industryCategory: 'Susu Herbal & Suplemen',
    clusterId: 'nutrition',
    handlingFocus: 'Rotasi Batch FEFO & Proteksi Box Karton',
    skuProfile: 'Box Susu Serbuk Herbal Ekstrak Jahe, Temulawak & Kunyit',
    packagingProtocol: 'Penyimpanan di zona rak kering bebas lembab dengan pencatatan batch kedaluwarsa FEFO saat Inbound, serta bubble wrap pelindung agar box tetap rapi.',
    slaOutcome: 'Rotasi Stok FEFO Presisi · Pengiriman Aman',
  },
  {
    no: 11,
    name: 'Malamaya',
    monogram: 'MLM',
    mainProduct: 'Perlengkapan Tidur Satin Silk, Scrunchie & Linen Spray',
    industryCategory: 'Fashion Tekstil & Lifestyle',
    clusterId: 'fashion',
    handlingFocus: 'Anti-Kusut, Bebas Debu & QC Varian Warna',
    skuProfile: 'Sarung Bantal Satin Silk, Scrunchie & Paket Hadiah',
    packagingProtocol: 'Penyimpanan bin tertutup bebas debu dan lembab, pelipatan rapi berpelapis tissue paper, serta verifikasi barcode varian warna sebelum masuk polymailer.',
    slaOutcome: 'Tekstil Halus Bebas Kusut · Akurasi Varian 100%',
  },
  {
    no: 12,
    name: 'SMUS Label',
    monogram: 'SMS',
    mainProduct: 'Koleksi Pakaian Wanita Minimalis (Blouse, Shirt & Dress)',
    industryCategory: "Women's Fashion & Apparel",
    clusterId: 'fashion',
    handlingFocus: 'Akurasi Size/Warna Multi-SKU & Kemasan Rapi',
    skuProfile: 'Apparel Wanita Smart-Casual Multi-Size (S–XL) & Warna',
    packagingProtocol: 'Pemindaian double barcode untuk memastikan akurasi ukuran dan warna per SKU, pelipatan presisi dengan garment pouch agar pakaian tiba siap pakai.',
    slaOutcome: '0 Salah Kirim Size/Warna · Kemasan Rapi Butik',
  },
];

export const CATEGORY_CLUSTERS: CategoryCluster[] = [
  {
    id: 'skincare',
    label: 'Skincare, Body Care & Grooming',
    shortLabel: 'Skincare & Body',
    headline: 'Penanganan Presisi Produk Kosmetik, Body Care, & Hair Oil Berstandar BPOM',
    sopSummary:
      'Menjaga stabilitas formula produk kecantikan dan perawatan tubuh melalui sirkulasi udara gudang yang optimal, pemantauan suhu/kelembaban berkala, serta pengemasan anti-bocor untuk tekstur cair dan oil.',
    temperatureSpec: 'Sirkulasi Udara Sejuk & Bebas Paparan Panas Langsung',
    qcProtocol: 'Inspeksi Segel Shrink-Wrap, Pump/Dropper & Nomor Registrasi BPOM',
    packagingSpec: 'Isolasi Tutup Botol + Bubble Wrap Berlapis + Polymailer Kedap Air',
    technicalSpecs: [
      'Pemantauan suhu & kelembaban berkala untuk menjaga kualitas bahan aktif skincare & kosmetik.',
      'Proteksi bubble wrap berlapis & penyegelan rapat untuk produk botol pump, dropper, dan hair oil.',
      'Dukungan penuh pengemasan custom box berlogo brand dan penyisipan thank you card.',
    ],
    image: BRAND_ASSETS.categories.skincareBodycare,
  },
  {
    id: 'nutrition',
    label: 'Susu, Suplemen & Pangan Fungsional (FEFO)',
    shortLabel: 'Susu & Nutrisi',
    headline: 'Manajemen Batch Kedaluwarsa Ketat (FEFO) & Bundling Multi-Item Akurat',
    sopSummary:
      'Produk susu bubuk, sereal kesehatan lambung, dan suplemen nutrisi ditempatkan di rak bebas lembab dengan sistem rotasi FEFO (First Expired First Out) terotomatisasi di WMS.',
    temperatureSpec: 'Zona Rak Kering Bebas Lembab & Bebas Hama Terstandarisasi',
    qcProtocol: 'Pencatatan Lot Batch & Tanggal Kedaluwarsa Wajib Saat Inbound',
    packagingSpec: 'Pelindung Sudut Box Karton + Double Barcode Scan Paket Bundling',
    technicalSpecs: [
      'Pencatatan nomor batch dan tanggal kedaluwarsa (FEFO) sejak barang diterima saat Inbound QC.',
      'Verifikasi double barcode scanning untuk memastikan akurasi paket bundling mix multi-varian.',
      'Area rak gudang bersih dan kering untuk mencegah kerusakan kemasan karton maupun pouch aluminium.',
    ],
    image: BRAND_ASSETS.categories.nutritionFefo,
  },
  {
    id: 'herbal',
    label: 'Herbal, Madu & Aromaterapi Kesehatan',
    shortLabel: 'Herbal & Madu',
    headline: 'Proteksi Ekstra Anti-Benturan untuk Produk Madu Herbal & Aromaterapi BPOM',
    sopSummary:
      'Penanganan khusus untuk produk cairan kental/madu dan inhaler aromaterapi terdaftar BPOM agar tiba di tangan pelanggan tanpa risiko bocor, pecah, atau segel rusak.',
    temperatureSpec: 'Area Penyimpanan Stabil untuk Menjaga Viskositas Madu & Esensial',
    qcProtocol: 'Uji Tekan Segel Tutup Botol & Verifikasi Kelayakan Fisik Retur (RTO)',
    packagingSpec: 'Bubble Wrap Tebal Penahan Benturan + Segel Lakban Penuh',
    technicalSpecs: [
      'Pemeriksaan kondisi fisik dan keutuhan segel BPOM pada tahap Inbound QC maupun Pre-Dispatch QC.',
      'Lapisan pelindung benturan ekstra untuk kemasan botol kaca/cairan selama proses pengiriman ekspedisi.',
      'Penanganan paket retur (RTO) terstruktur: cek fisik segel sebelum dikembalikan ke stok aktif (restock).',
    ],
    image: BRAND_ASSETS.categories.herbalProtection,
  },
  {
    id: 'fashion',
    label: 'Fashion, Apparel & Tekstil Lifestyle',
    shortLabel: 'Fashion & Apparel',
    headline: 'Penanganan Multi-Varian Size/Warna Presisi & Kemasan Rapi Standar Butik',
    sopSummary:
      'Produk pakaian wanita, tekstil satin silk, dan aksesori fashion disimpan di zona rak kering bebas debu dengan verifikasi double barcode per ukuran dan warna agar tidak terjadi salah kirim varian.',
    temperatureSpec: 'Zona Rak Kering, Bersih & Bebas Debu Terstandarisasi',
    qcProtocol: 'Verifikasi Hangtag, Barcode Size/Warna & Kondisi Jahitan/Segel',
    packagingSpec: 'Pelipatan Rapi + Garment Pouch / Tissue Paper + Polymailer Kedap Air',
    technicalSpecs: [
      'Pemindaian double barcode per SKU untuk menjamin akurasi ukuran (S–XL) dan varian warna.',
      'Penyimpanan di bin/rak tertutup bebas debu dan kelembaban untuk menjaga kualitas kain & satin.',
      'Pelipatan rapi standar butik, mendukung hangtag, garment pouch, serta custom box brand.',
    ],
    image: BRAND_ASSETS.categories.fashionApparel,
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    step: '01',
    code: 'KONSULTASI & PEMETAAN SKU',
    title: 'Konsultasi Kebutuhan Bisnis',
    durationTag: 'Hari 1 · Respons < 15 Menit',
    ownerRole: 'Menginformasikan jenis produk, jumlah SKU, dan estimasi order.',
    winningHouseRole: 'Menyusun simulasi efisiensi biaya All-In dan alokasi rak gudang.',
    description:
      'Hubungi tim Winning House melalui WhatsApp atau telepon untuk mendiskusikan jenis produk, estimasi jumlah SKU, rata-rata order harian, dan pilihan lokasi gudang (Jakarta, Surabaya, atau keduanya).',
  },
  {
    step: '02',
    code: 'INTEGRASI MULTI-CHANNEL WMS',
    title: 'Integrasi Toko & Sistem WMS',
    durationTag: 'Hari 1–2 · Setup Teknis Gratis',
    ownerRole: 'Menyetujui koneksi API toko marketplace/website ke WMS.',
    winningHouseRole: 'Sinkronisasi katalog SKU, aturan bundling, dan SOP kemasan.',
    description:
      'Tim teknis kami membantu menghubungkan akun marketplace (Shopee, TikTok Shop, Tokopedia, Lazada) dan website toko Anda ke sistem WMS Winning House serta mengatur katalog SKU.',
  },
  {
    step: '03',
    code: 'INBOUND & QC FISIK PERDANA',
    title: 'Pengiriman Barang (Inbound) ke Gudang',
    durationTag: 'SLA < 24 Jam · Rp 0 Inbound',
    ownerRole: 'Mengirimkan stok produk beserta daftar rincian barang (packing list).',
    winningHouseRole: 'Bongkar muat, QC fisik, pelabelan barcode, dan putaway FEFO.',
    description:
      'Kirimkan stok produk Anda beserta daftar rincian barang (packing list). Tim gudang akan melakukan bongkar muat, QC fisik, dan input stok ke sistem dalam waktu kurang dari 24 jam (Rp 0 biaya inbound).',
  },
  {
    step: '04',
    code: 'GO-LIVE & SAME-DAY DISPATCH',
    title: 'Siap Berjualan & Otomatisasi Pengiriman (Go-Live)',
    durationTag: 'Aktif Harian · Support 24/7',
    ownerRole: 'Fokus penuh pada pemasaran, live streaming, dan pengembangan brand.',
    winningHouseRole: 'Eksekusi double-scan packing, serah terima kurir, dan restock RTO.',
    description:
      'Setiap pesanan yang masuk akan langsung diproses, dikemas rapi dengan standar proteksi tinggi, dan diserahkan ke kurir di hari yang sama. Anda cukup memantau laporan dari mana saja.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Volume & Kontrak',
    question: 'Apakah ada syarat minimal jumlah order per bulan?',
    answer:
      'Tidak ada kuota minimal order yang mengikat. Winning House terbuka mendukung UMKM dan brand rintisan yang baru bertumbuh hingga brand besar dengan ribuan paket per hari.',
  },
  {
    category: 'Transparansi Biaya',
    question: 'Apakah benar tidak ada biaya sewa gudang, inbound, dan stock opname?',
    answer:
      'Benar. Winning House menerapkan prinsip No Extra Cost (All-In Per Pack). Selama barang Anda aktif dijual dan berputar di gudang kami, Anda bebas dari biaya inbound, biaya sewa ruang (CBM), biaya picking, biaya stock opname, maupun biaya penanganan retur.',
  },
  {
    category: 'Custom Branding & Bundling',
    question: 'Bagaimana jika paket saya menggunakan kardus berlogo sendiri (custom box) atau berisi beberapa item (bundling)?',
    answer:
      'Sangat bisa. Tim kami siap mengemas pesanan menggunakan custom packaging, thank you card, atau skema bundling sesuai SOP branding toko Anda. Detail penyesuaian dapat dikomunikasikan dengan santai bersama tim kami.',
  },
  {
    category: 'Keamanan & Akurasi WMS',
    question: 'Bagaimana keamanan produk dan jaminan akurasi stok di gudang?',
    answer:
      'Seluruh area gudang dipantau CCTV 24 jam, akses terbatas, dan setiap pergerakan barang wajib melewati pemindaian barcode di sistem WMS. Kami juga melakukan stock opname berkala dan Quality Control berlapis saat barang masuk maupun sebelum dikirim.',
  },
  {
    category: 'Pemantauan & Support 24/7',
    question: 'Bagaimana cara memantau stok dan status pesanan harian?',
    answer:
      'Anda akan mendapatkan akses Warehouse Management System (WMS) secara real-time, ditambah pendampingan langsung dari tim Customer Support 24/7 kami.',
  },
];
