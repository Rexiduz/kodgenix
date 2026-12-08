import React from 'react'
import Header from './Header'
import Footer from './Footer'
import MobileCtaBar from './MobileCtaBar'
import BackgroundFx from './BackgroundFx'
import RevealObserver from './RevealObserver'
import SpotlightTracker from './SpotlightTracker'
import { dictionaries, type Locale } from '@/constants/i18n'

export default function SiteShell({
  locale,
  children
}: {
  locale: Locale
  children: React.ReactNode
}) {
  return (
    <>
      <BackgroundFx />
      <a
        href="#main"
        className="button-sm fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ink px-3 py-2 text-ground transition duration-500 focus:translate-y-0"
      >
        {dictionaries[locale].skipLink}
      </a>
      <Header locale={locale} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer locale={locale} />
      <MobileCtaBar locale={locale} />
      <RevealObserver />
      <SpotlightTracker />
    </>
  )
}
