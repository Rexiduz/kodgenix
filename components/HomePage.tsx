import Benefits from '@/components/sections/Benefits'
import Contact from '@/components/sections/Contact'
import Faq from '@/components/sections/Faq'
import Hero from '@/components/sections/Hero'
import Problem from '@/components/sections/Problem'
import Process from '@/components/sections/Process'
import Projects from '@/components/sections/Projects'
import Services from '@/components/sections/Services'
import Tagline from '@/components/sections/Tagline'
import type { Locale } from '@/constants/i18n'
import { buildJsonLd } from '@/utils/seo'

/**
 * Section order follows landing-page-design A2: the hero above the fold, the
 * argument (problem, benefits, tagline reveal, offer, steps, proof), then
 * objections, risk reversal and the closing call to action.
 */
export default function HomePage({ locale, qrSvg }: { locale: Locale; qrSvg: string }) {
  const jsonLd = JSON.stringify(buildJsonLd(locale)).replace(/</g, '\\u003c')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Hero locale={locale} />
      <Problem locale={locale} />
      <Benefits locale={locale} />
      <Tagline locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <Projects locale={locale} />
      <Faq locale={locale} />
      <Contact locale={locale} qrSvg={qrSvg} />
    </>
  )
}
