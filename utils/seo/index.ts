import type { Metadata } from 'next'
import { dictionaries, localePath, type Locale } from '@/constants/i18n'
import {
  LINE_URL,
  OG_IMAGE,
  PRICE_FROM_THB,
  SITE_NAME,
  SITE_URL
} from '@/constants/site'

export function buildMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale]
  const path = localePath[locale]
  const otherLocale: Locale = locale === 'th' ? 'en' : 'th'

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: SITE_NAME,
    alternates: {
      canonical: path,
      languages: {
        'th-TH': localePath.th,
        en: localePath.en,
        'x-default': localePath.th
      }
    },
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE_NAME,
      title: t.meta.title,
      description: t.meta.description,
      locale: t.meta.ogLocale,
      alternateLocale: dictionaries[otherLocale].meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: t.meta.ogImageAlt }]
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [OG_IMAGE.url]
    },
    robots: { index: true, follow: true }
  }
}

export function buildJsonLd(locale: Locale) {
  const t = dictionaries[locale]
  const { NEXT_PUBLIC_EMAIL: email, NEXT_PUBLIC_GITHUB: github, NEXT_PUBLIC_LINKEDIN: linkedIn } =
    process.env

  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: `${SITE_URL}${localePath[locale]}`,
    description: t.meta.description,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    logo: `${SITE_URL}/logo.png`,
    priceRange: `฿${PRICE_FROM_THB}+`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: t.schema.locality,
      addressRegion: t.schema.region,
      addressCountry: 'TH'
    },
    // Surin and its neighbours first, then the whole country.
    areaServed: [
      ...t.schema.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
      { '@type': 'Country', name: t.schema.country }
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      url: LINE_URL,
      ...(email ? { email } : {}),
      availableLanguage: ['Thai', 'English']
    },
    sameAs: [LINE_URL, github, linkedIn].filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.services.heading,
      itemListElement: t.services.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.description
        }
      }))
    }
  }

  const faq = {
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  }

  return { '@context': 'https://schema.org', '@graph': [business, faq] }
}
