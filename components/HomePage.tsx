import Contact from '@/components/sections/Contact'
import Faq from '@/components/sections/Faq'
import Hero from '@/components/sections/Hero'
import Industries from '@/components/sections/Industries'
import Process from '@/components/sections/Process'
import Projects from '@/components/sections/Projects'
import Services from '@/components/sections/Services'
import TechStack from '@/components/sections/TechStack'
import type { Locale } from '@/constants/i18n'
import { buildJsonLd } from '@/utils/seo'

export default function HomePage({
  locale,
  qrSvg
}: {
  locale: Locale
  qrSvg: string
}) {
  const jsonLd = JSON.stringify(buildJsonLd(locale)).replace(/</g, '\\u003c')

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Hero locale={locale} />
      <Industries locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <Projects locale={locale} />
      <TechStack locale={locale} />
      <Faq locale={locale} />
      <Contact locale={locale} qrSvg={qrSvg} />
    </main>
  )
}
