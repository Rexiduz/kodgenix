import React from 'react'
import Header from './Header'
import Footer from './Footer'
import MobileCtaBar from './MobileCtaBar'
import type { Locale } from '@/constants/i18n'

export default function SiteShell({
  locale,
  children
}: {
  locale: Locale
  children: React.ReactNode
}) {
  return (
    <>
      <Header locale={locale} />
      {children}
      <Footer locale={locale} />
      <MobileCtaBar locale={locale} />
    </>
  )
}
