/**
 * Centralized Brand & Visual Asset Registry (`src/data/assets.ts`)
 * ----------------------------------------------------------------
 * Includes the 5 DockSync-Pattern 3D Isometric Hero Slider Renders (~100KB `.webp`),
 * section 3D isometric renders (`.webp`), and category editorial photography (`.webp`).
 */

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  isDummyPlaceholder: boolean;
  replacementHint: string;
}

export interface HeroSlideAsset extends ImageAsset {
  id: string;
  index: string;
  shortTab: string;
  badge: string;
  title: string;
  metricLabel: string;
  metricValue: string;
  locationTag: string;
}

export const HERO_SLIDES: readonly HeroSlideAsset[] = [
  {
    id: 'dual-hub-network',
    index: '01',
    shortTab: '01 Dual-Hub',
    badge: 'DUAL-HUB DISTRIBUTION',
    title: 'Jaringan Gudang Strategis Jakarta Cakung & Surabaya Juanda',
    metricLabel: 'EFISIENSI LOGISTIK',
    metricValue: 'Hemat >50%',
    locationTag: 'CAKUNG JKT · BY PASS JUANDA SBY',
    src: '/assets/hero-slide-01-network.webp',
    width: 1600,
    height: 1200,
    alt: 'Visual 3D isometrik jaringan gudang Dual-Hub Winning House di Jakarta Cakung dan Surabaya Juanda terhubung armada kurir.',
    isDummyPlaceholder: false,
    replacementHint: 'Slide 01 Hero: Jaringan Dual-Hub Jakarta & Surabaya (1600x1200 WebP, ~88KB).',
  },
  {
    id: 'inbound-qc',
    index: '02',
    shortTab: '02 Inbound',
    badge: 'STAGE 01 · INBOUND & QC',
    title: 'Bongkar Muat Kontainer, Hitung Fisik & Quality Control <24 Jam',
    metricLabel: 'BIAYA INBOUND',
    metricValue: 'Rp 0 Gratis',
    locationTag: 'DOCK PENERIMAAN & SCAN SKU',
    src: '/assets/hero-slide-02-inbound.webp',
    width: 1600,
    height: 1200,
    alt: 'Visual 3D isometrik dermaga inbound gudang Winning House dengan truk kontainer dan pemindaian quality control otomatis.',
    isDummyPlaceholder: false,
    replacementHint: 'Slide 02 Hero: Inbound Logistic & Quality Control Awal (1600x1200 WebP, ~95KB).',
  },
  {
    id: 'wms-fefo',
    index: '03',
    shortTab: '03 WMS FEFO',
    badge: 'STAGE 02 · WMS REAL-TIME',
    title: 'Sinkronisasi Stok 6 Marketplace & Penyimpanan Rak Bersistem FEFO',
    metricLabel: 'AKURASI STOK WMS',
    metricValue: '99.9% Presisi',
    locationTag: 'SHOPEE · TIKTOK · TOKOPEDIA · LAZADA',
    src: '/assets/hero-slide-03-wms.webp',
    width: 1600,
    height: 1200,
    alt: 'Visual 3D isometrik rak gudang pintar WMS Winning House dengan kontrol suhu skincare dan pelacakan batch FEFO.',
    isDummyPlaceholder: false,
    replacementHint: 'Slide 03 Hero: Sistem WMS Real-Time & Penyimpanan FEFO (1600x1200 WebP, ~100KB).',
  },
  {
    id: 'pick-pack',
    index: '04',
    shortTab: '04 Packing',
    badge: 'STAGE 03 · PICK & PACK',
    title: 'Verifikasi Double Barcode & 4 Lapisan Proteksi Kemasan Gratis',
    metricLabel: 'TARIF ALL-IN PACK',
    metricValue: 'Rp 3.000/pack',
    locationTag: 'GRATIS BUBBLE WRAP · POLYMAILER · RESI',
    src: '/assets/hero-slide-04-packing.webp',
    width: 1600,
    height: 1200,
    alt: 'Visual 3D isometrik lini konveyor picking dan packing Winning House dengan pemindai double barcode dan proteksi paket.',
    isDummyPlaceholder: false,
    replacementHint: 'Slide 04 Hero: Outbound Picking & 4-Layer Free Packaging (1600x1200 WebP, ~92KB).',
  },
  {
    id: 'dispatch-rto',
    index: '05',
    shortTab: '05 Dispatch',
    badge: 'STAGE 04–05 · DISPATCH & RTO',
    title: 'Serah Terima Langsung Hub Kurir Malam & Restock Retur Otomatis',
    metricLabel: 'BIAYA RETUR & OPNAME',
    metricValue: 'Rp 0 Gratis',
    locationTag: 'DIRECT LINE-HAUL & CS 24/7',
    src: '/assets/hero-slide-05-dispatch.webp',
    width: 1600,
    height: 1200,
    alt: 'Visual 3D isometrik terminal dispatch ekspedisi malam dan jalur inspeksi retur RTO otomatis di gudang Winning House.',
    isDummyPlaceholder: false,
    replacementHint: 'Slide 05 Hero: Express Courier Dispatch & Manajemen Retur RTO (1600x1200 WebP, ~92KB).',
  },
] as const;

export const BRAND_ASSETS = {
  wordmarkText: 'WinningHouse',
  wordmarkSub: 'WAREHOUSE EXECUTION',
  faviconSvg: '/favicon.svg',
  faviconPng: '/favicon.png',
  logoHd: {
    src: '/assets/logo-winninghouse-hd.webp',
    width: 743,
    height: 817,
    alt: 'Logo resmi Winning House Fulfillment Indonesia.',
    isDummyPlaceholder: false,
    replacementHint: 'Logo HD Winning House (743x817 WebP transparan).',
  },
  publisherLogoPng: {
    src: '/assets/logo-winninghouse-240x240.png',
    width: 240,
    height: 240,
    alt: 'Logo resmi Winning House Fulfillment Indonesia.',
    isDummyPlaceholder: false,
    replacementHint: 'Logo resmi Winning House format PNG 240x240px untuk JSON-LD Organization.',
  },
  openGraphCardPng: {
    src: '/assets/og-winninghouse-1200x630.png',
    width: 1200,
    height: 630,
    alt: 'Fulfillment E-Commerce All-In Mulai Rp 3.000/Pack - Winning House.',
    isDummyPlaceholder: false,
    replacementHint: 'Kartu preview sosial media 1200x630px untuk WhatsApp, Meta, dan LinkedIn.',
  },
  isometric: {
    heroWarehouseNetwork: {
      src: '/assets/iso-hero-warehouse-network.webp',
      width: 1400,
      height: 1000,
      alt: 'Jaringan gudang fulfillment 3D isometrik Winning House di Jakarta dan Surabaya dengan armada kurir terintegrasi.',
      isDummyPlaceholder: false,
      replacementHint: 'Ilustrasi 3D isometrik utama jaringan gudang dan distribusi kurir Winning House (1400x1000, WebP).',
    },
    wmsOrderSync: {
      src: '/assets/iso-wms-order-sync.webp',
      width: 1200,
      height: 900,
      alt: 'Sistem manajemen gudang WMS otomatis Winning House yang menghubungkan rak FEFO, meja packing barcode, dan sortir kurir.',
      isDummyPlaceholder: false,
      replacementHint: 'Ilustrasi 3D isometrik alur lantai gudang WMS Winning House (1200x900, WebP).',
    },
    packagingProtection: {
      src: '/assets/iso-packaging-protection.webp',
      width: 1200,
      height: 900,
      alt: 'Diagram 3D isometrik empat lapisan kemasan gratis Winning House meliputi bubble wrap, polymailer, lakban, dan resi thermal.',
      isDummyPlaceholder: false,
      replacementHint: 'Ilustrasi 3D isometrik 4 lapis proteksi kemasan gratis Winning House (1200x900, WebP).',
    },
  },
  heroStaging: {
    src: '/assets/hero-fulfillment-staging.webp',
    width: 1600,
    height: 1000,
    alt: 'Tim fulfillment Winning House memindai barcode paket di meja packing WMS lengkap dengan bubble wrap dan printer resi.',
    isDummyPlaceholder: false,
    replacementHint: 'Foto operasional meja packing & scanner WMS di Gudang Winning House (1600x1000, WebP).',
  },
  categories: {
    skincareBodycare: {
      src: '/assets/category-skincare-bodycare.webp',
      width: 1200,
      height: 900,
      alt: 'Tim fulfillment Winning House mengemas produk skincare dan body care BPOM dengan honeycomb serta bubble wrap.',
      isDummyPlaceholder: false,
      replacementHint: 'Foto operasional pengemasan produk skincare & body care klien Winning House (1200x900, WebP).',
    },
    nutritionFefo: {
      src: '/assets/category-nutrition-fefo.webp',
      width: 1200,
      height: 900,
      alt: 'Tim fulfillment Winning House memindai barcode batch FEFO produk susu bubuk dan suplemen di rak gudang higienis.',
      isDummyPlaceholder: false,
      replacementHint: 'Foto operasional rak penyimpanan FEFO produk susu & nutrisi klien Winning House (1200x900, WebP).',
    },
    herbalProtection: {
      src: '/assets/category-herbal-protection.webp',
      width: 1200,
      height: 900,
      alt: 'Tim fulfillment Winning House membungkus botol madu herbal dengan bubble wrap tebal dan segel lakban anti-pecah.',
      isDummyPlaceholder: false,
      replacementHint: 'Foto operasional pengemasan madu herbal & aromaterapi BPOM di Winning House (1200x900, WebP).',
    },
    fashionApparel: {
      src: '/assets/category-fashion-apparel.webp',
      width: 1200,
      height: 900,
      alt: 'Tim fulfillment Winning House melipat dan mengemas produk fashion wanita serta tekstil satin dengan verifikasi SKU.',
      isDummyPlaceholder: false,
      replacementHint: 'Foto operasional pengemasan produk fashion & apparel klien Winning House (1200x900, WebP).',
    },
  },
} as const satisfies Record<string, unknown>;
