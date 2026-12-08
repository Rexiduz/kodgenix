import React from 'react'
import { LineButton, SecondaryButton } from '@/components/ui'
import { dictionaries, localePath, type Locale } from '@/constants/i18n'

/** Branded 404 with a way back home (landing-page-design B10). */
export default function NotFoundView({ locale }: { locale: Locale }) {
  const { notFound: t, cta } = dictionaries[locale]

  return (
    <section aria-labelledby="not-found-title" className="px-4 pb-24 pt-24 md:px-8">
      <div className="mx-auto flex max-w-page flex-col items-center pt-16 text-center">
        <p className="caption-3 text-accent">{t.eyebrow}</p>
        <h1 id="not-found-title" className="hero-heading heading-3 mt-4 max-w-hero md:heading-2">
          {t.heading}
        </h1>
        <p className="body-3 mt-4 max-w-text text-ink-secondary">{t.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SecondaryButton href={localePath[locale]}>{t.back}</SecondaryButton>
          <LineButton>{cta.primary}</LineButton>
        </div>
      </div>
    </section>
  )
}
