import { COMPANY_PROFILE, FAQ_ITEMS, WAREHOUSE_HUBS } from './winninghouse';
import { BRAND_ASSETS } from './assets';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
}

/**
 * Validated Page Metadata Registry (8 Static Multi-Page Routes)
 * -------------------------------------------------------------
 * Owner SEO Invariant:
 * - Rendered `<title>`: 55–70 characters (including spaces and brand suffix), separator ` - `
 * - `<meta name="description">`: 120–155 characters (including spaces), ending in `.`
 */
export const PAGE_SEO: Record<string, PageSeoMeta> = {
  home: {
    title: 'Jasa Fulfillment E-Commerce Jakarta dan Surabaya - Winning House', // 64 chars
    description:
      'Layanan fulfillment e-commerce di Jakarta dan Surabaya mulai Rp 3.000/pack. Bebas biaya sewa gudang, inbound, stock opname, dan retur.', // 134 chars
    canonicalPath: '/',
  },
  layanan: {
    title: 'Layanan Gudang Fulfillment & WMS Terintegrasi - Winning House', // 61 chars
    description:
      'Operasional fulfillment end-to-end: inbound QC, sistem WMS real-time, packing 4 lapis, serah terima kurir, hingga manajemen retur otomatis.', // 140 chars
    canonicalPath: '/layanan/',
  },
  harga: {
    title: 'Biaya Jasa Fulfillment E-Commerce All-In Per Pack - Winning House', // 65 chars
    description:
      'Skema harga fulfillment all-in mulai Rp 3.000/pack termasuk bubble wrap dan polymailer. Gratis sewa gudang bulanan, inbound, dan opname.', // 137 chars
    canonicalPath: '/harga/',
  },
  gudang: {
    title: 'Jaringan Gudang Fulfillment Jakarta & Surabaya - Winning House', // 62 chars
    description:
      'Jaringan gudang fulfillment Dual-Hub di Cakung Jakarta Timur dan Juanda Sidoarjo untuk pengiriman cepat dan hemat ongkir se-Indonesia.', // 135 chars
    canonicalPath: '/gudang/',
  },
  gudangJakarta: {
    title: 'Gudang Fulfillment Cakung Jakarta Timur Strategis - Winning House', // 65 chars
    description:
      'Gudang fulfillment di Central Cakung Business Park Jakarta Timur. Akses kontainer 40ft dan berdampingan langsung dengan hub utama kurir.', // 138 chars
    canonicalPath: '/gudang/jakarta-timur/',
  },
  gudangSurabaya: {
    title: 'Gudang Fulfillment Surabaya dan Sidoarjo Juanda - Winning House', // 63 chars
    description:
      'Hub gudang fulfillment di By Pass Juanda Sidoarjo Surabaya untuk pengiriman cepat dan hemat ongkir ke Jawa Timur, Bali, dan Indonesia Timur.', // 142 chars
    canonicalPath: '/gudang/surabaya-sidoarjo/',
  },
  klien: {
    title: 'Portofolio Brand Skincare, Nutrisi & Fashion - Winning House', // 60 chars
    description:
      'Studi kasus 12 brand nasional kategori skincare BPOM, susu nutrisi FEFO, madu herbal, serta fashion yang dikelola presisi di Winning House.', // 140 chars
    canonicalPath: '/klien/',
  },
  tentang: {
    title: 'Profil Perusahaan, Visi Misi & Nilai Inti - Winning House', // 57 chars
    description:
      'Profil resmi Winning House, visi misi teknologi logistik e-commerce, nilai inti layanan, serta alur onboarding 4 langkah praktis.', // 129 chars
    canonicalPath: '/tentang/',
  },
};

export function buildStructuredData(canonicalUrl: string) {
  const siteOrigin = 'https://winninghouse.id';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteOrigin}/#organization`,
        name: COMPANY_PROFILE.legalEntity,
        alternateName: COMPANY_PROFILE.brandName,
        url: `${siteOrigin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${siteOrigin}${BRAND_ASSETS.publisherLogoPng.src}`,
          width: BRAND_ASSETS.publisherLogoPng.width,
          height: BRAND_ASSETS.publisherLogoPng.height,
        },
        telephone: '+62-21-38874009',
        email: COMPANY_PROFILE.contact.email,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+62-823-1127-8861',
            contactType: 'customer support',
            areaServed: 'ID',
            availableLanguage: ['id'],
          },
        ],
        department: WAREHOUSE_HUBS.map((hub) => ({
          '@type': 'LocalBusiness',
          '@id': `${siteOrigin}/#hub-${hub.id}`,
          name: `Winning House Fulfillment ${hub.name}`,
          url: `${siteOrigin}${hub.slug}`,
          telephone: hub.id === 'jakarta' ? '+62-21-38874009' : '+62-823-1127-8861',
          address: {
            '@type': 'PostalAddress',
            streetAddress: hub.fullAddress,
            addressLocality: hub.id === 'jakarta' ? 'Jakarta Timur' : 'Sidoarjo',
            addressRegion: hub.id === 'jakarta' ? 'DKI Jakarta' : 'Jawa Timur',
            postalCode: hub.postalCode,
            addressCountry: 'ID',
          },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteOrigin}/#website`,
        url: `${siteOrigin}/`,
        name: COMPANY_PROFILE.legalEntity,
        publisher: {
          '@id': `${siteOrigin}/#organization`,
        },
        inLanguage: 'id-ID',
      },
      {
        '@type': 'Service',
        '@id': `${siteOrigin}/#service`,
        name: COMPANY_PROFILE.industry,
        url: canonicalUrl,
        provider: {
          '@id': `${siteOrigin}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Indonesia',
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'IDR',
          price: '3000',
          description:
            'Skema All-In Per Pack mulai Rp 3.000/pack sudah termasuk Bubble Wrap, Lakban, Plastik Polymailer, dan Label Resi Thermal. Bebas biaya inbound, sewa gudang bulanan (CBM), stock opname, dan penanganan retur.',
        },
      },
      ...(canonicalUrl.endsWith('/tentang/') || canonicalUrl.endsWith('/harga/')
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faqpage`,
              mainEntity: FAQ_ITEMS.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}
