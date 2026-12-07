import React from 'react'
import { LineButton, Section } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'
import { LINE_ID } from '@/constants/site'

/** The page's ending (peak-end rule): one clear invitation, nothing else. */
export default function Contact({
  locale,
  qrSvg
}: {
  locale: Locale
  qrSvg: string
}) {
  const { contact: t, cta } = dictionaries[locale]
  const email = process.env.NEXT_PUBLIC_EMAIL

  return (
    <Section id="contact">
      <div className="relative isolate overflow-hidden rounded-3xl border border-accent/20 bg-surface-2 p-8 shadow-card md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-[96px]"
        />
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div className="max-w-text">
            <p className="inline-flex items-center gap-2 text-caption font-semibold text-line-brand">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-line-brand opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-line-brand" />
              </span>
              {t.status}
            </p>
            <h2 className="mt-4 text-title font-semibold text-ink md:text-title-lg">
              {t.heading}
            </h2>
            <p className="mt-4 text-body text-ink-secondary">{t.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LineButton>{cta.line}</LineButton>
              <p className="text-caption text-ink-secondary">
                {t.lineIdLabel}:{' '}
                <span className="font-semibold text-ink">{LINE_ID}</span>
              </p>
            </div>
            {email && (
              <p className="mt-4 text-caption text-ink-tertiary">
                {t.emailLabel}{' '}
                <a href={`mailto:${email}`} className="text-ink-secondary underline">
                  {email}
                </a>
              </p>
            )}
          </div>

          {/* Desktop visitors scan with their phone instead of typing the ID */}
          <figure className="hidden flex-col items-center gap-2 md:flex">
            <div
              className="h-40 w-40 rounded-2xl bg-white p-3"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <figcaption className="text-caption text-ink-secondary">
              {t.qrCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}
