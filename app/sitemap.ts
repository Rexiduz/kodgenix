import type { MetadataRoute } from 'next'
import { localePath, locales } from '@/constants/i18n'
import { SITE_URL } from '@/constants/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${SITE_URL}${localePath[locale]}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: locale === 'th' ? 1 : 0.8
  }))
}
